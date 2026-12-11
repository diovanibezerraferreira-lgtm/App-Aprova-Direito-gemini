import type { VercelRequest, VercelResponse } from '@vercel/node';
import { initializeApp, cert, getApps } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

function getAdminDb() {
  if (getApps().length === 0) {
    const rawKey = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;
    if (!rawKey) {
      throw new Error('Variável FIREBASE_SERVICE_ACCOUNT_KEY não encontrada na Vercel.');
    }
    const serviceAccount = JSON.parse(rawKey);
    if (serviceAccount.private_key) {
      serviceAccount.private_key = serviceAccount.private_key.replace(/\\n/g, '\n');
    }
    initializeApp({ credential: cert(serviceAccount) });
  }
  return getFirestore();
}

const PLANOS: Record<string, { nome: string; valor: number }> = {
  mensal: { nome: 'Aprova Direito Premium - Mensal', valor: 39.9 },
  anual: { nome: 'Aprova Direito Premium - Anual OAB', valor: 297.0 },
};

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método não permitido.' });
  }

  try {
    const { uid, nome, email, cpfCnpj, planoId } = req.body || {};
    if (!uid || !cpfCnpj) {
      return res.status(400).json({ error: 'UID e CPF são obrigatórios.' });
    }

    const apiKey = process.env.ASAAS_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: 'ASAAS_API_KEY não configurada na Vercel.' });
    }

    const adminDb = getAdminDb();

    const baseUrl =
      process.env.ASAAS_ENV === 'sandbox'
        ? 'https://api-sandbox.asaas.com/v3'
        : 'https://api.asaas.com/v3';

    const headers = {
      'Content-Type': 'application/json',
      access_token: apiKey,
    };

    const cpfLimpo = String(cpfCnpj).replace(/\D/g, '');
    const chavePlano = String(planoId || 'mensal').toLowerCase();
    const plano = PLANOS[chavePlano] || PLANOS.mensal;

    // 1. Buscar ou criar cliente no Asaas
    let customerId = '';
    const searchResp = await fetch(`${baseUrl}/customers?cpfCnpj=${cpfLimpo}`, { headers });
    const searchData = await searchResp.json();

    if (searchData?.data?.length > 0) {
      customerId = searchData.data[0].id;
    } else {
      const createCustResp = await fetch(`${baseUrl}/customers`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          name: nome || 'Aluno Aprova Direito',
          email: email || undefined,
          cpfCnpj: cpfLimpo,
          externalReference: uid,
        }),
      });
      const createCustData = await createCustResp.json();
      if (!createCustResp.ok) {
        const msg = createCustData?.errors?.[0]?.description || 'Erro ao cadastrar cliente no Asaas.';
        return res.status(400).json({ error: msg });
      }
      customerId = createCustData.id;
    }

    // 2. Criar cobrança Pix no Asaas
    const vencimento = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    const paymentResp = await fetch(`${baseUrl}/payments`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        customer: customerId,
        billingType: 'PIX',
        value: plano.valor,
        dueDate: vencimento,
        description: plano.nome,
        externalReference: `${uid}:${chavePlano}`,
      }),
    });
    const paymentData = await paymentResp.json();
    if (!paymentResp.ok) {
      const msg = paymentData?.errors?.[0]?.description || 'Erro ao criar cobrança Pix no Asaas.';
      return res.status(400).json({ error: msg });
    }

    // 3. Obter QR Code e Pix Copia e Cola
    const qrResp = await fetch(`${baseUrl}/payments/${paymentData.id}/pixQrCode`, { headers });
    const qrData = await qrResp.json();

    // 4. Registrar cobrança pendente no Firestore
    await adminDb.collection('pagamentos').doc(paymentData.id).set(
      {
        uid,
        paymentId: paymentData.id,
        customerId,
        planoId: chavePlano,
        valor: plano.valor,
        status: paymentData.status || 'PENDING',
        createdAt: new Date().toISOString(),
      },
      { merge: true }
    );

    return res.status(200).json({
      paymentId: paymentData.id,
      invoiceUrl: paymentData.invoiceUrl,
      pix: {
        encodedImage: qrData?.encodedImage || '',
        payload: qrData?.payload || paymentData.invoiceUrl || '',
        expirationDate: qrData?.expirationDate || null,
      },
    });
  } catch (err: any) {
    console.error('Erro /api/criar-assinatura:', err);
    return res.status(500).json({ error: err.message || 'Erro interno ao processar Pix.' });
  }
}

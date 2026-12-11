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
  mensal: { nome: 'Aprova Direito Premium - Mensal', valor: 29.9 },
  anual: { nome: 'Aprova Direito Premium - Anual OAB', valor: 299.9 },
};

// Cupons padrão ativos no código (além dos cadastrados na coleção "cupons" do Firestore)
const CUPONS_PADRAO: Record<string, { tipo: 'percentual' | 'fixo'; valor: number; ativo: boolean }> = {
  OAB10: { tipo: 'percentual', valor: 10, ativo: true },
  APROVA20: { tipo: 'percentual', valor: 20, ativo: true },
  LANCAMENTO: { tipo: 'percentual', valor: 15, ativo: true },
};

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método não permitido.' });
  }

  try {
    const { uid, nome, email, cpfCnpj, planoId, cupom } = req.body || {};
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

    // 1. Validar cupom de desconto (se informado)
    let valorFinal = plano.valor;
    let cupomAplicado = '';

    if (cupom && String(cupom).trim() !== '') {
      const codigoCupom = String(cupom).trim().toUpperCase();
      let dadosCupom: { tipo: string; valor: number; ativo: boolean } | null = null;

      // Primeiro busca no Firestore (coleção "cupons", documento = código em maiúsculas)
      const cupomSnap = await adminDb.collection('cupons').doc(codigoCupom).get();
      if (cupomSnap.exists) {
        dadosCupom = cupomSnap.data() as any;
      } else if (CUPONS_PADRAO[codigoCupom]) {
        dadosCupom = CUPONS_PADRAO[codigoCupom];
      }

      if (!dadosCupom || dadosCupom.ativo === false) {
        return res.status(400).json({ error: `Cupom "${codigoCupom}" inválido ou expirado.` });
      }

      if (dadosCupom.tipo === 'percentual') {
        valorFinal = plano.valor * (1 - Number(dadosCupom.valor) / 100);
      } else if (dadosCupom.tipo === 'fixo') {
        valorFinal = plano.valor - Number(dadosCupom.valor);
      }

      // Garante valor mínimo de R$ 5,00 exigido pelo Pix do Asaas em produção
      valorFinal = Math.max(5.0, Number(valorFinal.toFixed(2)));
      cupomAplicado = codigoCupom;
    }

    // 2. Buscar ou criar cliente no Asaas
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

    // 3. Criar cobrança Pix no Asaas com o valor já descontado
    const vencimento = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    const descricao = cupomAplicado
      ? `${plano.nome} (Cupom: ${cupomAplicado})`
      : plano.nome;

    const paymentResp = await fetch(`${baseUrl}/payments`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        customer: customerId,
        billingType: 'PIX',
        value: valorFinal,
        dueDate: vencimento,
        description: descricao,
        externalReference: `${uid}:${chavePlano}`,
      }),
    });
    const paymentData = await paymentResp.json();
    if (!paymentResp.ok) {
      const msg = paymentData?.errors?.[0]?.description || 'Erro ao criar cobrança Pix no Asaas.';
      return res.status(400).json({ error: msg });
    }

    // 4. Obter QR Code e Pix Copia e Cola
    const qrResp = await fetch(`${baseUrl}/payments/${paymentData.id}/pixQrCode`, { headers });
    const qrData = await qrResp.json();

    // 5. Registrar cobrança pendente no Firestore
    await adminDb.collection('pagamentos').doc(paymentData.id).set(
      {
        uid,
        paymentId: paymentData.id,
        customerId,
        planoId: chavePlano,
        valorOriginal: plano.valor,
        valor: valorFinal,
        cupom: cupomAplicado || null,
        status: paymentData.status || 'PENDING',
        createdAt: new Date().toISOString(),
      },
      { merge: true }
    );

    return res.status(200).json({
      paymentId: paymentData.id,
      invoiceUrl: paymentData.invoiceUrl,
      valorCobrado: valorFinal,
      cupomAplicado,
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

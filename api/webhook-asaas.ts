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

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método não permitido.' });
  }

  try {
    const expectedToken = process.env.ASAAS_WEBHOOK_TOKEN;
    const receivedToken = req.headers['asaas-access-token'];

    if (expectedToken && receivedToken !== expectedToken) {
      return res.status(401).json({ error: 'Token de webhook inválido.' });
    }

    const { event, payment } = req.body || {};
    if (!event || !payment?.id) {
      // Disparar E-mail e WhatsApp de confirmação Premium
        try {
          const userSnap = await adminDb.collection("users").doc(uid).get();
          const uData = userSnap.exists ? userSnap.data() || {} : {};
          const baseUrl = process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "https://app-aprova-gemini.vercel.app";
          await fetch(`${baseUrl}/api/notificar`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              tipo: "premium_ativado",
              nome: uData.nome || uData.displayName || "Estudante",
              email: uData.email,
              telefone: uData.whatsapp || uData.telefone,
              plano: planoId === "anual" ? "Plano Anual" : "Plano Mensal",
            }),
          });
        } catch (notifErr) {
          console.error("Aviso ao enviar notificação pós-pagamento:", notifErr);
        }

        return res.status(200).json({ received: true });
    }

    const adminDb = getAdminDb();

    const eventosConfirmados = ['PAYMENT_CONFIRMED', 'PAYMENT_RECEIVED'];
    if (eventosConfirmados.includes(event)) {
      const ref = String(payment.externalReference || '');
      let [uid, planoId] = ref.split(':');

      if (!uid) {
        const pagSnap = await adminDb.collection('pagamentos').doc(payment.id).get();
        if (pagSnap.exists) {
          uid = pagSnap.data()?.uid;
          planoId = pagSnap.data()?.planoId || 'mensal';
        }
      }

      if (uid) {
        const dias = planoId === 'anual' ? 365 : 30;
        const expiresAt = new Date(Date.now() + dias * 24 * 60 * 60 * 1000).toISOString();

        await adminDb.collection('users').doc(uid).set(
          {
            isPremium: true,
            plano: planoId || 'mensal',
            premiumExpiresAt: expiresAt,
            ultimoPagamentoId: payment.id,
            updatedAt: new Date().toISOString(),
          },
          { merge: true }
        );

        await adminDb.collection('pagamentos').doc(payment.id).set(
          {
            status: 'CONFIRMED',
            confirmedAt: new Date().toISOString(),
          },
          { merge: true }
        );
      }
    }

    return res.status(200).json({ received: true });
  } catch (err: any) {
    console.error('Erro /api/webhook-asaas:', err);
    return res.status(500).json({ error: err.message || 'Erro interno no webhook.' });
  }
}

import type { VercelRequest, VercelResponse } from '@vercel/node';
import { adminDb } from '../lib/firebaseAdmin.js';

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
      return res.status(200).json({ received: true });
    }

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

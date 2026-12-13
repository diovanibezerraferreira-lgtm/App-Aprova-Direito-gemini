import type { VercelRequest, VercelResponse } from '@vercel/node';

interface NotificacaoPayload {
  tipo: 'boas_vindas' | 'premium_ativado' | 'pix_gerado' | 'recuperacao_cupom';
  nome: string;
  email?: string;
  plano?: string;
  valor?: string;
  linkPix?: string;
  cupom?: string;
  desconto?: string;
}

function montarConteudo(dados: NotificacaoPayload) {
  const primeiroNome = (dados.nome || 'Doutor(a)').split(' ')[0];
  const urlApp = 'https://app-aprova-gemini.vercel.app';

  switch (dados.tipo) {
    case 'boas_vindas':
      return {
        assunto: 'Bem-vindo(a) ao Aprova Direito — Sua aprovação começa hoje!',
        htmlEmail: `
          <div style="font-family:Arial,sans-serif;background:#0A111F;color:#F8FAFC;padding:28px;border-radius:14px;max-width:560px;margin:auto;">
            <h2 style="color:#E5C158;margin-top:0;">APROVA DIREITO ⚖️</h2>
            <p>Olá, <strong>${primeiroNome}</strong>!</p>
            <p>Sua conta foi criada com sucesso. Você já pode resolver questões comentadas, configurar seu plano de estudos e escolher sua trilha de carreira jurídica.</p>
            <a href="${urlApp}" style="display:inline-block;margin-top:14px;background:#E5C158;color:#0A111F;font-weight:bold;padding:12px 22px;border-radius:8px;text-decoration:none;">Acessar Plataforma</a>
          </div>`,
      };

    case 'premium_ativado':
      return {
        assunto: '👑 Acesso Premium Liberado — Aprova Direito',
        htmlEmail: `
          <div style="font-family:Arial,sans-serif;background:#0A111F;color:#F8FAFC;padding:28px;border-radius:14px;max-width:560px;margin:auto;">
            <h2 style="color:#E5C158;margin-top:0;">👑 ACESSO PREMIUM ATIVADO</h2>
            <p>Olá, <strong>${primeiroNome}</strong>!</p>
            <p>Seu plano <strong>${dados.plano || 'Premium Completo'}</strong> já está ativo no <strong>Aprova Direito</strong>.</p>
            <ul style="color:#CBD5E1;line-height:1.7;">
              <li>Questões comentadas ilimitadas + Tutor IA NVIDIA</li>
              <li>Todas as 6 Trilhas de Carreiras Jurídicas e OAB</li>
              <li>42 Peças Processuais e 31 Apostilas completas</li>
            </ul>
            <a href="${urlApp}" style="display:inline-block;margin-top:14px;background:#E5C158;color:#0A111F;font-weight:bold;padding:12px 22px;border-radius:8px;text-decoration:none;">Começar a Estudar Agora</a>
          </div>`,
      };

    case 'recuperacao_cupom': {
      const codCupom = dados.cupom || 'APROVA20';
      const descTexto = dados.desconto || '20% de desconto';
      return {
        assunto: `🎁 Presente para sua aprovação: ${descTexto} no Aprova Direito (Cupom ${codCupom})`,
        htmlEmail: `
          <div style="font-family:Arial,sans-serif;background:#0A111F;color:#F8FAFC;padding:28px;border-radius:14px;max-width:560px;margin:auto;border:1px solid #1E293B;">
            <h2 style="color:#E5C158;margin-top:0;">🎁 UM INCENTIVO PARA SUA APROVAÇÃO</h2>
            <p>Olá, <strong>${primeiroNome}</strong>!</p>
            <p>Vimos que você já criou sua conta gratuita no <strong>Aprova Direito</strong>, mas ainda não desbloqueou o acesso completo às trilhas de carreiras, peças processuais comentadas e questões ilimitadas.</p>
            <div style="background:#101D38;border:1px dashed #E5C158;padding:16px;border-radius:10px;text-align:center;margin:18px 0;">
              <p style="margin:0 0 6px 0;font-size:12px;color:#CBD5E1;text-transform:uppercase;">Use o cupom exclusivo abaixo e ganhe ${descTexto}:</p>
              <span style="font-size:22px;font-weight:bold;color:#E5C158;letter-spacing:2px;">${codCupom}</span>
            </div>
            <p style="color:#CBD5E1;font-size:14px;">Basta acessar o aplicativo, clicar em <strong>Seja Premium</strong> e aplicar o cupom <strong>${codCupom}</strong> no checkout PIX.</p>
            <a href="${urlApp}" style="display:inline-block;margin-top:14px;background:#E5C158;color:#0A111F;font-weight:bold;padding:12px 24px;border-radius:8px;text-decoration:none;">Ativar Meu Desconto Agora</a>
          </div>`,
      };
    }

    default:
      return {
        assunto: 'Seu PIX do Aprova Direito está pronto',
        htmlEmail: `
          <div style="font-family:Arial,sans-serif;background:#0A111F;color:#F8FAFC;padding:28px;border-radius:14px;max-width:560px;margin:auto;">
            <h2 style="color:#E5C158;margin-top:0;">Pagamento PIX Gerado ⚖️</h2>
            <p>Olá, <strong>${primeiroNome}</strong>! Sua cobrança (${dados.plano || 'Plano Premium'}) está aguardando pagamento.</p>
            ${dados.linkPix ? `<a href="${dados.linkPix}" style="display:inline-block;margin-top:14px;background:#E5C158;color:#0A111F;font-weight:bold;padding:12px 22px;border-radius:8px;text-decoration:none;">Visualizar Fatura / PIX</a>` : ''}
          </div>`,
      };
  }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método não permitido' });
  }

  const dados = req.body as NotificacaoPayload;
  const conteudo = montarConteudo(dados);
  const resendKey = process.env.RESEND_API_KEY;
  const emailRemetente = process.env.EMAIL_FROM || 'Aprova Direito <onboarding@resend.dev>';

  if (!resendKey || !dados.email) {
    return res.status(200).json({ ok: false, motivo: 'RESEND_API_KEY ou e-mail ausente' });
  }

  try {
    const rEmail = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: emailRemetente,
        to: [dados.email],
        subject: conteudo.assunto,
        html: conteudo.htmlEmail,
      }),
    });
    const resultado = await rEmail.json();
    return res.status(200).json({ ok: true, email: resultado });
  } catch (e: any) {
    return res.status(500).json({ ok: false, erro: e?.message || 'Erro ao enviar e-mail' });
  }
}

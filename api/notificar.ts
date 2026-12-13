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
        assunto: `Bem-vindo(a) ao Aprova Direito, ${primeiroNome}`,
        texto: `Olá, ${primeiroNome}!\n\nSua conta no Aprova Direito foi criada com sucesso.\n\nAcesse a plataforma para iniciar seus estudos: ${urlApp}\n\nQualquer dúvida, basta responder a este e-mail.\n\nEquipe Aprova Direito`,
        htmlEmail: `<div style="font-family:Arial,sans-serif;color:#1E293B;line-height:1.6;max-width:540px;"><p>Olá, <strong>${primeiroNome}</strong>!</p><p>Sua conta no <strong>Aprova Direito</strong> foi criada com sucesso.</p><p>Você já pode acessar a plataforma e iniciar seus estudos por aqui:<br><a href="${urlApp}" style="color:#0F172A;font-weight:bold;">${urlApp}</a></p><p>Se precisar de qualquer ajuda, basta responder a este e-mail.</p><p>Abraço,<br>Equipe Aprova Direito</p></div>`,
      };
    case 'premium_ativado':
      return {
        assunto: `Seu acesso Premium foi liberado — Aprova Direito`,
        texto: `Olá, ${primeiroNome}!\n\nSeu plano ${dados.plano || 'Premium Completo'} já está ativo na plataforma.\n\nAcesse agora: ${urlApp}\n\nBons estudos!\nEquipe Aprova Direito`,
        htmlEmail: `<div style="font-family:Arial,sans-serif;color:#1E293B;line-height:1.6;max-width:540px;"><p>Olá, <strong>${primeiroNome}</strong>!</p><p>Seu plano <strong>${dados.plano || 'Premium Completo'}</strong> já está ativo no Aprova Direito.</p><p>Acesse sua conta para aproveitar todos os recursos liberados:<br><a href="${urlApp}" style="color:#0F172A;font-weight:bold;">${urlApp}</a></p><p>Bons estudos,<br>Equipe Aprova Direito</p></div>`,
      };
    case 'recuperacao_cupom': {
      const codCupom = dados.cupom || 'APROVA20';
      const descTexto = dados.desconto || '20% de desconto';
      return {
        assunto: `Liberei uma condição especial para você no Aprova Direito, ${primeiroNome}`,
        texto: `Olá, ${primeiroNome}, tudo bem?\n\nVi que você criou sua conta gratuita no Aprova Direito e deixei uma condição especial separada para você ativar o acesso completo (${descTexto}).\n\nBasta informar o código ${codCupom} na tela de assinatura:\n${urlApp}\n\nQualquer dúvida sobre os planos ou estudos, pode me responder por aqui mesmo.\n\nAbraço,\nDiovani — Aprova Direito`,
        htmlEmail: `<div style="font-family:Arial,sans-serif;color:#1E293B;line-height:1.6;max-width:540px;"><p>Olá, <strong>${primeiroNome}</strong>, tudo bem?</p><p>Vi que você criou sua conta gratuita no <strong>Aprova Direito</strong> e deixei uma condição especial separada para você ativar o acesso completo (<strong>${descTexto}</strong>).</p><p>Basta informar o código <strong>${codCupom}</strong> na hora de ativar sua assinatura:<br><a href="${urlApp}" style="color:#0F172A;font-weight:bold;">${urlApp}</a></p><p>Qualquer dúvida sobre os planos ou sobre a plataforma, pode me responder por aqui mesmo.</p><p>Abraço,<br>Diovani — Aprova Direito</p></div>`,
      };
    }
    default:
      return {
        assunto: `Dados do seu PIX — Aprova Direito`,
        texto: `Olá, ${primeiroNome}!\n\nSua cobrança PIX no Aprova Direito foi gerada e está aguardando pagamento.\n\nAcesse sua conta: ${urlApp}\n\nEquipe Aprova Direito`,
        htmlEmail: `<div style="font-family:Arial,sans-serif;color:#1E293B;line-height:1.6;max-width:540px;"><p>Olá, <strong>${primeiroNome}</strong>!</p><p>Sua cobrança PIX no <strong>Aprova Direito</strong> foi gerada e está aguardando pagamento.</p><p>Acesse sua conta: <a href="${urlApp}" style="color:#0F172A;font-weight:bold;">${urlApp}</a></p><p>Equipe Aprova Direito</p></div>`,
      };
  }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Método não permitido' });

  const dados = req.body as NotificacaoPayload;
  const conteudo = montarConteudo(dados);
  const resendKey = process.env.RESEND_API_KEY;
  const emailRemetente = process.env.EMAIL_FROM || 'Aprova Direito <contato@aprovadireito.app.br>';

  if (!resendKey || !dados.email) {
    return res.status(200).json({ ok: false, motivo: 'RESEND_API_KEY não configurada na Vercel ou e-mail vazio.' });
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
        reply_to: 'contato@aprovadireito.app.br',
        to: [dados.email],
        subject: conteudo.assunto,
        text: conteudo.texto,
        html: conteudo.htmlEmail,
      }),
    });
    const resultado = await rEmail.json();

    if (!rEmail.ok) {
      return res.status(200).json({
        ok: false,
        motivo: resultado?.message || 'Resend recusou o envio (verifique domínio ou chave API).',
      });
    }

    return res.status(200).json({ ok: true, email: resultado });
  } catch (e: any) {
    return res.status(500).json({ ok: false, motivo: e?.message || 'Erro ao enviar e-mail' });
  }
}

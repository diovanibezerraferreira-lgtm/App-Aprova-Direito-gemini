import type { VercelRequest, VercelResponse } from '@vercel/node';

interface NotificacaoPayload {
  tipo: 'boas_vindas' | 'premium_ativado' | 'pix_gerado' | 'lembrete_estudo';
  nome: string;
  email?: string;
  telefone?: string;
  plano?: string;
  valor?: string;
  linkPix?: string;
}

function normalizarTelefone(tel?: string): string | null {
  if (!tel) return null;
  const digitos = tel.replace(/\D/g, '');
  if (digitos.length < 10) return null;
  return digitos.startsWith('55') ? digitos : `55${digitos}`;
}

function montarConteudo(dados: NotificacaoPayload) {
  const primeiroNome = (dados.nome || 'Doutor(a)').split(' ')[0];

  switch (dados.tipo) {
    case 'boas_vindas':
      return {
        assunto: 'Bem-vindo(a) ao Aprova Direito — Sua aprovação começa hoje!',
        textoWhats: `Olá, *${primeiroNome}*! ⚖️\n\nSeja bem-vindo(a) ao *Aprova Direito*!\nSua conta já está ativa com acesso às questões comentadas, trilhas de carreira e simulados.\n\nAcesse: https://app-aprova-gemini.vercel.app`,
        htmlEmail: `
          <div style="font-family:Arial,sans-serif;background:#0A111F;color:#F8FAFC;padding:28px;border-radius:14px;max-width:560px;margin:auto;">
            <h2 style="color:#E5C158;margin-top:0;">APROVA DIREITO ⚖️</h2>
            <p>Olá, <strong>${primeiroNome}</strong>!</p>
            <p>Sua conta foi criada com sucesso. Você já pode resolver questões comentadas, configurar seu plano de estudos e escolher sua trilha de carreira jurídica.</p>
            <a href="https://app-aprova-gemini.vercel.app" style="display:inline-block;margin-top:14px;background:#E5C158;color:#0A111F;font-weight:bold;padding:12px 22px;border-radius:8px;text-decoration:none;">Acessar Plataforma</a>
          </div>`,
      };

    case 'premium_ativado':
      return {
        assunto: '👑 Acesso Premium Liberado — Aprova Direito',
        textoWhats: `Parabéns, *${primeiroNome}*! 👑\n\nSeu *Acesso Premium* no *Aprova Direito* (${dados.plano || 'Plano Completo'}) foi ativado!\n\n✅ Questões ilimitadas\n✅ Todas as 6 Trilhas de Carreira\n✅ 42 Peças e Sentenças com Correção por IA\n✅ 40 Simulados e 31 Apostilas\n\nBons estudos: https://app-aprova-gemini.vercel.app`,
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
            <a href="https://app-aprova-gemini.vercel.app" style="display:inline-block;margin-top:14px;background:#E5C158;color:#0A111F;font-weight:bold;padding:12px 22px;border-radius:8px;text-decoration:none;">Começar a Estudar Agora</a>
          </div>`,
      };

    case 'pix_gerado':
      return {
        assunto: 'Seu PIX do Aprova Direito está pronto',
        textoWhats: `Olá, *${primeiroNome}*! 💳\n\nSeu pedido do *Aprova Direito* (${dados.plano || 'Premium'}) no valor de *${dados.valor || ''}* foi gerado.\n\nAssim que o PIX for pago, seu acesso Premium é liberado automaticamente!\n${dados.linkPix ? `\nLink/Fatura: ${dados.linkPix}` : ''}`,
        htmlEmail: `
          <div style="font-family:Arial,sans-serif;background:#0A111F;color:#F8FAFC;padding:28px;border-radius:14px;max-width:560px;margin:auto;">
            <h2 style="color:#E5C158;margin-top:0;">Pagamento PIX Gerado ⚖️</h2>
            <p>Olá, <strong>${primeiroNome}</strong>! Sua cobrança (${dados.plano || 'Plano Premium'}) está aguardando pagamento.</p>
            ${dados.linkPix ? `<a href="${dados.linkPix}" style="display:inline-block;margin-top:14px;background:#E5C158;color:#0A111F;font-weight:bold;padding:12px 22px;border-radius:8px;text-decoration:none;">Visualizar Fatura / PIX</a>` : ''}
          </div>`,
      };

    default:
      return {
        assunto: 'Hora da sua meta diária — Aprova Direito',
        textoWhats: `Olá, *${primeiroNome}*! 📚\n\nNão perca o ritmo hoje! Sua meta diária de questões no *Aprova Direito* está te esperando.\n\nAcesse: https://app-aprova-gemini.vercel.app`,
        htmlEmail: `<div style="font-family:Arial,sans-serif;background:#0A111F;color:#F8FAFC;padding:28px;border-radius:14px;"><h2 style="color:#E5C158;">Sua meta diária de estudos ⚖️</h2><p>Olá, ${primeiroNome}! Reserve 20 minutos hoje para resolver suas questões no Aprova Direito.</p></div>`,
      };
  }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método não permitido' });
  }

  const dados = req.body as NotificacaoPayload;
  const conteudo = montarConteudo(dados);
  const resultados: Record<string, any> = {};

  // 1. Disparo de E-mail via Resend
  const resendKey = process.env.RESEND_API_KEY;
  const emailRemetente = process.env.EMAIL_FROM || 'Aprova Direito <onboarding@resend.dev>';

  if (resendKey && dados.email) {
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
      resultados.email = await rEmail.json();
    } catch (e: any) {
      resultados.emailErro = e?.message || 'Erro ao enviar e-mail';
    }
  }

  // 2. Disparo de WhatsApp via Z-API ou Evolution API
  const telefoneFormatado = normalizarTelefone(dados.telefone);
  const whatsappUrl = process.env.WHATSAPP_API_URL;
  const whatsappToken = process.env.WHATSAPP_API_TOKEN;

  if (whatsappUrl && telefoneFormatado) {
    try {
      const isEvolution = whatsappUrl.includes('/message/sendText');
      const isOmni = whatsappUrl.includes('omni.z-api.io');
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (whatsappToken) {
        if (isEvolution) headers['apikey'] = whatsappToken;
        else if (isOmni) headers['Authorization'] = `Bearer ${whatsappToken}`;
        else headers['Client-Token'] = whatsappToken;
      }

      const endpointFinal = isOmni && !whatsappUrl.endsWith('/messages') && !whatsappUrl.endsWith('/send-text')
        ? `${whatsappUrl.replace(/\/$/, '')}/messages`
        : whatsappUrl;

      const bodyWhats = isEvolution
        ? { number: telefoneFormatado, text: conteudo.textoWhats }
        : isOmni
        ? { to: telefoneFormatado, type: 'text', text: { body: conteudo.textoWhats } }
        : { phone: telefoneFormatado, message: conteudo.textoWhats };

      const rWhats = await fetch(endpointFinal, {
        method: 'POST',
        headers,
        body: JSON.stringify(bodyWhats),
      });
      resultados.whatsapp = await rWhats.json();
    } catch (e: any) {
      resultados.whatsappErro = e?.message || 'Erro ao enviar WhatsApp';
    }
  }

  return res.status(200).json({ ok: true, resultados });
}

import React, { useState } from 'react';
import {
  Headphones,
  Mail,
  Copy,
  Check,
  Crown,
  User,
  ShieldCheck,
  Send,
  ChevronDown,
  ChevronUp,
  HelpCircle,
} from 'lucide-react';

interface CentralSuporteProps {
  nomeAluno: string;
  emailAluno: string;
  isPremium: boolean;
  onVerificarPremium: () => void;
  onIrParaPerfil: () => void;
}

interface ItemFaq {
  pergunta: string;
  resposta: string;
}

const EMAIL_SUPORTE = 'suporteappaprovadireito@gmail.com';

const PERGUNTAS_FREQUENTES: ItemFaq[] = [
  {
    pergunta: 'Como acessar o Premium?',
    resposta:
      'Entre na sua conta do Aprova Direito (ou crie seu cadastro gratuito), abra a aba Assinar Premium, informe seu nome completo e CPF para emissão da assinatura pelo Asaas e conclua o pagamento na página segura via Pix ou Cartão de Crédito recorrente (R$ 29,90/mês). Assim que o Asaas confirmar a compensação via webhook, o acesso Premium é liberado automaticamente na sua conta.',
  },
  {
    pergunta: 'Como funciona a assinatura mensal?',
    resposta:
      'A assinatura do Plano Premium custa R$ 29,90/mês, sem fidelidade. Ela libera acesso ilimitado às 4.100 questões comentadas, aos 40 simulados cronometrados, às 42 peças processuais com espelho FGV e às 31 apostilas e manuais extensivos.',
  },
  {
    pergunta: 'Como funciona o cancelamento?',
    resposta:
      'Você pode solicitar o cancelamento da renovação automática a qualquer momento, sem multa, enviando um e-mail para suporteappaprovadireito@gmail.com com o e-mail cadastrado na plataforma. Seu acesso permanece ativo até o fim do ciclo já pago.',
  },
  {
    pergunta: 'Como recuperar o acesso?',
    resposta:
      'Na tela de login, utilize a opção de recuperação de senha informando o e-mail cadastrado para receber o link de redefinição. Caso tenha realizado o pagamento com outro e-mail, envie o comprovante para nossa equipa de suporte.',
  },
  {
    pergunta: 'Como entrar em contato com o suporte?',
    resposta:
      'Utilize o formulário de contacto ao lado ou escreva diretamente para suporteappaprovadireito@gmail.com informando seu e-mail de cadastro e uma breve descrição da solicitação.',
  },
];

export const CentralSuporte: React.FC<CentralSuporteProps> = ({
  nomeAluno,
  emailAluno,
  isPremium,
  onVerificarPremium,
  onIrParaPerfil,
}) => {
  const [copiado, setCopiado] = useState(false);
  const [nomeForm, setNomeForm] = useState(nomeAluno);
  const [emailForm, setEmailForm] = useState(emailAluno);
  const [assunto, setAssunto] = useState('Pagamento');
  const [descricao, setDescricao] = useState('');
  const [faqAbertaIdx, setFaqAbertaIdx] = useState<number | null>(0);
  const [avisoEnvio, setAvisoEnvio] = useState(false);

  const copiarEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_SUPORTE);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2500);
    } catch {
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2500);
    }
  };

  const abrirMailtoDireto = () => {
    const subject = encodeURIComponent('[Suporte Aprova Direito] Atendimento ao Aluno');
    window.location.href = `mailto:${EMAIL_SUPORTE}?subject=${subject}`;
  };

  const handleEnviarFormulario = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[Suporte Aprova Direito] ${assunto} - ${nomeForm || 'Aluno'}`);
    const body = encodeURIComponent(
      `Nome: ${nomeForm}\nE-mail da conta: ${emailForm}\nAssunto: ${assunto}\nStatus atual: ${
        isPremium ? 'Premium Ativo' : 'Plano Gratuito'
      }\n\nDescrição da solicitação:\n${descricao}`
    );
    setAvisoEnvio(true);
    setTimeout(() => setAvisoEnvio(false), 4000);
    window.location.href = `mailto:${EMAIL_SUPORTE}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Banner Topo */}
      <div className="bg-gradient-to-r from-[#111C33] via-[#162442] to-[#111C33] border border-slate-800 rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-[#E5C158]/15 border border-[#E5C158]/30 text-[#E5C158]">
            <Headphones className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-serif text-xl sm:text-2xl font-bold text-white uppercase tracking-wide">
              CENTRAL DE SUPORTE E ATENDIMENTO
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Tire dúvidas sobre sua assinatura Premium, acesso às questões e apostilas ou envie uma solicitação diretamente para a nossa equipa de atendimento.
            </p>
          </div>
        </div>

        <span
          className={`px-3.5 py-1.5 rounded-full text-xs font-bold ${
            isPremium
              ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-300'
              : 'bg-[#E5C158]/15 border border-[#E5C158]/30 text-[#E5C158]'
          }`}
        >
          {isPremium ? 'Conta Premium Ativa' : 'Plano Gratuito'}
        </span>
      </div>

      {/* Grid Principal: Canal Oficial + Formulário de Contacto */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Coluna Esquerda (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-[#111C33] border border-slate-800 rounded-2xl p-5 space-y-4">
            <div>
              <h2 className="font-serif text-sm font-bold text-white uppercase tracking-wide">
                CANAL OFICIAL DE ATENDIMENTO
              </h2>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Para dúvidas sobre pagamentos, recuperação de acesso ou suporte técnico, escreva diretamente para o nosso e-mail oficial.
              </p>
            </div>

            <div className="bg-[#0A111F] border border-slate-800 rounded-xl p-4 space-y-3">
              <div>
                <p className="text-[11px] text-slate-400">E-mail oficial de suporte</p>
                <p className="text-xs sm:text-sm font-bold text-white mt-0.5 break-all">
                  {EMAIL_SUPORTE}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={abrirMailtoDireto}
                  className="px-3.5 py-2 rounded-lg bg-[#E5C158] hover:bg-[#d4b047] text-[#0A111F] text-xs font-bold inline-flex items-center gap-1.5 transition"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Enviar e-mail ao suporte</span>
                </button>

                <button
                  onClick={copiarEmail}
                  className="px-3 py-2 rounded-lg bg-[#111C33] hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200 inline-flex items-center gap-1.5 transition"
                >
                  {copiado ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copiado!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-400" />
                      <span>Copiar e-mail</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                onClick={onVerificarPremium}
                className="px-3 py-2 rounded-lg bg-[#0A111F] hover:bg-slate-900 border border-slate-700 text-xs font-semibold text-slate-200 inline-flex items-center gap-1.5 transition"
              >
                <Crown className="w-3.5 h-3.5 text-[#E5C158]" />
                <span>Verificar Status Premium</span>
              </button>

              <button
                onClick={onIrParaPerfil}
                className="px-3 py-2 rounded-lg bg-[#0A111F] hover:bg-slate-900 border border-slate-700 text-xs font-semibold text-slate-200 inline-flex items-center gap-1.5 transition"
              >
                <User className="w-3.5 h-3.5 text-slate-400" />
                <span>Meu Perfil</span>
              </button>
            </div>
          </div>

          {/* Orientação de Segurança */}
          <div className="bg-[#111C33] border border-slate-800 rounded-2xl p-5 space-y-2">
            <div className="flex items-center gap-2 text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
              <h3 className="text-xs font-bold uppercase tracking-wide">
                Orientação de Segurança
              </h3>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Nossa equipa nunca solicita sua senha de acesso, código de verificação ou número completo do cartão de crédito. Ao enviar sua mensagem, informe apenas o e-mail da conta e uma descrição objetiva da situação.
            </p>
          </div>
        </div>

        {/* Coluna Direita (7 cols): Formulário de Contacto */}
        <form
          onSubmit={handleEnviarFormulario}
          className="lg:col-span-7 bg-[#111C33] border border-slate-800 rounded-2xl p-6 space-y-4"
        >
          <div>
            <h2 className="font-serif text-sm font-bold text-white uppercase tracking-wide">
              FORMULÁRIO DE CONTACTO
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Preencha os campos abaixo. Ao clicar em <strong className="text-slate-200">Enviar solicitação</strong>, seu aplicativo de e-mail será aberto com destinatário, assunto e descrição prontos para você revisar e enviar.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="text-[11px] font-bold text-slate-300">Nome do usuário</label>
              <input
                type="text"
                required
                value={nomeForm}
                onChange={(e) => setNomeForm(e.target.value)}
                className="w-full mt-1 bg-[#0A111F] border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#E5C158]"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-300">E-mail do usuário</label>
              <input
                type="email"
                required
                value={emailForm}
                onChange={(e) => setEmailForm(e.target.value)}
                className="w-full mt-1 bg-[#0A111F] border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#E5C158]"
              />
            </div>
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-300">Assunto</label>
            <select
              value={assunto}
              onChange={(e) => setAssunto(e.target.value)}
              className="w-full mt-1 bg-[#0A111F] border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#E5C158]"
            >
              <option value="Pagamento">Pagamento</option>
              <option value="Liberação de Acesso Premium">Liberação de Acesso Premium</option>
              <option value="Questões e Gabaritos">Questões e Gabaritos</option>
              <option value="Apostilas, Simulados ou Peças">Apostilas, Simulados ou Peças</option>
              <option value="Cancelamento de Assinatura">Cancelamento de Assinatura</option>
              <option value="Suporte Técnico / Outro">Suporte Técnico / Outro</option>
            </select>
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-300">
              Descrição do problema <span className="text-rose-400">*</span>
            </label>
            <textarea
              required
              rows={4}
              value={descricao}
              onChange={(e) => setDescricao(e.target.value)}
              placeholder="Explique o que aconteceu, a tela em que ocorreu e, se for sobre pagamento, a data aproximada do pagamento (sem informar senhas ou dados de cartão)."
              className="w-full mt-1 bg-[#0A111F] border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#E5C158]"
            />
          </div>

          {avisoEnvio && (
            <div className="bg-emerald-500/15 border border-emerald-500/30 rounded-xl px-3.5 py-2 text-xs text-emerald-300">
              Abrindo seu aplicativo de e-mail com a mensagem pronta para {EMAIL_SUPORTE}...
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <p className="text-[11px] text-slate-400">
              Destinatário: <strong className="text-slate-200">{EMAIL_SUPORTE}</strong>
            </p>

            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#E5C158] hover:bg-[#d4b047] text-[#0A111F] text-xs font-bold inline-flex items-center gap-2 transition"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Enviar solicitação</span>
            </button>
          </div>
        </form>
      </div>

      {/* Perguntas Frequentes (FAQ) */}
      <div className="bg-[#111C33] border border-slate-800 rounded-2xl p-6 space-y-4">
        <div className="flex items-start gap-2.5">
          <HelpCircle className="w-5 h-5 text-[#E5C158] shrink-0 mt-0.5" />
          <div>
            <h2 className="font-serif text-base font-bold text-white uppercase tracking-wide">
              PERGUNTAS FREQUENTES
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Respostas diretas sobre planos, pagamento, cancelamento e recuperação de acesso no Aprova Direito.
            </p>
          </div>
        </div>

        <div className="divide-y divide-slate-800 border-t border-slate-800">
          {PERGUNTAS_FREQUENTES.map((item, idx) => {
            const aberta = faqAbertaIdx === idx;
            return (
              <div key={item.pergunta} className="py-3.5">
                <button
                  type="button"
                  onClick={() => setFaqAbertaIdx(aberta ? null : idx)}
                  className="w-full flex items-center justify-between text-left gap-3 py-1"
                >
                  <span className="text-xs sm:text-sm font-bold text-white">
                    {item.pergunta}
                  </span>
                  {aberta ? (
                    <ChevronUp className="w-4 h-4 text-[#E5C158] shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </button>

                {aberta && (
                  <p className="text-xs text-slate-300 leading-relaxed mt-2 pr-6">
                    {item.resposta}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

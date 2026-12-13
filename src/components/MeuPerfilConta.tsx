import React, { useState } from 'react';
import {
  User,
  LogOut,
  Crown,
  CreditCard,
  Calendar,
  ShieldCheck,
  HelpCircle,
  Save,
  CheckCircle2,
  Mail,
  MessageCircle,
  Gift,
  RefreshCw,
} from 'lucide-react';

interface MeuPerfilContaProps {
  user: any;
  isPremium: boolean;
  isAdmin?: boolean;
  onGerenciarPremiumAluno?: (email: string, liberar: boolean, planoDias: number) => Promise<{ ok: boolean; msg: string }>;
  onListarAlunosGratuitos?: () => Promise<Array<{ uid: string; nome: string; email: string; whatsapp?: string; createdAt?: string }>>;
  onAtualizarNome: (novoNome: string, extraPrefs?: { whatsapp?: string; aceitaWhatsapp?: boolean; aceitaEmail?: boolean }) => Promise<void> | void;
  onAbrirCheckout: () => void;
  onIrParaPlano: () => void;
  onIrParaSuporte: () => void;
  onSairConta: () => void;
}

interface PreferenciasPerfil {
  focoEstudo: string;
  metaDiaria: number;
  whatsapp: string;
  aceitaWhatsapp: boolean;
  aceitaEmail: boolean;
}

function formatarDataPtBR(dateStr?: string): string {
  if (!dateStr) return '27 de novembro de 2026';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return '27 de novembro de 2026';
  return d.toLocaleDateString('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export const MeuPerfilConta: React.FC<MeuPerfilContaProps> = ({
  user,
  isPremium,
  isAdmin = false,
  onGerenciarPremiumAluno,
  onListarAlunosGratuitos,
  onAtualizarNome,
  onAbrirCheckout,
  onIrParaPlano,
  onIrParaSuporte,
  onSairConta,
}) => {
  const [emailAlunoAdmin, setEmailAlunoAdmin] = useState("");
  const [diasPlanoAdmin, setDiasPlanoAdmin] = useState<number>(365);
  const [alunosGratuitos, setAlunosGratuitos] = useState<Array<{ uid: string; nome: string; email: string; whatsapp?: string; createdAt?: string }>>([]);
  const [carregandoAlunos, setCarregandoAlunos] = useState(false);
  const [cupomCampanha, setCupomCampanha] = useState("APROVA20");
  const [enviandoCupomEmail, setEnviandoCupomEmail] = useState<string | null>(null);
  const [avisoCampanha, setAvisoCampanha] = useState<{ ok: boolean; msg: string } | null>(null);

  const CUPONS_INFO: Record<string, string> = {
    APROVA20: "20% de desconto",
    OAB10: "10% de desconto",
    LANCAMENTO: "15% de desconto",
    TESTE50: "50% de desconto",
  };

  const carregarListaGratuitos = async () => {
    if (!onListarAlunosGratuitos) return;
    setCarregandoAlunos(true);
    try {
      const lista = await onListarAlunosGratuitos();
      setAlunosGratuitos(lista);
    } finally {
      setCarregandoAlunos(false);
    }
  };

  const enviarEmailCupom = async (aluno: { nome: string; email: string }) => {
    setEnviandoCupomEmail(aluno.email);
    setAvisoCampanha(null);
    try {
      const resp = await fetch("/api/notificar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tipo: "recuperacao_cupom",
          nome: aluno.nome || aluno.email.split("@")[0],
          email: aluno.email,
          cupom: cupomCampanha,
          desconto: CUPONS_INFO[cupomCampanha] || "20% de desconto",
        }),
      });
      const data = await resp.json();
      if (data.ok) {
        setAvisoCampanha({ ok: true, msg: `E-mail com cupom ${cupomCampanha} enviado para ${aluno.email}!` });
      } else {
        setAvisoCampanha({ ok: false, msg: data.motivo || "Não foi possível enviar o e-mail." });
      }
    } catch {
      setAvisoCampanha({ ok: false, msg: "Erro de conexão ao disparar e-mail." });
    } finally {
      setEnviandoCupomEmail(null);
    }
  };

  const abrirWhatsAppCupom = (aluno: { nome: string; whatsapp?: string }) => {
    const foneLimpo = (aluno.whatsapp || "").replace(/\D/g, "");
    const foneFinal = foneLimpo.startsWith("55") ? foneLimpo : `55${foneLimpo}`;
    const primeiroNome = (aluno.nome || "Doutor(a)").split(" ")[0];
    const descTexto = CUPONS_INFO[cupomCampanha] || "20% de desconto";
    const texto = `Olá, ${primeiroNome}! Tudo bem? Aqui é da equipe *Aprova Direito* ⚖️\n\nVimos que você criou sua conta gratuita na plataforma e liberamos um *presente exclusivo* para acelerar sua aprovação: use o cupom *${cupomCampanha}* e ganhe *${descTexto}* na assinatura Premium!\n\nAcesse agora e ative seu desconto: https://app-aprova-gemini.vercel.app`;
    const url = foneLimpo
      ? `https://wa.me/${foneFinal}?text=${encodeURIComponent(texto)}`
      : `https://wa.me/?text=${encodeURIComponent(texto)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };
  const [statusAdminMsg, setStatusAdminMsg] = useState<{ ok: boolean; msg: string } | null>(null);
  const [processandoAdmin, setProcessandoAdmin] = useState(false);
  const nomeInicial =
    user?.displayName || user?.email?.split('@')[0] || 'Estudante OAB';
  const emailUsuario = user?.email || 'estudante@aprovadireito.com.br';
  const dataCadastro = formatarDataPtBR(user?.metadata?.creationTime);

  const [nomeExibicao, setNomeExibicao] = useState(nomeInicial);
  const [salvoComSucesso, setSalvoComSucesso] = useState(false);

  const [prefs, setPrefs] = useState<PreferenciasPerfil>(() => {
    try {
      const salvo = localStorage.getItem('aprova_perfil_prefs');
      if (salvo) return JSON.parse(salvo);
    } catch {
      // fallback
    }
    const metaDia = Number(localStorage.getItem('aprova_meta_diaria') || '20') || 20;
    return {
      focoEstudo: 'Exame de Ordem - OAB 1ª Fase',
      metaDiaria: metaDia,
      whatsapp: '',
      aceitaWhatsapp: false,
      aceitaEmail: true,
    };
  });

  const handleSalvar = async (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('aprova_perfil_prefs', JSON.stringify(prefs));
    localStorage.setItem('aprova_meta_diaria', String(prefs.metaDiaria));

    try {
      const planoSalvo = JSON.parse(localStorage.getItem('aprova_plano_config') || '{}');
      localStorage.setItem(
        'aprova_plano_config',
        JSON.stringify({
          ...planoSalvo,
          metaQuestoesDia: prefs.metaDiaria,
          metaQuestoesSemana: prefs.metaDiaria * 5,
        })
      );
    } catch {
      // ignora
    }

    if (nomeExibicao.trim() && nomeExibicao.trim() !== nomeInicial) {
      await onAtualizarNome(nomeExibicao.trim());
    }

    setSalvoComSucesso(true);
    setTimeout(() => setSalvoComSucesso(false), 3000);
  };

  const inicialAvatar = (nomeExibicao.trim()[0] || 'A').toUpperCase();
  const badgeFoco = prefs.focoEstudo.includes('1ª Fase')
    ? 'OAB 1ª Fase'
    : prefs.focoEstudo.includes('2ª Fase')
    ? 'OAB 2ª Fase'
    : 'Concursos Jurídicos';

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Cabeçalho */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-[#E5C158]/15 border border-[#E5C158]/30 text-[#E5C158]">
            <User className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-serif text-xl sm:text-2xl font-bold text-white uppercase tracking-wide">
              MEU PERFIL & CONTA DE ESTUDOS
            </h1>
            <p className="text-xs text-slate-400 mt-0.5">
              Seus dados cadastrais, plano e preferências sincronizados no Firebase.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onSairConta}
          className="px-3.5 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-xs font-bold text-rose-300 inline-flex items-center gap-1.5 transition"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sair da conta</span>
        </button>
      </div>

      {/* Grid Principal */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Coluna Esquerda (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          {/* Cartão Identidade */}
          <div className="bg-[#111C33] border border-slate-800 rounded-2xl p-5 text-center space-y-3">
            <div className="w-14 h-14 rounded-full bg-[#0A111F] border-2 border-[#E5C158] flex items-center justify-center mx-auto font-serif text-xl font-bold text-[#E5C158]">
              {inicialAvatar}
            </div>

            <div>
              <h2 className="font-serif text-base font-bold text-white uppercase">
                {nomeExibicao}
              </h2>
              <p className="text-xs text-slate-400 break-all">{emailUsuario}</p>
            </div>

            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-[#0A111F] border border-slate-700 text-[11px] font-bold text-[#E5C158]">
                {badgeFoco}
              </span>
            </div>

            <div className="border-t border-slate-800 pt-3 space-y-2 text-left text-xs">
              <div>
                <p className="text-[11px] text-slate-400">Data de cadastro:</p>
                <p className="font-bold text-slate-200">{dataCadastro}</p>
              </div>
              <div>
                <p className="text-[11px] text-slate-400">Data de criação:</p>
                <p className="font-bold text-slate-200">{dataCadastro}</p>
              </div>
              <div className="flex items-center justify-between pt-1">
                <span className="text-[11px] text-slate-400">Plano atual:</span>
                <span
                  className={`px-2.5 py-0.5 rounded-md text-[11px] font-bold ${
                    isPremium
                      ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-300'
                      : 'bg-slate-800 border border-slate-700 text-emerald-400'
                  }`}
                >
                  {isPremium ? 'Premium Ativo' : 'Gratuito'}
                </span>
              </div>
            </div>
          </div>

          {/* Cartão Plano do Aluno */}
          <div className="bg-[#111C33] border border-[#E5C158]/40 rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-white">PLANO DO ALUNO</span>
              <span className="px-2 py-0.5 rounded bg-[#0A111F] border border-slate-700 text-[10px] font-bold text-[#E5C158]">
                {isPremium ? 'Premium' : 'Gratuito'}
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              {isPremium
                ? 'Você possui acesso ilimitado às 4.100 questões, 40 simulados, 42 peças e 31 apostilas.'
                : 'Você está utilizando o plano gratuito. Desbloqueie simulados ilimitados e banco ampliado com o Premium.'}
            </p>

            <div className="space-y-2 pt-1">
              {!isPremium && (
                <button
                  type="button"
                  onClick={onAbrirCheckout}
                  className="w-full py-2.5 px-3 rounded-xl bg-[#E5C158] hover:bg-[#d4b047] text-[#0A111F] text-xs font-bold inline-flex items-center justify-center gap-1.5 transition"
                >
                  <Crown className="w-3.5 h-3.5" />
                  <span>Assinar Premium (R$ 29,90)</span>
                </button>
              )}

              <button
                type="button"
                onClick={onAbrirCheckout}
                className="w-full py-2 px-3 rounded-xl bg-[#0A111F] hover:bg-slate-900 border border-slate-700 text-xs font-semibold text-slate-200 inline-flex items-center justify-center gap-1.5 transition"
              >
                <CreditCard className="w-3.5 h-3.5 text-[#E5C158]" />
                <span>Minha Assinatura</span>
              </button>

              <button
                type="button"
                onClick={onIrParaPlano}
                className="w-full py-2 px-3 rounded-xl bg-[#0A111F] hover:bg-slate-900 border border-slate-700 text-xs font-semibold text-slate-200 inline-flex items-center justify-center gap-1.5 transition"
              >
                <Calendar className="w-3.5 h-3.5 text-[#E5C158]" />
                <span>Plano de Estudos</span>
              </button>
            </div>
          </div>

          {/* Segurança da Conta */}
          <div className="bg-[#111C33] border border-slate-800 rounded-2xl p-4 space-y-1.5">
            <div className="flex items-center gap-2 text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
              <h3 className="text-xs font-bold">Segurança da Conta</h3>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Sua senha é protegida por criptografia de ponta do Firebase Authentication e suas respostas ficam isoladas na sua conta no Firestore.
            </p>
          </div>

          {/* Precisa de atendimento? */}
          <div className="bg-[#111C33] border border-slate-800 rounded-2xl p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-[#E5C158]">
              <HelpCircle className="w-4 h-4" />
              <h3 className="text-xs font-bold">Precisa de atendimento?</h3>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Consulte respostas rápidas sobre planos, cancelamento e acesso ou envie uma solicitação ao suporte.
            </p>
            <button
              type="button"
              onClick={onIrParaSuporte}
              className="w-full py-2 px-3 rounded-xl bg-[#0A111F] hover:bg-slate-900 border border-slate-700 text-xs font-semibold text-slate-200 inline-flex items-center justify-center gap-1.5 transition"
            >
              <HelpCircle className="w-3.5 h-3.5 text-[#E5C158]" />
              <span>Ajuda e Suporte</span>
            </button>
          </div>
        </div>

        {/* Coluna Direita (8 cols): Preferências e Metas */}
        <form
          onSubmit={handleSalvar}
          className="lg:col-span-8 bg-[#111C33] border border-slate-800 rounded-2xl p-6 space-y-5 h-fit"
        >
          <h2 className="font-serif text-base font-bold text-white uppercase tracking-wide">
            PREFERÊNCIAS E METAS DE ESTUDO
          </h2>

          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-300">Nome de Exibição</label>
              <input
                type="text"
                required
                value={nomeExibicao}
                onChange={(e) => setNomeExibicao(e.target.value)}
                className="w-full mt-1 bg-[#0A111F] border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#E5C158]"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300">E-mail Cadastrado</label>
              <input
                type="email"
                disabled
                value={emailUsuario}
                className="w-full mt-1 bg-[#0A111F]/60 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-400 cursor-not-allowed"
              />
              <p className="text-[11px] text-slate-500 mt-1">
                Para alterar seu e-mail de acesso, entre em contato com o suporte.
              </p>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300">
                Foco Principal de Estudos
              </label>
              <select
                value={prefs.focoEstudo}
                onChange={(e) => setPrefs({ ...prefs, focoEstudo: e.target.value })}
                className="w-full mt-1 bg-[#0A111F] border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#E5C158]"
              >
                <option value="Exame de Ordem - OAB 1ª Fase">
                  Exame de Ordem - OAB 1ª Fase
                </option>
                <option value="Exame de Ordem - OAB 2ª Fase">
                  Exame de Ordem - OAB 2ª Fase (Prático-Profissional)
                </option>
                <option value="Carreiras Jurídicas e Concursos">
                  Carreiras Jurídicas e Concursos Públicos
                </option>
                <option value="Graduação em Direito">Graduação em Direito</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300">
                Meta Diária de Questões
              </label>
              <input
                type="number"
                min={5}
                max={200}
                value={prefs.metaDiaria}
                onChange={(e) =>
                  setPrefs({
                    ...prefs,
                    metaDiaria: Math.max(5, Number(e.target.value) || 20),
                  })
                }
                className="w-full mt-1 bg-[#0A111F] border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#E5C158]"
              />
              <p className="text-[11px] text-slate-500 mt-1">
                Sua meta será sincronizada com o Painel de Desempenho.
              </p>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300">
                WhatsApp com DDD (Opcional)
              </label>
              <input
                type="tel"
                placeholder="(11) 99999-9999"
                value={prefs.whatsapp}
                onChange={(e) => setPrefs({ ...prefs, whatsapp: e.target.value })}
                className="w-full mt-1 bg-[#0A111F] border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#E5C158]"
              />
            </div>

            {/* Preferências de Comunicação & LGPD */}
            <div className="bg-[#0A111F] border border-slate-800 rounded-xl p-4 space-y-3">
              <div>
                <h3 className="text-xs font-bold uppercase text-white">
                  PREFERÊNCIAS DE COMUNICAÇÃO & LGPD
                </h3>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Gerencie para quais canais você autoriza o envio de dicas de estudo, simulados e novidades da plataforma.
                </p>
              </div>

              <label className="flex items-start gap-2.5 text-xs text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={prefs.aceitaWhatsapp}
                  onChange={(e) =>
                    setPrefs({ ...prefs, aceitaWhatsapp: e.target.checked })
                  }
                  className="mt-0.5 rounded border-slate-600 text-[#E5C158] focus:ring-0"
                />
                <span>
                  Autorizo o recebimento de mensagens e dicas de estudo via{' '}
                  <strong className="text-white">WhatsApp</strong>.
                </span>
              </label>

              <label className="flex items-start gap-2.5 text-xs text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={prefs.aceitaEmail}
                  onChange={(e) =>
                    setPrefs({ ...prefs, aceitaEmail: e.target.checked })
                  }
                  className="mt-0.5 rounded border-slate-600 text-[#E5C158] focus:ring-0"
                />
                <span>
                  Autorizo o recebimento de materiais, apostilas e ofertas promocionais por{' '}
                  <strong className="text-white">E-mail</strong>.
                </span>
              </label>
            </div>
          </div>

          {salvoComSucesso && (
            <div className="bg-emerald-500/15 border border-emerald-500/30 rounded-xl px-4 py-2.5 text-xs text-emerald-300 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>Configurações e metas salvas com sucesso!</span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
            <button
              type="button"
              onClick={onSairConta}
              className="text-xs font-semibold text-rose-400 hover:underline inline-flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sair da conta</span>
            </button>

            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#E5C158] hover:bg-[#d4b047] text-[#0A111F] text-xs font-bold inline-flex items-center gap-2 transition"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Salvar Configurações</span>
            </button>
          </div>
        </form>
      </div>

      {isAdmin && onGerenciarPremiumAluno && (
        <div className="bg-gradient-to-br from-[#17294D] to-[#0A111F] border border-[#E5C158]/50 rounded-2xl p-5 space-y-4 shadow-xl">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#E5C158]">
                Área Restrita do Administrador
              </span>
              <h3 className="text-base font-bold text-white">
                Liberar ou Revogar Acesso Premium Manualmente
              </h3>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-[#E5C158]/20 text-[#E5C158] text-xs font-bold">
              Admin Ativo
            </span>
          </div>

          <p className="text-xs text-slate-300">
            Informe o e-mail de cadastro do aluno no app para ativar ou remover o Plano Premium imediatamente no banco de dados.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <input
              type="email"
              value={emailAlunoAdmin}
              onChange={(e) => setEmailAlunoAdmin(e.target.value)}
              placeholder="E-mail do aluno (ex: aluno@gmail.com)"
              className="md:col-span-2 rounded-xl bg-[#0A111F] border border-slate-700 px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#E5C158]"
            />
            <select
              value={diasPlanoAdmin}
              onChange={(e) => setDiasPlanoAdmin(Number(e.target.value))}
              className="rounded-xl bg-[#0A111F] border border-slate-700 px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#E5C158]"
            >
              <option value={30}>Mensal (30 dias)</option>
              <option value={365}>Anual (365 dias)</option>
              <option value={3650}>Vitalício (10 anos)</option>
            </select>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              disabled={processandoAdmin}
              onClick={async () => {
                if (!emailAlunoAdmin.trim()) {
                  setStatusAdminMsg({ ok: false, msg: "Digite o e-mail do aluno primeiro." });
                  return;
                }
                setProcessandoAdmin(true);
                const res = await onGerenciarPremiumAluno(emailAlunoAdmin.trim().toLowerCase(), true, diasPlanoAdmin);
                setStatusAdminMsg(res);
                setProcessandoAdmin(false);
              }}
              className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-xs font-bold transition"
            >
              {processandoAdmin ? "Processando..." : "Liberar Acesso Premium"}
            </button>

            <button
              type="button"
              disabled={processandoAdmin}
              onClick={async () => {
                if (!emailAlunoAdmin.trim()) {
                  setStatusAdminMsg({ ok: false, msg: "Digite o e-mail do aluno primeiro." });
                  return;
                }
                setProcessandoAdmin(true);
                const res = await onGerenciarPremiumAluno(emailAlunoAdmin.trim().toLowerCase(), false, 0);
                setStatusAdminMsg(res);
                setProcessandoAdmin(false);
              }}
              className="px-4 py-2.5 rounded-xl bg-rose-600/80 hover:bg-rose-600 disabled:opacity-50 text-white text-xs font-bold transition"
            >
              Revogar Premium
            </button>
          </div>

          {statusAdminMsg && (
            <div
              className={`p-3 rounded-xl text-xs font-medium border ${
                statusAdminMsg.ok
                  ? "bg-emerald-950/50 border-emerald-500/40 text-emerald-300"
                  : "bg-rose-950/50 border-rose-500/40 text-rose-300"
              }`}
            >
              {statusAdminMsg.msg}
            </div>
          )}
        </div>
      )}


      {isAdmin && (
        <div className="bg-gradient-to-br from-[#101D38] to-[#0A111F] border border-[#E5C158]/40 rounded-2xl p-5 space-y-4 shadow-xl">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#E5C158] flex items-center gap-1.5">
                <Gift className="w-3.5 h-3.5" />
                <span>Recuperação de Alunos (Custo Zero)</span>
              </span>
              <h3 className="text-base font-bold text-white mt-0.5">
                Convidar Cadastrados Não Pagantes com Cupom
              </h3>
            </div>

            <div className="flex items-center gap-2">
              <select
                value={cupomCampanha}
                onChange={(e) => setCupomCampanha(e.target.value)}
                className="rounded-xl bg-[#0A111F] border border-[#E5C158]/50 px-3 py-2 text-xs font-bold text-[#E5C158] focus:outline-none"
              >
                <option value="APROVA20">Cupom APROVA20 (20% OFF)</option>
                <option value="OAB10">Cupom OAB10 (10% OFF)</option>
                <option value="LANCAMENTO">Cupom LANCAMENTO (15% OFF)</option>
                <option value="TESTE50">Cupom TESTE50 (50% OFF)</option>
              </select>

              <button
                type="button"
                onClick={carregarListaGratuitos}
                disabled={carregandoAlunos}
                className="px-3 py-2 rounded-xl bg-[#E5C158] hover:bg-[#d4b047] text-[#0A111F] text-xs font-bold inline-flex items-center gap-1.5 transition"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${carregandoAlunos ? "animate-spin" : ""}`} />
                <span>{carregandoAlunos ? "Buscando..." : "Listar Alunos"}</span>
              </button>
            </div>
          </div>

          <p className="text-xs text-slate-300">
            Clique em <strong>Listar Alunos</strong> para carregar quem se cadastrou no app mas ainda está no plano gratuito. Dispare o e-mail com cupom pelo Resend ou chame direto no WhatsApp com a mensagem pronta.
          </p>

          {avisoCampanha && (
            <div
              className={`p-3 rounded-xl text-xs font-medium border ${
                avisoCampanha.ok
                  ? "bg-emerald-950/50 border-emerald-500/40 text-emerald-300"
                  : "bg-rose-950/50 border-rose-500/40 text-rose-300"
              }`}
            >
              {avisoCampanha.msg}
            </div>
          )}

          {alunosGratuitos.length > 0 ? (
            <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
              {alunosGratuitos.map((aluno) => (
                <div
                  key={aluno.uid}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 p-3 rounded-xl bg-[#0A111F]/90 border border-slate-800"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-white truncate">
                      {aluno.nome || "Aluno sem nome"}
                    </p>
                    <p className="text-[11px] text-slate-400 truncate">
                      {aluno.email} {aluno.whatsapp ? `• 📱 ${aluno.whatsapp}` : "• Sem WhatsApp cadastrado"}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      disabled={enviandoCupomEmail === aluno.email}
                      onClick={() => enviarEmailCupom(aluno)}
                      className="px-3 py-1.5 rounded-lg bg-sky-600/20 hover:bg-sky-600/30 border border-sky-500/40 text-sky-300 text-[11px] font-bold inline-flex items-center gap-1.5 transition"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>{enviandoCupomEmail === aluno.email ? "Enviando..." : "E-mail + Cupom"}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => abrirWhatsAppCupom(aluno)}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 text-[11px] font-bold inline-flex items-center gap-1.5 transition"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-4 text-xs text-slate-400 border border-dashed border-slate-800 rounded-xl">
              Nenhum aluno gratuito carregado ainda. Clique em <strong>Listar Alunos</strong> acima.
            </div>
          )}
        </div>
      )}

    </div>
  );
};

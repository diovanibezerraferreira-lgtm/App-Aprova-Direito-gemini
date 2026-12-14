import { BannerInstalarIOS } from "./components/BannerInstalarIOS";
import { PainelTrilhasCarreira } from "./components/PainelTrilhasCarreira";
import { TRILHAS_CARREIRA, type TrilhaCarreira } from "./data/trilhasCarreira";
import { BotaoInstalarApp } from "./components/BotaoInstalarApp";
import { RodapeLegalLGPD, ModalDocumentosLegais, VERSAO_TERMOS } from "./components/DocumentosLegais";
import { MeuPerfilConta } from './components/MeuPerfilConta';
import { CentralSuporte } from './components/CentralSuporte';
import { PlanoEstudosCalendario } from './components/PlanoEstudosCalendario';
import { RelatorioDesempenho } from './components/RelatorioDesempenho';
import { BibliotecaApostilas } from './components/BibliotecaApostilas';
import { CentralOAB } from './components/CentralOAB';
import { CatalogoSimulados } from './components/CatalogoSimulados';
import { type SimuladoDirecionado } from './data/simuladosData';
import { LaboratorioPecas } from './components/LaboratorioPecas';
import React, { useState, useEffect, useMemo } from 'react';
import {
  Scale, Clock, Trophy, Sparkles, CheckCircle2,
  XCircle, ChevronRight, ChevronLeft, Send,
  Filter, Crown, User, QrCode, Copy, Check,
  LogIn, LogOut, Loader2, Tag, BarChart2, Lock
} from 'lucide-react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  updateProfile,
  type User as FirebaseUser
} from 'firebase/auth';
import { collection,
  doc,
  setDoc,
  deleteDoc,
  getDocs,
  onSnapshot,
  query,
  orderBy,
  limit, where, updateDoc } from "firebase/firestore";
import { auth, googleProvider, db } from './firebase';

interface Question {
  id: string;
  disciplina: string;
  tema?: string;
  assunto?: string;
  dificuldade?: 'Fácil' | 'Médio' | 'Difícil';
  banca: string;
  ano: number;
  enunciado: string;
  alternativas: string[];
  correta: number;
  fundamentacao: string;
}

interface RankingItem {
  uid: string;
  nome: string;
  estado: string;
  pontos: number;
  acertos: string;
}

const DISCIPLINAS_OFICIAIS = [
  'Ética', 'Constitucional', 'Civil', 'Proc. Civil', 'Penal', 'Proc. Penal', 'LEP',
  'Trabalho', 'Proc. Trabalho', 'Administrativo', 'Tributário', 'Empresarial',
  'Ambiental', 'Internacional', 'Dir. Humanos', 'Consumidor', 'ECA',
  'Previdenciário', 'Financeiro', 'Eleitoral', 'Filosofia'
];

const LIMITE_DIARIO_GRATUITO = 10;
const ADMIN_EMAILS = ["diovanibezerraferreira@gmail.com"];

export default function App() {
  const [somenteDisciplinasTrilha, setSomenteDisciplinasTrilha] = useState<boolean>(true);
  const [trilhaCarreiraId, setTrilhaCarreiraId] = useState<string>(() => localStorage.getItem("aprova_trilha_id") || "oab");
  const trilhaAtual = TRILHAS_CARREIRA.find((t) => t.id === trilhaCarreiraId) || TRILHAS_CARREIRA[0];
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authName, setAuthName] = useState('');
  const [aceiteTermosLGPD, setAceiteTermosLGPD] = useState(false);
  const [explicacaoNvidia, setExplicacaoNvidia] = useState<string>("");
  const [carregandoNvidia, setCarregandoNvidia] = useState(false);
  const [aceiteMarketingEmail, setAceiteMarketingEmail] = useState(false);
  const [modalLegalAuth, setModalLegalAuth] = useState<"termos" | "privacidade" | null>(null);
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState<'inicio' | 'oab' | 'carreiras' | 'questoes' | 'simulados' | 'pecas' | 'apostilas' | 'desempenho' | 'plano' | 'cupons' | 'suporte' | 'perfil'>('inicio');
  const [listaCupons, setListaCupons] = useState<Array<{ id: string; tipo: 'percentual' | 'fixo'; valor: number; ativo: boolean }>>([]);
  const [novoCupomCodigo, setNovoCupomCodigo] = useState('');
  const [novoCupomTipo, setNovoCupomTipo] = useState<'percentual' | 'fixo'>('percentual');
  const [novoCupomValor, setNovoCupomValor] = useState('');
  const [salvandoCupom, setSalvandoCupom] = useState(false);
  const [isPremium, setIsPremium] = useState(false);
  const isAdmin = Boolean(user?.email && ADMIN_EMAILS.includes(user.email.toLowerCase()));

  useEffect(() => {
    if (!isAdmin) return;
    const unsub = onSnapshot(collection(db, "cupons"), (snap) => {
      setListaCupons(
        snap.docs.map((d) => ({
          id: d.id,
          tipo: (d.data().tipo as 'percentual' | 'fixo') || 'percentual',
          valor: Number(d.data().valor || 0),
          ativo: d.data().ativo !== false,
        }))
      );
    });
    return () => unsub();
  }, [isAdmin]);

  const handleSalvarCupom = async (e: React.FormEvent) => {
    e.preventDefault();
    const codigo = novoCupomCodigo.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, "");
    const valorNum = Number(String(novoCupomValor).replace(",", "."));
    if (!codigo || !valorNum || valorNum <= 0) return;
    setSalvandoCupom(true);
    try {
      await setDoc(doc(db, "cupons", codigo), {
        tipo: novoCupomTipo,
        valor: valorNum,
        ativo: true,
        updatedAt: new Date().toISOString(),
      });
      setNovoCupomCodigo("");
      setNovoCupomValor("");
    } finally {
      setSalvandoCupom(false);
    }
  };

  const handleAlternarCupom = async (id: string, ativoAtual: boolean) => {
    await setDoc(doc(db, "cupons", id), { ativo: !ativoAtual }, { merge: true });
  };

  const handleExcluirCupom = async (id: string) => {
    await deleteDoc(doc(db, "cupons", id));
  };
  const [showPremiumModal, setShowPremiumModal] = useState(false);

  const [questoes, setQuestoes] = useState<Question[]>([]);
  const [carregandoQuestoes, setCarregandoQuestoes] = useState(true);
  const [disciplinaFiltro, setDisciplinaFiltro] = useState<string>('Todas');
  const [temaFiltro, setTemaFiltro] = useState<string>('Todos');
  const [dificuldadeFiltro, setDificuldadeFiltro] = useState<string>('Todas');
  const [statusFiltro, setStatusFiltro] = useState<'todas' | 'nao_resolvidas' | 'erradas' | 'acertadas'>('nao_resolvidas');

  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [historicoRespostas, setHistoricoRespostas] = useState<Record<string, { escolhida: number; acertou: boolean; data?: string }>>({});

  const [iaInput, setIaInput] = useState<string>('');
  const [iaMessages, setIaMessages] = useState<{ role: 'ai' | 'user'; text: string }[]>([]);
  const [iaLoading, setIaLoading] = useState<boolean>(false);

  const [simuladoAtivo, setSimuladoAtivo] = useState<boolean>(false);
  const [simuladoAtualInfo, setSimuladoAtualInfo] = useState<SimuladoDirecionado | null>(null);
  const [questoesDoSimulado, setQuestoesDoSimulado] = useState<any[]>([]);
  const [simuladoRespostas, setSimuladoRespostas] = useState<Record<string, number>>({});
  const [simuladoFinalizado, setSimuladoFinalizado] = useState<boolean>(false);
  const [tempoRestante, setTempoRestante] = useState<number>(1800);
  const [ranking, setRanking] = useState<RankingItem[]>([]);

  const [planoSelecionado, setPlanoSelecionado] = useState<'mensal' | 'anual'>('anual');
  const [cpfAluno, setCpfAluno] = useState('');
  const [cupomDesconto, setCupomDesconto] = useState('');
  const [resumoDesconto, setResumoDesconto] = useState<{ cupom: string; valor: number } | null>(null);
  const [pixData, setPixData] = useState<{ encodedImage?: string; payload?: string } | null>(null);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [checkoutError, setCheckoutError] = useState('');
  const [copiado, setCopiado] = useState(false);

  useEffect(() => {
    const unsubAuth = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);

      if (currentUser) {
        const userRef = doc(db, 'users', currentUser.uid);
        setDoc(
          userRef,
          {
            uid: currentUser.uid,
            nome: currentUser.displayName || 'Estudante OAB',
            email: currentUser.email,
            ultimoAcesso: new Date().toISOString(),
          },
          { merge: true }
        );

        const unsubUser = onSnapshot(userRef, (snap) => {
          if (snap.exists()) {
            const data = snap.data();
            setIsPremium(Boolean(data.isPremium));
            if (data.historicoRespostas) {
              setHistoricoRespostas(data.historicoRespostas);
            }
          }
        });
        return () => unsubUser();
      } else {
        setIsPremium(false);
      }
    });
    return () => unsubAuth();
  }, []);

  const recarregarQuestoesFirestore = async (forcar = false) => {
    setCarregandoQuestoes(true);
    const CACHE_KEY = 'aprova_direito_questoes_v2';
    const CACHE_TTL = 30 * 24 * 60 * 60 * 1000; // 24 horas

    try {
      if (!forcar) {
        const cachedRaw = localStorage.getItem(CACHE_KEY);
        if (cachedRaw) {
          const parsed = JSON.parse(cachedRaw);
          if (parsed?.ts && Date.now() - parsed.ts < CACHE_TTL && Array.isArray(parsed.lista) && parsed.lista.length > 0) {
            setQuestoes(parsed.lista);
            setCarregandoQuestoes(false);
            return;
          }
        }
      }

      let extrasLocais: Question[] = [];
      try {
        const respExtras = await fetch('/questoes-extras.json');
        if (respExtras.ok) extrasLocais = await respExtras.json();
      } catch {}
      let listaFirestore: Question[] = [];
      try {
        const qSnap = await getDocs(collection(db, 'questions'));
        listaFirestore = qSnap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            disciplina: data.disciplina || 'Geral',
            tema: data.tema || data.assunto || 'Geral',
            assunto: data.assunto || data.tema || 'Geral',
            dificuldade: data.dificuldade || 'Médio',
            banca: data.banca || 'FGV - OAB',
            ano: data.ano || 2025,
            enunciado: data.enunciado || '',
            alternativas: data.alternativas || [],
            correta: typeof data.correta === 'number' ? data.correta : 0,
            fundamentacao: data.fundamentacao || data.explicacao || '',
          };
        });
      } catch {}
      const vistos = new Set<string>();
      const lista: Question[] = [];
      for (const q of [...extrasLocais, ...listaFirestore]) {
        const chave = (q.enunciado || '').toLowerCase().trim().slice(0, 140);
        if (chave && !vistos.has(chave)) {
          vistos.add(chave);
          lista.push(q);
        }
      }
      setQuestoes(lista);
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), lista }));
      } catch {}
    } catch (err) {
      console.error('Erro ao buscar questões:', err);
      const cachedRaw = localStorage.getItem(CACHE_KEY);
      if (cachedRaw) {
        try {
          const parsed = JSON.parse(cachedRaw);
          if (Array.isArray(parsed.lista)) setQuestoes(parsed.lista);
        } catch {}
      }
    } finally {
      setCarregandoQuestoes(false);
    }
  };

  useEffect(() => {
    recarregarQuestoesFirestore();

    const qRank = query(collection(db, 'leaderboard'), orderBy('pontos', 'desc'), limit(20));
    const unsubRank = onSnapshot(
      qRank,
      (snap) => {
        setRanking(snap.docs.map((d) => d.data() as RankingItem));
      },
      () => {}
    );
    return () => unsubRank();
  }, []);

  const contagemPorDisciplina = useMemo(() => {
    const mapa: Record<string, number> = {};
    for (const q of questoes) {
      mapa[q.disciplina] = (mapa[q.disciplina] || 0) + 1;
    }
    return mapa;
  }, [questoes]);

  const temasDisponiveis = useMemo(() => {
    const base = disciplinaFiltro === 'Todas'
      ? questoes
      : questoes.filter((q) => q.disciplina === disciplinaFiltro);
    const mapa: Record<string, number> = {};
    for (const q of base) {
      const t = q.tema || q.assunto || 'Geral';
      mapa[t] = (mapa[t] || 0) + 1;
    }
    return Object.entries(mapa).sort((a, b) => b[1] - a[1]);
  }, [questoes, disciplinaFiltro]);

  const disciplinasDaTrilha = useMemo(
    () => new Set(trilhaAtual.disciplinas.map((d) => d.nome.toLowerCase())),
    [trilhaAtual]
  );

  const questoesFiltradas = useMemo(() => {
    return questoes.filter((q) => {
      if (somenteDisciplinasTrilha && trilhaCarreiraId !== "oab") {
        const discQ = (q.disciplina || "").toLowerCase();
        const pertence = Array.from(disciplinasDaTrilha).some((d) => discQ.includes(d) || d.includes(discQ));
        if (!pertence) return false;
      }
      if (disciplinaFiltro !== 'Todas' && q.disciplina !== disciplinaFiltro) return false;
      if (temaFiltro !== 'Todos' && q.tema !== temaFiltro) return false;
      if (dificuldadeFiltro !== 'Todas' && q.dificuldade !== dificuldadeFiltro) return false;
      const resp = historicoRespostas[q.id];
      if (statusFiltro === 'nao_resolvidas' && resp) return false;
      if (statusFiltro === 'erradas' && (!resp || resp.acertou)) return false;
      if (statusFiltro === 'acertadas' && (!resp || !resp.acertou)) return false;
      return true;
    });
  }, [questoes, disciplinaFiltro, temaFiltro, dificuldadeFiltro, statusFiltro, historicoRespostas]);

  const estatisticasAluno = useMemo(() => {
    const mapaQuestoes = new Map(questoes.map((q) => [q.id, q]));
    let totalRespondidas = 0;
    let totalAcertos = 0;
    let totalErros = 0;
    const porDisciplina: Record<string, { respondidas: number; acertos: number }> = {};

    for (const [qId, reg] of Object.entries(historicoRespostas)) {
      totalRespondidas += 1;
      if (reg.acertou) totalAcertos += 1;
      else totalErros += 1;

      const qObj = mapaQuestoes.get(qId);
      const disc = qObj?.disciplina || 'Outras';
      if (!porDisciplina[disc]) porDisciplina[disc] = { respondidas: 0, acertos: 0 };
      porDisciplina[disc].respondidas += 1;
      if (reg.acertou) porDisciplina[disc].acertos += 1;
    }

    const disciplinasOrdenadas = Object.entries(porDisciplina)
      .map(([nome, dados]) => ({
        nome,
        respondidas: dados.respondidas,
        acertos: dados.acertos,
        taxa: Math.round((dados.acertos / dados.respondidas) * 100),
      }))
      .sort((a, b) => b.respondidas - a.respondidas);

    const taxaGeral = totalRespondidas > 0 ? Math.round((totalAcertos / totalRespondidas) * 100) : 0;
    return { totalRespondidas, totalAcertos, totalErros, taxaGeral, disciplinasOrdenadas };
  }, [questoes, historicoRespostas]);

  const questaoAtual = questoesFiltradas[currentIdx] || questoesFiltradas[0];

  const jaPosicionouInicial = React.useRef(false);
  useEffect(() => {
    if (questoes.length === 0) return;
    const totalHist = Object.keys(historicoRespostas).length;
    if (!jaPosicionouInicial.current && totalHist > 0) {
      const idxProxima = questoesFiltradas.findIndex((q) => !historicoRespostas[q.id]);
      if (idxProxima !== -1) {
        setCurrentIdx(idxProxima);
      }
      jaPosicionouInicial.current = true;
    }
  }, [questoes, questoesFiltradas, historicoRespostas]);

  useEffect(() => {
    if (!questaoAtual) return;
    const prev = historicoRespostas[questaoAtual.id];
    if (prev) {
      setSelectedOption(prev.escolhida);
      setIsAnswered(true);
    } else {
      setSelectedOption(null);
      setIsAnswered(false);
    }
    setIaMessages([]);
  }, [currentIdx, disciplinaFiltro, temaFiltro, dificuldadeFiltro, questaoAtual?.id]);

  useEffect(() => {
    if (!simuladoAtivo || simuladoFinalizado) return;
    const timer = setInterval(() => {
      setTempoRestante((prev) => {
        if (prev <= 1) {
          finalizarSimulado();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [simuladoAtivo, simuladoFinalizado]);

  const hojeStr = new Date().toISOString().slice(0, 10);
  const respondidasHoje = Object.values(historicoRespostas).filter((r) => r.data === hojeStr).length;
  const atingiuLimiteGratuito = !isPremium && respondidasHoje >= LIMITE_DIARIO_GRATUITO;

  const handleConfirmarResposta = async () => {
    if (selectedOption === null || !questaoAtual) return;
    if (atingiuLimiteGratuito) {
      setShowPremiumModal(true);
      return;
    }

    const acertou = selectedOption === questaoAtual.correta;
    setIsAnswered(true);

    const novoHistorico = {
      ...historicoRespostas,
      [questaoAtual.id]: { escolhida: selectedOption, acertou, data: hojeStr },
    };
    setHistoricoRespostas(novoHistorico);

    if (user) {
      await setDoc(doc(db, 'users', user.uid), { historicoRespostas: novoHistorico }, { merge: true });
    }
  };

  const handlePerguntarProfessorIA = (perguntaCustom?: string) => {
    const texto = perguntaCustom || iaInput;
    if (!texto.trim() || !questaoAtual) return;

    setIaMessages((prev) => [...prev, { role: 'user', text: texto }]);
    setIaInput('');
    setIaLoading(true);

    setTimeout(() => {
      const letraCorreta = ['A', 'B', 'C', 'D'][questaoAtual.correta];
      const resposta = `Análise Jurídica — **${questaoAtual.disciplina}** (${questaoAtual.tema || questaoAtual.assunto}):\n\n` +
        `📌 **Gabarito Oficial:** Alternativa **${letraCorreta}**.\n\n` +
        `⚖️ **Fundamentação Legal:** ${questaoAtual.fundamentacao}\n\n` +
        `💡 **Dica de Prova:** Observe o nível de dificuldade (**${questaoAtual.dificuldade || 'Médio'}**) e confira sempre a literalidade do dispositivo citado.`;
      setIaMessages((prev) => [...prev, { role: 'ai', text: resposta }]);
      setIaLoading(false);
    }, 500);
  };

  const finalizarSimulado = async () => {
    setSimuladoFinalizado(true);
    const amostra = questoes.slice(0, 20);
    let acertos = 0;
    amostra.forEach((q) => {
      if (simuladoRespostas[q.id] === q.correta) acertos++;
    });
    const pontos = acertos * 100 + Math.floor(tempoRestante / 60);
    const percentual = amostra.length > 0 ? `${Math.round((acertos / amostra.length) * 100)}%` : '0%';

    if (user) {
      await setDoc(
        doc(db, 'leaderboard', user.uid),
        {
          uid: user.uid,
          nome: user.displayName || user.email?.split('@')[0] || 'Candidato',
          estado: 'BR',
          pontos,
          acertos: percentual,
          atualizadoEm: new Date().toISOString(),
        },
        { merge: true }
      );
    }
  };

  const handleGerarAssinaturaAsaas = async () => {
    if (!user) {
      setShowPremiumModal(false);
      setShowAuthModal(true);
      return;
    }
    if (!cpfAluno || cpfAluno.replace(/\D/g, '').length < 11) {
      setCheckoutError('Informe um CPF válido com 11 dígitos.');
      return;
    }

    setCheckoutLoading(true);
    setCheckoutError('');
    try {
      const resp = await fetch('/api/criar-assinatura', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          uid: user.uid,
          nome: user.displayName || 'Aluno Aprova Direito',
          email: user.email,
          cpfCnpj: cpfAluno,
          planoId: planoSelecionado,
          cupom: cupomDesconto.trim().toUpperCase(),
          billingType: 'PIX',
        }),
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || 'Erro ao gerar cobrança no Asaas.');
      if (data.cupomAplicado) {
        setResumoDesconto({ cupom: data.cupomAplicado, valor: data.valorCobrado });
      } else {
        setResumoDesconto(null);
      }
      setPixData(data.pix || { payload: data.invoiceUrl });
    } catch (err: any) {
      setCheckoutError(err.message);
    } finally {
      setCheckoutLoading(false);
    }
  };

  const handleLoginGoogle = async () => {
    setAuthError('');
    try {
      await signInWithPopup(auth, googleProvider);
      setShowAuthModal(false);
    } catch (err: any) {
      setAuthError(err.message);
    }
  };

  
  
  useEffect(() => {
    setExplicacaoNvidia("");
    if (
      questaoAtual &&
      typeof selectedOption !== "undefined" &&
      selectedOption !== null &&
      !(questaoAtual.fundamentacao || "").trim()
    ) {
      consultarTutorNvidia();
    }
  }, [questaoAtual?.id, selectedOption]);

  const consultarTutorNvidia = async () => {
    if (!questaoAtual || carregandoNvidia) return;
    setCarregandoNvidia(true);
    setExplicacaoNvidia("");
    try {
      const resp = await fetch("/api/tutor-nvidia", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          enunciado: questaoAtual.enunciado,
          alternativas: questaoAtual.alternativas,
          correta: questaoAtual.correta,
          contextoCarreira: trilhaAtual.instrucaoTutorIA,
          respostaUsuario: typeof selectedOption !== "undefined" ? selectedOption : undefined,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || "Erro ao consultar IA");
      setExplicacaoNvidia(data.resposta || "Sem resposta no momento.");
    } catch (e: any) {
      setExplicacaoNvidia("⚠️ " + (e?.message || "Não foi possível gerar a análise agora. Verifique NVIDIA_API_KEY na Vercel."));
    } finally {
      setCarregandoNvidia(false);
    }
  };

  const handleAuthEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (authMode === "register" && !aceiteTermosLGPD) {
      setAuthError("Para criar sua conta, confirme ter 18 anos ou mais e aceite os Termos de Uso e a Política de Privacidade (LGPD).");
      return;
    }
    if (authMode === "register") {
      localStorage.setItem("aprova_consentimento_lgpd", JSON.stringify({
        versaoTermos: VERSAO_TERMOS,
        maiorDe18: true,
        aceiteTermos: true,
        aceiteMarketingEmail,
        dataAceite: new Date().toISOString(),
      }));
    }
    setAuthError('');
    try {
      if (authMode === 'register') {
        const cred = await createUserWithEmailAndPassword(auth, authEmail, authPassword);
        if (authName) await updateProfile(cred.user, { displayName: authName });
      } else {
        await signInWithEmailAndPassword(auth, authEmail, authPassword);
      }
      setShowAuthModal(false);
    } catch {
      setAuthError('Verifique seu e-mail e senha (mínimo 6 caracteres).');
    }
  };

  const totalRespondidas = Object.keys(historicoRespostas).length;
  const totalAcertos = Object.values(historicoRespostas).filter((r) => r.acertou).length;

  return (
    <div className="min-h-screen bg-[#0A111F] text-slate-100 font-sans">
      <header className="sticky top-0 z-40 bg-[#0A111F]/95 backdrop-blur border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <button onClick={() => setActiveTab('inicio')} className="flex items-center gap-3 text-left">
            <div className="w-10 h-10 rounded-lg border border-[#E5C158]/50 bg-[#111C33] flex items-center justify-center text-[#E5C158]">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <div className="font-serif font-bold tracking-wider text-base text-white">APROVA DIREITO</div>
              <div className="text-[10px] tracking-widest text-[#E5C158] uppercase">OAB & Concursos Jurídicos</div>
            </div>
          </button>

          <nav className="flex items-center gap-1 text-xs font-medium">
            {[
              { id: 'inicio', label: 'Início' },
              { id: 'oab', label: 'OAB' },
              { id: 'questoes', label: `Questões (${questoes.length})` },
              { id: 'simulados', label: 'Simulados' },
              { id: 'pecas', label: 'Peças' },
              { id: 'apostilas', label: 'Apostilas' },
              { id: 'desempenho', label: 'Desempenho' },
              { id: 'plano', label: 'Plano de Estudos' },
              { id: 'suporte', label: 'Suporte' },
              ...(isAdmin ? [{ id: 'cupons', label: 'Cupons' }] : []),
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`px-3 py-2 rounded-md transition ${
                  activeTab === item.id ? 'text-[#E5C158] bg-[#13203B] font-semibold' : 'text-slate-300 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setPixData(null);
                setCheckoutError('');
                setShowPremiumModal(true);
              }}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#E5C158] hover:bg-[#d4b047] text-[#0A111F] font-bold text-xs"
            >
              <Crown className="w-3.5 h-3.5" />
              {isPremium ? 'Premium Ativo' : 'Assinar Premium'}
            </button>

            {!authLoading && (
              user ? (
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#111C33] border border-slate-800 text-xs">
                  <User className="w-3.5 h-3.5 text-[#E5C158]" />
                  <button
                      type="button"
                      onClick={() => setActiveTab('perfil')}
                      title="Abrir Meu Perfil & Conta de Estudos"
                      className="max-w-[110px] truncate hover:text-[#E5C158] transition font-medium"
                    >
                      {user.displayName || user.email}
                    </button>
                  <button onClick={() => signOut(auth)} title="Sair" className="text-slate-400 hover:text-rose-400 ml-1">
                    <LogOut className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowAuthModal(true)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#111C33] hover:bg-slate-800 border border-slate-700 text-xs text-white"
                >
                  <LogIn className="w-3.5 h-3.5 text-[#E5C158]" /> Entrar
                </button>
              )
            )}
          <BotaoInstalarApp />
          </div>
        </div>
      </header>

      {/* Barra Global de Direcionamento por Concurso */}
      <div className="bg-[#0E182D] border-b border-[#D6AD53]/25 px-4 py-2.5">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs">
            <span className="px-2 py-0.5 rounded bg-[#D6AD53]/20 text-[#D6AD53] font-bold">
              FOCO DO ESTUDO
            </span>
            <span className="text-slate-200 font-semibold">
              {trilhaAtual.nome}
            </span>
            <span className="hidden sm:inline text-slate-400">
              • Bancas: {trilhaAtual.bancas.join(", ")}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <select
              aria-label="Selecionar concurso foco"
              value={trilhaCarreiraId}
              onChange={(e) => {
                const novoId = e.target.value;
                if (!isPremium && novoId !== "oab") {
                  setCheckoutError("");
                  setShowPremiumModal(true);
                  return;
                }
                setTrilhaCarreiraId(novoId);
                localStorage.setItem("aprova_trilha_id", novoId);
              }}
              className="rounded-lg bg-[#0A111F] border border-[#D6AD53]/40 px-2.5 py-1 text-xs text-white font-medium focus:outline-none focus:border-[#D6AD53]"
            >
              {TRILHAS_CARREIRA.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.nome} {!isPremium && t.id !== "oab" ? "(PRO)" : ""}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setActiveTab("carreiras")}
              className="px-2.5 py-1 rounded-lg bg-[#17294D] hover:bg-[#1F3766] text-[#D6AD53] text-xs font-semibold transition"
            >
              Ver Edital & Peças
            </button>
            {trilhaCarreiraId !== "oab" && (
              <button
                type="button"
                onClick={() => setSomenteDisciplinasTrilha((v) => !v)}
                className="px-2.5 py-1 rounded-lg bg-[#0A111F] border border-white/15 text-[11px] text-slate-300 hover:text-white transition"
              >
                {somenteDisciplinasTrilha ? "Filtro: Matérias do Edital" : "Filtro: Todas as 21"}
              </button>
            )}
          </div>
        </div>
      </div>


      <main className="max-w-7xl mx-auto px-4 py-8">
        {activeTab === 'inicio' && (
          <section className="rounded-2xl border border-slate-800 bg-gradient-to-br from-[#0E182D] via-[#0A111F] to-[#132240] p-8 sm:p-14 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#16233D] border border-[#E5C158]/30 text-[#E5C158] text-[11px] font-semibold uppercase">
              <Scale className="w-3.5 h-3.5" /> 21 Disciplinas Oficiais • Banco Auditado
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#E5C158] leading-tight max-w-3xl">
              SUA APROVAÇÃO COMEÇA COM A PREPARAÇÃO DE HOJE
            </h1>

            <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
              Preparação direcionada para {trilhaAtual.nome} ({trilhaAtual.bancas.join(", ")}). Resolva questões filtradas para o seu edital, treine peças práticas com correção por IA e acompanhe seu desempenho.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => setActiveTab('questoes')}
                className="px-6 py-3 rounded-lg bg-[#E5C158] hover:bg-[#d4b047] text-[#0A111F] font-bold text-sm flex items-center gap-2"
              >
                Abrir Banco de Questões ({questoes.length}) <ChevronRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => setActiveTab('simulados')}
                className="px-5 py-3 rounded-lg bg-[#111C33] hover:bg-[#192847] border border-slate-700 text-white font-semibold text-sm flex items-center gap-2"
              >
                <Clock className="w-4 h-4 text-[#E5C158]" /> Iniciar Simulado
              </button>
            </div>
          </section>
        )}

        {activeTab === 'questoes' && (
          <div className="space-y-6">
            <div className="bg-[#111C33] rounded-2xl border border-slate-800 p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-serif text-lg font-bold text-white">BANCO DE QUESTÕES COMENTADAS</h2>
                  <p className="text-xs text-slate-400">
                    {isPremium
                      ? 'Plano Premium Ativo: acesso ilimitado a todas as disciplinas.'
                      : `Plano Gratuito: ${respondidasHoje}/${LIMITE_DIARIO_GRATUITO} questões respondidas hoje.`}
                  </p>
                </div>

                <div className="flex items-center gap-3 text-xs">
                  <button
                    onClick={() => recarregarQuestoesFirestore(true)}
                    className="px-3 py-1.5 rounded-lg bg-[#0A111F] border border-slate-700 text-[#E5C158] hover:border-[#E5C158]"
                  >
                    Atualizar Contagem ({questoes.length})
                  </button>
                  <span className="px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    Acertos: {totalAcertos}/{totalRespondidas}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-[11px] font-bold text-[#E5C158] uppercase flex items-center gap-1.5">
                  <Filter className="w-3.5 h-3.5" /> Disciplina:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    onClick={() => {
                      setDisciplinaFiltro('Todas');
                      setTemaFiltro('Todos');
                      setCurrentIdx(0);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                      disciplinaFiltro === 'Todas'
                        ? 'bg-[#E5C158] text-[#0A111F] font-bold'
                        : 'bg-[#0A111F] text-slate-300 border border-slate-800 hover:border-slate-600'
                    }`}
                  >
                    Todas ({questoes.length})
                  </button>
                  {DISCIPLINAS_OFICIAIS.map((disc) => (
                    <button
                      key={disc}
                      onClick={() => {
                        setDisciplinaFiltro(disc);
                        setTemaFiltro('Todos');
                        setCurrentIdx(0);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                        disciplinaFiltro === disc
                          ? 'bg-[#E5C158] text-[#0A111F] font-bold'
                          : 'bg-[#0A111F] text-slate-300 border border-slate-800 hover:border-slate-600'
                      }`}
                    >
                      {disc} ({contagemPorDisciplina[disc] || 0})
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-slate-800">
                <div className="flex items-center gap-2">
                  <Tag className="w-4 h-4 text-[#E5C158] shrink-0" />
                  <span className="text-xs text-slate-400 shrink-0">Tema/Assunto:</span>
                  <select
                    value={temaFiltro}
                    onChange={(e) => {
                      setTemaFiltro(e.target.value);
                      setCurrentIdx(0);
                    }}
                    className="w-full bg-[#0A111F] border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white"
                  >
                    <option value="Todos">Todos os Temas ({temasDisponiveis.length} disponíveis)</option>
                    {temasDisponiveis.map(([t, qtd]) => (
                      <option key={t} value={t}>
                        {t} ({qtd})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <BarChart2 className="w-4 h-4 text-[#E5C158]" />
                    <div className="flex flex-wrap items-center gap-1.5 mr-3">
                    <span className="text-xs text-slate-400">Status:</span>
                    {[
                      { id: 'todas', label: 'Todas' },
                      { id: 'nao_resolvidas', label: 'Não Resolvidas' },
                      { id: 'erradas', label: `Caderno de Erros (${estatisticasAluno.totalErros})` },
                      { id: 'acertadas', label: 'Acertadas' },
                    ].map((st) => (
                      <button
                        key={st.id}
                        onClick={() => {
                          setStatusFiltro(st.id as any);
                          setCurrentIdx(0);
                        }}
                        className={`px-2.5 py-1 rounded-md text-xs font-medium transition ${
                          statusFiltro === st.id
                            ? st.id === 'erradas'
                              ? 'bg-red-500/20 text-red-300 border border-red-500/40'
                              : 'bg-[#E5C158] text-[#0A111F] font-semibold'
                            : 'bg-[#0A111F] text-slate-400 border border-slate-800 hover:text-white'
                        }`}
                      >
                        {st.label}
                      </button>
                    ))}
                  </div>
                  <span className="text-xs text-slate-400">Dificuldade:</span>
                    {['Todas', 'Fácil', 'Médio', 'Difícil'].map((dif) => (
                      <button
                        key={dif}
                        onClick={() => {
                          setDificuldadeFiltro(dif);
                          setCurrentIdx(0);
                        }}
                        className={`px-2.5 py-1 rounded-md text-xs ${
                          dificuldadeFiltro === dif
                            ? dif === 'Fácil'
                              ? 'bg-emerald-500 text-[#0A111F] font-bold'
                              : dif === 'Médio'
                              ? 'bg-[#E5C158] text-[#0A111F] font-bold'
                              : dif === 'Difícil'
                              ? 'bg-rose-500 text-white font-bold'
                              : 'bg-[#E5C158] text-[#0A111F] font-bold'
                            : 'bg-[#0A111F] text-slate-300 border border-slate-800 hover:border-slate-600'
                        }`}
                      >
                        {dif}
                      </button>
                    ))}
                  </div>
                  <span className="text-xs text-slate-400">
                    Lote: <strong>{questoesFiltradas.length > 0 ? currentIdx + 1 : 0}/{questoesFiltradas.length}</strong>
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                {carregandoQuestoes ? (
                  <div className="bg-[#111C33] rounded-2xl border border-slate-800 p-12 text-center space-y-3">
                    <Loader2 className="w-8 h-8 animate-spin text-[#E5C158] mx-auto" />
                    <p className="text-sm text-slate-300">Carregando questões auditadas do Firestore...</p>
                  </div>
                ) : questoesFiltradas.length === 0 ? (
                  <div className="bg-[#111C33] rounded-2xl border border-slate-800 p-10 text-center space-y-3">
                    <p className="text-sm text-slate-300">
                      Nenhuma questão encontrada para os filtros selecionados.
                    </p>
                  </div>
                ) : (
                  <div className="bg-[#111C33] rounded-2xl border border-slate-800 p-6 space-y-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2.5 py-1 rounded bg-[#E5C158]/15 text-[#E5C158] text-xs font-semibold">
                          {questaoAtual.disciplina}
                        </span>
                        <span className="text-xs text-slate-300">{questaoAtual.tema || questaoAtual.assunto}</span>
                        <span className="px-2 py-0.5 rounded bg-slate-800 text-[11px] text-slate-300">
                          {questaoAtual.dificuldade || 'Médio'}
                        </span>
                      </div>
                      <span className="text-xs font-mono text-slate-400">
                        {questaoAtual.banca} ({questaoAtual.ano})
                      </span>
                    </div>

                    <p className="text-slate-100 text-sm sm:text-base leading-relaxed">{questaoAtual.enunciado}</p>

                    <div className="space-y-3">
                      {questaoAtual.alternativas.map((alt, idx) => {
                        const letra = ['A', 'B', 'C', 'D'][idx];
                        const isSelected = selectedOption === idx;
                        const isCorrect = idx === questaoAtual.correta;

                        let btnStyle = 'border-slate-700/80 bg-[#0A111F]/70 hover:border-[#E5C158]/60 text-slate-200';
                        if (isAnswered) {
                          if (isCorrect) btnStyle = 'border-emerald-500 bg-emerald-500/15 text-emerald-200';
                          else if (isSelected) btnStyle = 'border-rose-500 bg-rose-500/15 text-rose-200';
                          else btnStyle = 'border-slate-800 bg-[#0A111F]/40 text-slate-500';
                        } else if (isSelected) {
                          btnStyle = 'border-[#E5C158] bg-[#E5C158]/15 text-white ring-1 ring-[#E5C158]';
                        }

                        return (
                          <button
                            key={idx}
                            type="button"
                            disabled={isAnswered}
                            onClick={() => setSelectedOption(idx)}
                            className={`w-full text-left p-4 rounded-xl border transition flex items-start gap-3.5 ${btnStyle}`}
                          >
                            <span className="w-7 h-7 rounded-lg bg-[#16233D] flex items-center justify-center text-xs font-bold shrink-0">
                              {letra}
                            </span>
                            <span className="text-sm leading-relaxed pt-0.5">{alt}</span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setCurrentIdx((prev) => (prev > 0 ? prev - 1 : questoesFiltradas.length - 1))}
                          className="px-3 py-2 rounded-lg bg-[#0A111F] border border-slate-700 text-xs flex items-center gap-1"
                        >
                          <ChevronLeft className="w-4 h-4" /> Anterior
                        </button>

                        {!isAnswered ? (
                          <button
                            type="button"
                            disabled={selectedOption === null}
                            onClick={handleConfirmarResposta}
                            className="px-5 py-2 rounded-lg bg-[#E5C158] disabled:opacity-40 text-[#0A111F] font-bold text-xs flex items-center gap-1.5"
                          >
                            {atingiuLimiteGratuito && <Lock className="w-3.5 h-3.5" />}
                            Responder Questão
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setCurrentIdx((prev) => (prev < questoesFiltradas.length - 1 ? prev + 1 : 0))}
                            className="px-5 py-2 rounded-lg bg-emerald-500 text-slate-950 font-bold text-xs flex items-center gap-1"
                          >
                            Próxima Questão <ChevronRight className="w-4 h-4" />
                          </button>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => handlePerguntarProfessorIA('Explique o gabarito e cite a base legal.')}
                        className="px-4 py-2 rounded-lg bg-indigo-600/20 border border-indigo-500/40 text-indigo-300 text-xs font-semibold flex items-center gap-2"
                      >
                        <Sparkles className="w-4 h-4 text-[#E5C158]" /> Perguntar ao Professor IA
                      </button>
                    </div>

                    {isAnswered && (
                      <div className="p-4 rounded-xl border border-slate-700 bg-[#0A111F] space-y-2">
                        <div className="flex items-center gap-2 font-bold text-sm">
                          {selectedOption === questaoAtual.correta ? (
                            <span className="text-emerald-400 flex items-center gap-1.5">
                              <CheckCircle2 className="w-4 h-4" /> Resposta Correta!
                            </span>
                          ) : (
                            <span className="text-rose-400 flex items-center gap-1.5">
                              <XCircle className="w-4 h-4" /> Gabarito Oficial: Alternativa {['A', 'B', 'C', 'D'][questaoAtual.correta]}
                            </span>
                          )}
                        </div>
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{questaoAtual.fundamentacao}</p>
                        <div className="pt-2 border-t border-slate-700/70 space-y-2">
                          <button
                            type="button"
                            onClick={consultarTutorNvidia}
                            disabled={carregandoNvidia}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-300 text-xs font-semibold transition cursor-pointer disabled:opacity-50"
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                            {carregandoNvidia ? "Analisando questão com IA NVIDIA..." : "Explicar alternativas com IA NVIDIA"}
                          </button>
                          {explicacaoNvidia && (
                            <div className="p-3 rounded-xl bg-[#0A111F] border border-emerald-500/30 text-xs text-slate-200 whitespace-pre-line leading-relaxed">
                              {explicacaoNvidia}
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="bg-[#111C33] rounded-2xl border border-slate-800 p-5 flex flex-col h-[560px]">
                <div className="flex items-center gap-2.5 pb-4 border-b border-slate-800">
                  <Sparkles className="w-5 h-5 text-[#E5C158]" />
                  <div>
                    <h3 className="font-bold text-sm text-white">Professor IA Jurídico</h3>
                    <p className="text-[11px] text-slate-400">Tutor OAB & Vade Mecum</p>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto py-4 space-y-3 text-xs">
                  {iaMessages.length === 0 ? (
                    <p className="text-slate-400 text-center pt-12">
                      Selecione uma questão e clique em <strong>"Perguntar ao Professor IA"</strong> ou envie sua dúvida abaixo.
                    </p>
                  ) : (
                    iaMessages.map((msg, i) => (
                      <div
                        key={i}
                        className={`p-3 rounded-xl whitespace-pre-line ${
                          msg.role === 'user' ? 'bg-[#E5C158] text-[#0A111F] ml-6' : 'bg-[#0A111F] border border-slate-800 mr-4'
                        }`}
                      >
                        {msg.text}
                      </div>
                    ))
                  )}
                  {iaLoading && <div className="text-slate-400 italic">Analisando legislação...</div>}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handlePerguntarProfessorIA();
                  }}
                  className="pt-3 border-t border-slate-800 flex gap-2"
                >
                  <input
                    type="text"
                    value={iaInput}
                    onChange={(e) => setIaInput(e.target.value)}
                    placeholder="Tire sua dúvida..."
                    className="flex-1 bg-[#0A111F] border border-slate-700 rounded-lg px-3 py-2 text-xs text-white"
                  />
                  <button type="submit" className="p-2 rounded-lg bg-[#E5C158] text-[#0A111F]">
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'simulados' && (
          <div className="max-w-6xl mx-auto space-y-6">
            {!simuladoAtivo ? (
              <CatalogoSimulados
                isPremium={isPremium}
                onAbrirCheckout={() => setShowPremiumModal(true)}
                onIniciarSimulado={(sim) => {
                  const pool =
                    sim.disciplinasAlvo.length > 0
                      ? questoes.filter((q) =>
                          sim.disciplinasAlvo.some((alvo) =>
                            q.disciplina.toLowerCase().includes(alvo.toLowerCase())
                          )
                        )
                      : questoes;
                  const base = pool.length >= sim.questoesCount ? pool : questoes;
                  const embaralhadas = [...base]
                    .sort(() => Math.random() - 0.5)
                    .slice(0, sim.questoesCount);
                  setSimuladoAtualInfo(sim);
                  setQuestoesDoSimulado(embaralhadas);
                  setSimuladoRespostas({});
                  setSimuladoFinalizado(false);
                  setTempoRestante(sim.duracaoMinutos * 60);
                  setSimuladoAtivo(true);
                }}
              />
            ) : (
              <div className="space-y-6">
                <div className="sticky top-20 z-30 bg-[#111C33] border border-slate-700 rounded-xl p-4 flex items-center justify-between">
                  <div className="flex flex-col">
                    {simuladoAtualInfo && (
                      <span className="text-xs font-semibold text-white">{simuladoAtualInfo.titulo}</span>
                    )}
                    <span className="text-sm font-bold text-[#E5C158]">
                    Tempo: {Math.floor(tempoRestante / 60).toString().padStart(2, '0')}:{(tempoRestante % 60).toString().padStart(2, '0')}
                  </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setSimuladoAtivo(false);
                        setSimuladoFinalizado(false);
                      }}
                      className="px-3 py-2 rounded-lg bg-[#0A111F] border border-slate-700 text-slate-300 hover:text-white text-xs font-semibold"
                    >
                      Voltar aos 40 Simulados
                    </button>
                  {!simuladoFinalizado ? (
                    <button onClick={finalizarSimulado} className="px-4 py-2 rounded-lg bg-emerald-500 text-slate-950 font-bold text-xs">
                      Entregar Prova
                    </button>
                  ) : (
                    <button onClick={() => setActiveTab('desempenho')} className="px-4 py-2 rounded-lg bg-[#E5C158] text-[#0A111F] font-bold text-xs">
                      Ver Ranking Atualizado
                    </button>
                  )}
                  </div>
                </div>

                {(questoesDoSimulado.length > 0 ? questoesDoSimulado : questoes.slice(0, 20)).map((q: any, index: number) => (
                  <div key={q.id} className="bg-[#111C33] border border-slate-800 rounded-xl p-6 space-y-3">
                    <div className="text-xs text-[#E5C158] font-bold">Questão {index + 1} • {q.disciplina}</div>
                    <p className="text-sm">{q.enunciado}</p>
                    {q.alternativas.map((alt: string, idx: number) => (
                      <button
                        key={idx}
                        disabled={simuladoFinalizado}
                        onClick={() => setSimuladoRespostas((prev) => ({ ...prev, [q.id]: idx }))}
                        className={`w-full text-left p-3 rounded-lg border text-xs ${
                          simuladoRespostas[q.id] === idx ? 'border-[#E5C158] bg-[#E5C158]/20' : 'border-slate-800 bg-[#0A111F]'
                        }`}
                      >
                        {['A', 'B', 'C', 'D'][idx]}) {alt}
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "carreiras" && (
          <PainelTrilhasCarreira
            trilhaAtivaId={trilhaCarreiraId}
            onSelecionarTrilha={(t: TrilhaCarreira) => {
              setTrilhaCarreiraId(t.id);
              localStorage.setItem("aprova_trilha_id", t.id);
            }}
            onPraticarDisciplina={(disc: string) => {
              setDisciplinaFiltro(disc);
              setActiveTab("questoes");
            }}
            onIniciarSimuladoTrilha={(t: TrilhaCarreira) => {
              setTrilhaCarreiraId(t.id);
              localStorage.setItem("aprova_trilha_id", t.id);
              setActiveTab("simulados");
            }}
          />
        )}
        {activeTab === 'oab' && (
          <CentralOAB
            onIrParaQuestoes={(disc) => {
              if (disc) {
                const found = questoes.find((q: any) => q.disciplina.toLowerCase().includes(disc.toLowerCase()));
                if (found) setDisciplinaFiltro(found.disciplina);
              }
              setStatusFiltro('todas');
              setCurrentIdx(0);
              setActiveTab('questoes');
            }}
            onIrParaSimulados={() => setActiveTab('simulados')}
            onIrParaPecas={() => setActiveTab('pecas')}
          />
        )}

        {activeTab === 'pecas' && (
          <LaboratorioPecas
            isPremium={isPremium}
            onAbrirCheckout={() => setShowPremiumModal(true)}
          />
        )}

        {activeTab === 'apostilas' && (
          <BibliotecaApostilas
            isPremium={isPremium}
            onAbrirCheckout={() => setShowPremiumModal(true)}
          />
        )}

        {activeTab === 'apostilas' && (
          <BibliotecaApostilas
            isPremium={isPremium}
            onAbrirCheckout={() => setShowPremiumModal(true)}
          />
        )}

        {activeTab === 'desempenho' && (
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="bg-[#111C33] rounded-2xl border border-slate-800 p-6">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>
                  <h2 className="font-serif text-xl font-bold text-white">Meu Desempenho Individual</h2>
                  <p className="text-xs text-slate-400 mt-0.5">Estatísticas consolidadas do seu histórico de resolução</p>
                </div>
                {estatisticasAluno.totalErros > 0 && (
                  <button
                    onClick={() => {
                      setStatusFiltro('erradas');
                      setActiveTab('questoes');
                      setCurrentIdx(0);
                    }}
                    className="px-3.5 py-2 rounded-lg bg-red-500/15 border border-red-500/30 text-red-300 text-xs font-semibold hover:bg-red-500/25 transition"
                  >
                    Revisar Caderno de Erros ({estatisticasAluno.totalErros})
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                <div className="bg-[#0A111F] border border-slate-800 rounded-xl p-3.5">
                  <p className="text-[11px] text-slate-400 uppercase tracking-wider">Resolvidas</p>
                  <p className="text-xl font-bold text-white mt-1">{estatisticasAluno.totalRespondidas}</p>
                </div>
                <div className="bg-[#0A111F] border border-slate-800 rounded-xl p-3.5">
                  <p className="text-[11px] text-slate-400 uppercase tracking-wider">Acertos</p>
                  <p className="text-xl font-bold text-emerald-400 mt-1">{estatisticasAluno.totalAcertos}</p>
                </div>
                <div className="bg-[#0A111F] border border-slate-800 rounded-xl p-3.5">
                  <p className="text-[11px] text-slate-400 uppercase tracking-wider">Erros (Revisar)</p>
                  <p className="text-xl font-bold text-red-400 mt-1">{estatisticasAluno.totalErros}</p>
                </div>
                <div className="bg-[#0A111F] border border-slate-800 rounded-xl p-3.5">
                  <p className="text-[11px] text-slate-400 uppercase tracking-wider">Aproveitamento</p>
                  <p className="text-xl font-bold text-[#E5C158] mt-1">{estatisticasAluno.taxaGeral}%</p>
                </div>
              </div>

              {estatisticasAluno.disciplinasOrdenadas.length === 0 ? (
                <p className="text-xs text-slate-400">Resolva questões na aba Questões para visualizar seu aproveitamento por disciplina.</p>
              ) : (
                <div className="space-y-3">
                  <p className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Aproveitamento por Disciplina</p>
                  {estatisticasAluno.disciplinasOrdenadas.map((d) => (
                    <div key={d.nome} className="bg-[#0A111F] border border-slate-800/80 rounded-xl p-3">
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <span className="font-medium text-slate-200">{d.nome}</span>
                        <span className="text-slate-400">
                          {d.acertos}/{d.respondidas} acertos (<strong className="text-[#E5C158]">{d.taxa}%</strong>)
                        </span>
                      </div>
                      <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${d.taxa >= 70 ? 'bg-emerald-500' : d.taxa >= 50 ? 'bg-[#E5C158]' : 'bg-red-500'}`}
                          style={{ width: `${d.taxa}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
        {activeTab === 'desempenho' && (
          <div className="max-w-6xl mx-auto space-y-8">
            <RelatorioDesempenho
              nomeAluno={user?.displayName || user?.email?.split('@')[0] || 'Estudante OAB'}
              isPremium={isPremium}
              estatisticasAluno={estatisticasAluno}
              onIrParaQuestoes={(filtro) => {
                if (filtro?.disciplina) {
                  const found = questoes.find((q: any) =>
                    q.disciplina.toLowerCase().includes(filtro.disciplina!.toLowerCase())
                  );
                  if (found) setDisciplinaFiltro(found.disciplina);
                }
                setStatusFiltro(filtro?.apenasErros ? 'erradas' : 'todas');
                setCurrentIdx(0);
                setActiveTab('questoes');
              }}
              onIrParaSimulados={() => setActiveTab('simulados')}
              onAbrirCheckout={() => setShowPremiumModal(true)}
            />

            <div className="bg-[#111C33] rounded-2xl border border-slate-800 p-6">
            <div className="flex items-center gap-3 mb-6">
              <Trophy className="w-6 h-6 text-[#E5C158]" />
              <h2 className="font-serif text-xl font-bold">Ranking Nacional (Tempo Real)</h2>
            </div>
            {ranking.length === 0 ? (
              <p className="text-sm text-slate-400">Conclua um simulado estando logado para inaugurar o ranking!</p>
            ) : (
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-800 text-xs text-slate-400">
                    <th className="py-3 px-4">Posição</th>
                    <th className="py-3 px-4">Candidato</th>
                    <th className="py-3 px-4">Acertos</th>
                    <th className="py-3 px-4 text-right">Pontuação</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {ranking.map((r, i) => (
                    <tr key={r.uid}>
                      <td className="py-3 px-4 font-bold text-[#E5C158]">#{i + 1}</td>
                      <td className="py-3 px-4">{r.nome}</td>
                      <td className="py-3 px-4 text-emerald-400">{r.acertos}</td>
                      <td className="py-3 px-4 text-right font-mono font-bold">{r.pontos} pts</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
          </div>
        )}
              {activeTab === 'cupons' && isAdmin && (
          <div className="max-w-4xl mx-auto bg-[#111C33] rounded-2xl border border-slate-800 p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Tag className="w-6 h-6 text-[#E5C158]" />
                <div>
                  <h2 className="font-serif text-xl font-bold">Gerenciador de Cupons (Admin)</h2>
                  <p className="text-xs text-slate-400">Crie, ative ou pause códigos promocionais aplicados no checkout Pix.</p>
                </div>
              </div>
            </div>

            <form onSubmit={handleSalvarCupom} className="grid grid-cols-1 md:grid-cols-4 gap-3 bg-[#0A111F] p-4 rounded-xl border border-slate-800">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Código do Cupom</label>
                <input
                  type="text"
                  value={novoCupomCodigo}
                  onChange={(e) => setNovoCupomCodigo(e.target.value.toUpperCase())}
                  placeholder="EX: OAB25"
                  required
                  className="w-full bg-[#111C33] border border-slate-700 rounded-lg px-3 py-2 text-sm uppercase font-mono"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Tipo de Desconto</label>
                <select
                  value={novoCupomTipo}
                  onChange={(e) => setNovoCupomTipo(e.target.value as any)}
                  className="w-full bg-[#111C33] border border-slate-700 rounded-lg px-3 py-2 text-sm"
                >
                  <option value="percentual">Porcentagem (%)</option>
                  <option value="fixo">Valor Fixo (R$)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">
                  {novoCupomTipo === 'percentual' ? 'Desconto (%)' : 'Desconto (R$)'}
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="1"
                  value={novoCupomValor}
                  onChange={(e) => setNovoCupomValor(e.target.value)}
                  placeholder={novoCupomTipo === 'percentual' ? '20' : '10.00'}
                  required
                  className="w-full bg-[#111C33] border border-slate-700 rounded-lg px-3 py-2 text-sm"
                />
              </div>
              <div className="flex items-end">
                <button
                  type="submit"
                  disabled={salvandoCupom}
                  className="w-full py-2 px-4 rounded-lg bg-[#E5C158] text-[#0A111F] font-bold text-sm hover:opacity-90 transition"
                >
                  {salvandoCupom ? 'Salvando...' : '+ Criar Cupom'}
                </button>
              </div>
            </form>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-800 text-xs text-slate-400">
                    <th className="py-3 px-4">Código</th>
                    <th className="py-3 px-4">Desconto</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {listaCupons.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="py-6 text-center text-xs text-slate-400">
                        Nenhum cupom personalizado cadastrado no Firestore ainda. (Os cupons padrão OAB10, APROVA20 e LANCAMENTO continuam ativos na API).
                      </td>
                    </tr>
                  ) : (
                    listaCupons.map((c) => (
                      <tr key={c.id}>
                        <td className="py-3 px-4 font-mono font-bold text-[#E5C158]">{c.id}</td>
                        <td className="py-3 px-4">
                          {c.tipo === 'percentual'
                            ? c.valor + '% OFF'
                            : 'R$ ' + c.valor.toFixed(2).replace(".", ",") + ' OFF'}
                        </td>
                        <td className="py-3 px-4">
                          <span className={'px-2 py-0.5 rounded-full text-xs font-medium ' + (c.ativo ? 'bg-emerald-500/10 text-emerald-400' : 'bg-slate-700/50 text-slate-400')}>
                            {c.ativo ? 'Ativo' : 'Pausado'}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right space-x-2">
                          <button
                            type="button"
                            onClick={() => handleAlternarCupom(c.id, c.ativo)}
                            className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-xs"
                          >
                            {c.ativo ? 'Pausar' : 'Ativar'}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleExcluirCupom(c.id)}
                            className="px-2.5 py-1 rounded bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 text-xs"
                          >
                            Excluir
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
        {activeTab === 'plano' && (
          <PlanoEstudosCalendario
            nomeAluno={user?.displayName || user?.email?.split('@')[0] || 'Estudante OAB'}
            estatisticasAluno={estatisticasAluno}
            onIrParaQuestoes={(disc) => {
              if (disc) {
                const found = questoes.find((q: any) =>
                  q.disciplina.toLowerCase().includes(disc.toLowerCase())
                );
                if (found) setDisciplinaFiltro(found.disciplina);
              }
              setStatusFiltro('todas');
              setCurrentIdx(0);
              setActiveTab('questoes');
            }}
            onIrParaDesempenho={() => setActiveTab('desempenho')}
          />
        )}
        {activeTab === 'suporte' && (
          <CentralSuporte
            nomeAluno={user?.displayName || user?.email?.split('@')[0] || 'Estudante OAB'}
            emailAluno={user?.email || ''}
            isPremium={isPremium}
            onVerificarPremium={() => setShowPremiumModal(true)}
            onIrParaPerfil={() => setActiveTab('perfil')}
          />
        )}
        {activeTab === 'perfil' && (
          <MeuPerfilConta
            user={user}
            isPremium={isPremium}
            isAdmin={isAdmin}
            onListarAlunosGratuitos={async () => {
                const snap = await getDocs(collection(db, "users"));
                const lista: Array<{ uid: string; nome: string; email: string; whatsapp?: string; createdAt?: string }> = [];
                snap.forEach((docSnap) => {
                  const d = docSnap.data() || {};
                  if (!d.isPremium && d.email) {
                    lista.push({
                      uid: docSnap.id,
                      nome: d.nome || d.displayName || "",
                      email: d.email,
                      whatsapp: d.whatsapp || d.telefone || "",
                      createdAt: d.createdAt || "",
                    });
                  }
                });
                return lista;
              }}
              onGerenciarPremiumAluno={async (emailAlvo: string, liberar: boolean, planoDias: number) => {
              if (!isAdmin) return { ok: false, msg: "Acesso negado." };
              try {
                const q = query(collection(db, "users"), where("email", "==", emailAlvo));
                const snap = await getDocs(q);
                if (snap.empty) {
                  return {
                    ok: false,
                    msg: `Nenhum usuário encontrado com o e-mail "${emailAlvo}". Peça para o aluno criar a conta no app primeiro.`,
                  };
                }
                const expiraEm = liberar
                  ? new Date(Date.now() + planoDias * 24 * 60 * 60 * 1000).toISOString()
                  : null;
                for (const d of snap.docs) {
                  await updateDoc(d.ref, {
                    isPremium: liberar,
                    planoExpiraEm: expiraEm,
                    liberadoManualmentePor: user?.email || "admin",
                    atualizadoEm: new Date().toISOString(),
                  });
                }
                if (liberar) {
                  const uDoc = snap.docs[0].data() || {};
                  fetch("/api/notificar", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      tipo: "premium_ativado",
                      nome: uDoc.nome || uDoc.displayName || emailAlvo.split("@")[0],
                      email: emailAlvo,
                      telefone: uDoc.whatsapp || uDoc.telefone || "",
                      plano: `Acesso Liberado (${planoDias} dias)`,
                    }),
                  }).catch(() => {});
                }
                return {
                  ok: true,
                  msg: liberar
                    ? `✅ Acesso Premium liberado para ${emailAlvo} por ${planoDias} dias!`
                    : `✅ Acesso Premium revogado para ${emailAlvo}.`,
                };
              } catch (err: any) {
                return { ok: false, msg: `Erro ao atualizar no Firestore: ${err?.message || err}` };
              }
            }}
            onAtualizarNome={async (novoNome, extraPrefs) => {
              if (auth.currentUser) {
                await updateProfile(auth.currentUser, { displayName: novoNome });
                if (extraPrefs && auth.currentUser) {
                  await setDoc(doc(db, "users", auth.currentUser.uid), {
                    nome: novoNome,
                    whatsapp: extraPrefs.whatsapp || "",
                    aceitaWhatsapp: Boolean(extraPrefs.aceitaWhatsapp),
                    aceitaEmail: extraPrefs.aceitaEmail !== false,
                  }, { merge: true });
                }
              }
            }}
            onAbrirCheckout={() => setShowPremiumModal(true)}
            onIrParaPlano={() => setActiveTab('plano')}
            onIrParaSuporte={() => setActiveTab('suporte')}
            onSairConta={() => {
              signOut(auth);
              setActiveTab('inicio');
            }}
          />
        )}






      </main>

      {showAuthModal && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <div className="bg-[#111C33] border border-slate-700 rounded-2xl max-w-sm w-full p-6 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-serif font-bold text-lg text-[#E5C158]">
                {authMode === 'login' ? 'Entrar no Aprova Direito' : 'Criar Conta Gratuita'}
              </h3>
              <button onClick={() => setShowAuthModal(false)} className="text-slate-400">✕</button>
            </div>

            <button
              onClick={handleLoginGoogle}
              className="w-full py-2.5 rounded-lg bg-white text-slate-900 font-bold text-xs"
            >
              Continuar com Google
            </button>

            <form onSubmit={handleAuthEmail} className="space-y-3">
              {authMode === 'register' && (
                <input
                  type="text"
                  required
                  placeholder="Seu nome completo"
                  value={authName}
                  onChange={(e) => setAuthName(e.target.value)}
                  className="w-full bg-[#0A111F] border border-slate-700 rounded-lg px-3 py-2 text-xs"
                />
              )}
              <input
                type="email"
                required
                placeholder="Seu e-mail"
                value={authEmail}
                onChange={(e) => setAuthEmail(e.target.value)}
                className="w-full bg-[#0A111F] border border-slate-700 rounded-lg px-3 py-2 text-xs"
              />
              <input
                type="password"
                required
                placeholder="Sua senha"
                value={authPassword}
                onChange={(e) => setAuthPassword(e.target.value)}
                className="w-full bg-[#0A111F] border border-slate-700 rounded-lg px-3 py-2 text-xs"
              />
              {authMode === "register" && (
                <div className="space-y-2 pt-1 text-[11px] text-slate-300 leading-snug">
                  <label className="flex items-start gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={aceiteTermosLGPD}
                      onChange={(e) => setAceiteTermosLGPD(e.target.checked)}
                      className="mt-0.5 accent-[#E5C158] cursor-pointer"
                    />
                    <span>
                      Declaro ter <strong>18 anos ou mais</strong> e aceito os{" "}
                      <button
                        type="button"
                        onClick={() => setModalLegalAuth("termos")}
                        className="text-[#E5C158] underline cursor-pointer"
                      >
                        Termos de Uso
                      </button>{" "}
                      e a{" "}
                      <button
                        type="button"
                        onClick={() => setModalLegalAuth("privacidade")}
                        className="text-[#E5C158] underline cursor-pointer"
                      >
                        Política de Privacidade (LGPD)
                      </button>
                      .
                    </span>
                  </label>

                  <label className="flex items-start gap-2 cursor-pointer text-slate-400">
                    <input
                      type="checkbox"
                      checked={aceiteMarketingEmail}
                      onChange={(e) => setAceiteMarketingEmail(e.target.checked)}
                      className="mt-0.5 accent-[#E5C158] cursor-pointer"
                    />
                    <span>
                      Aceito receber dicas de estudo e novidades por e-mail (opcional, com descadastro a qualquer momento).
                    </span>
                  </label>
                </div>
              )}
              {authMode === "login" && (
                <p className="text-[10px] text-slate-400 leading-snug">
                  Ao continuar com Google ou entrar, você confirma ter 18+ anos e concorda com nossos{" "}
                  <button
                    type="button"
                    onClick={() => setModalLegalAuth("termos")}
                    className="text-[#E5C158] underline cursor-pointer"
                  >
                    Termos
                  </button>{" "}
                  e{" "}
                  <button
                    type="button"
                    onClick={() => setModalLegalAuth("privacidade")}
                    className="text-[#E5C158] underline cursor-pointer"
                  >
                    Privacidade (LGPD)
                  </button>
                  .
                </p>
              )}
              {authError && <p className="text-xs text-rose-400">{authError}</p>}
              <button type="submit" className="w-full py-2.5 rounded-lg bg-[#E5C158] text-[#0A111F] font-bold text-xs">
                {authMode === 'login' ? 'Entrar' : 'Cadastrar'}
              </button>
            </form>

            <button
              onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
              className="w-full text-center text-xs text-slate-400 hover:text-white"
            >
              {authMode === 'login' ? 'Não tem conta? Cadastre-se' : 'Já tem conta? Fazer login'}
            </button>
          </div>
        </div>
      )}

      {showPremiumModal && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <div className="bg-[#111C33] border border-[#E5C158]/40 rounded-2xl max-w-md w-full p-6 space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-[#E5C158] font-bold">
                <Crown className="w-5 h-5" /> <span>Aprova Direito Premium</span>
              </div>
              <button onClick={() => setShowPremiumModal(false)} className="text-slate-400">✕</button>
            </div>

            {!pixData ? (
              <>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setPlanoSelecionado('mensal')}
                    className={`p-3 rounded-xl border text-left ${planoSelecionado === 'mensal' ? 'border-[#E5C158] bg-[#E5C158]/10' : 'border-slate-800 bg-[#0A111F]'}`}
                  >
                    <div className="text-xs text-slate-400">Mensal</div>
                    <div className="text-lg font-bold">R$ 29,90</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPlanoSelecionado('anual')}
                    className={`p-3 rounded-xl border text-left ${planoSelecionado === 'anual' ? 'border-[#E5C158] bg-[#E5C158]/10' : 'border-slate-800 bg-[#0A111F]'}`}
                  >
                    <div className="text-xs text-[#E5C158] font-semibold">Anual OAB</div>
                    <div className="text-lg font-bold">R$ 299,90</div>
                  </button>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-slate-300">CPF do Titular (Asaas)</label>
                  <input
                    type="text"
                    value={cpfAluno}
                    onChange={(e) => setCpfAluno(e.target.value)}
                    placeholder="000.000.000-00"
                    className="w-full bg-[#0A111F] border border-slate-700 rounded-lg px-3 py-2.5 text-sm"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-slate-300 flex items-center justify-between">
                    <span>Cupom de Desconto (opcional)</span>
                    <span className="text-[11px] text-[#E5C158]">Ex: OAB10, APROVA20</span>
                  </label>
                  <input
                    type="text"
                    value={cupomDesconto}
                    onChange={(e) => setCupomDesconto(e.target.value.toUpperCase())}
                    placeholder="DIGITE SEU CUPOM"
                    className="w-full bg-[#0A111F] border border-slate-700 rounded-lg px-3 py-2.5 text-sm uppercase tracking-wider"
                  />
                </div>

                {checkoutError && <p className="text-xs text-rose-400">{checkoutError}</p>}

                <button
                  type="button"
                  disabled={checkoutLoading}
                  onClick={handleGerarAssinaturaAsaas}
                  className="w-full py-3 rounded-xl bg-[#E5C158] text-[#0A111F] font-bold text-sm flex items-center justify-center gap-2"
                >
                  {checkoutLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Gerar Pix Automático (Asaas)'}
                </button>
              </>
            ) : (
              <div className="text-center space-y-4">
                {resumoDesconto && (
                  <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg px-3 py-2 text-xs text-emerald-300">
                    Cupom <strong>{resumoDesconto.cupom}</strong> aplicado! Valor final: <strong>R$ {Number(resumoDesconto.valor).toFixed(2).replace(".", ",")}</strong>
                  </div>
                )}
                {pixData.encodedImage ? (
                  <img src={`data:image/png;base64,${pixData.encodedImage}`} alt="QR Code Pix" className="w-44 h-44 mx-auto rounded-xl bg-white p-2" />
                ) : (
                  <QrCode className="w-28 h-28 mx-auto text-[#E5C158]" />
                )}
                <p className="text-xs text-slate-300">
                  Pague o Pix acima. Assim que confirmado pelo Asaas, o acesso Premium libera automaticamente!
                </p>
                {pixData.payload && (
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(pixData.payload!);
                      setCopiado(true);
                    }}
                    className="w-full py-2.5 rounded-lg bg-emerald-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-2"
                  >
                    {copiado ? <><Check className="w-4 h-4" /> Código Pix Copiado!</> : <><Copy className="w-4 h-4" /> Copiar Pix Copia e Cola</>}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}
      {modalLegalAuth && (
        <ModalDocumentosLegais
          abaInicial={modalLegalAuth}
          onClose={() => setModalLegalAuth(null)}
        />
      )}
      <RodapeLegalLGPD />
          <BannerInstalarIOS />
    </div>
  );
}

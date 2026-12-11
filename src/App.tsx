import React, { useState, useEffect } from 'react';
import {
  Scale, BookOpen, Clock, Trophy, Sparkles, CheckCircle2,
  XCircle, ChevronRight, ChevronLeft, Play, Send,
  Filter, Crown, User, ShieldCheck, QrCode, Copy, Check,
  LogIn, LogOut, Database, Loader2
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
import {
  collection,
  doc,
  setDoc,
  getDocs,
  onSnapshot,
  query,
  orderBy,
  limit,
  addDoc
} from 'firebase/firestore';
import { auth, googleProvider, db } from './firebase';

interface Question {
  id: string;
  disciplina: string;
  assunto: string;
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

const PACOTE_QUESTOES_SEED: Omit<Question, 'id'>[] = [
  // DIREITO CONSTITUCIONAL (3)
  {
    disciplina: 'Direito Constitucional',
    assunto: 'Direitos e Garantias Fundamentais',
    banca: 'FGV - OAB',
    ano: 2025,
    enunciado: 'Durante operação policial noturna, sem mandado judicial e sem situação de flagrante delito, desastre ou prestação de socorro, agentes ingressaram na residência de Carlos sob a justificativa de denúncia anônima. À luz da Constituição Federal de 1988, a conduta dos agentes é:',
    alternativas: [
      'Lícita, pois a denúncia anônima autoriza o ingresso domiciliar a qualquer hora do dia ou da noite.',
      'Ilícita, pois a casa é asilo inviolável do indivíduo, só podendo haver ingresso sem consentimento à noite em caso de flagrante delito, desastre ou para prestar socorro.',
      'Lícita, desde que haja posterior ratificação pelo delegado de polícia em até 24 horas.',
      'Ilícita apenas se não forem encontrados objetos ilícitos no interior do imóvel.'
    ],
    correta: 1,
    fundamentacao: 'Art. 5º, inciso XI, da CF/88: "A casa é asilo inviolável do indivíduo, ninguém nela podendo penetrar sem consentimento do morador, salvo em caso de flagrante delito ou desastre, ou para prestar socorro, ou, durante o dia, por determinação judicial."'
  },
  {
    disciplina: 'Direito Constitucional',
    assunto: 'Controle de Constitucionalidade',
    banca: 'FGV - OAB',
    ano: 2025,
    enunciado: 'Determinada associação de classe de âmbito nacional pretende ajuizar Ação Direta de Inconstitucionalidade (ADI) perante o STF contra lei estadual que violou preceito constitucional. Para que a ação seja conhecida, a associação deverá demonstrar:',
    alternativas: [
      'Apenas o registro de seu estatuto em cartório há mais de 6 meses.',
      'Pertinência temática entre seus objetivos institucionais e o conteúdo da norma impugnada, além de representação por advogado.',
      'Autorização prévia do Procurador-Geral da República.',
      'Que a lei impugnada já teve seus efeitos suspensos pelo Senado Federal.'
    ],
    correta: 1,
    fundamentacao: 'Art. 103, IX, da CF/88 e jurisprudência pacífica do STF: Entidades de classe de âmbito nacional e confederações sindicais são legitimadas especiais e precisam comprovar pertinência temática.'
  },
  {
    disciplina: 'Direito Constitucional',
    assunto: 'Remédios Constitucionais',
    banca: 'FGV - OAB',
    ano: 2024,
    enunciado: 'Maria teve seu direito líquido e certo de obter certidão para defesa de direitos negado ilegalmente por Secretário Estadual, não sendo caso de habeas corpus ou habeas data. O remédio constitucional cabível é:',
    alternativas: [
      'Ação Popular.',
      'Mandado de Injunção.',
      'Mandado de Segurança.',
      'Arguição de Descumprimento de Preceito Fundamental.'
    ],
    correta: 2,
    fundamentacao: 'Art. 5º, LXIX, da CF/88: Conceder-se-á mandado de segurança para proteger direito líquido e certo, não amparado por habeas corpus ou habeas data, quando o responsável pela ilegalidade ou abuso de poder for autoridade pública.'
  },
  // ÉTICA PROFISSIONAL (3)
  {
    disciplina: 'Ética Profissional',
    assunto: 'Direitos e Prerrogativas do Advogado',
    banca: 'FGV - OAB',
    ano: 2025,
    enunciado: 'Dra. Mariana, advogada regularmente inscrita na OAB, compareceu à delegacia de polícia para assistir seu cliente preso em flagrante. O delegado negou-lhe acesso aos autos do inquérito policial já documentados, alegando sigilo da investigação. Nos termos do Estatuto da Advocacia (Lei nº 8.906/94), assinale a afirmativa correta:',
    alternativas: [
      'O delegado agiu corretamente, pois o inquérito policial é procedimento inquisitivo e sigiloso.',
      'A advogada somente terá acesso aos autos após o oferecimento da denúncia pelo Ministério Público.',
      'É direito do advogado examinar, em qualquer instituição responsável por conduzir investigação, mesmo sem procuração, autos de flagrante e de investigações de qualquer natureza, findos ou em andamento, ainda que conclusos à autoridade.',
      'O acesso aos autos depende de autorização expressa do juiz das garantias.'
    ],
    correta: 2,
    fundamentacao: 'Art. 7º, inciso XIV, da Lei nº 8.906/94 e Súmula Vinculante 14 do STF.'
  },
  {
    disciplina: 'Ética Profissional',
    assunto: 'Incompatibilidades e Impedimentos',
    banca: 'FGV - OAB',
    ano: 2025,
    enunciado: 'Dr. Roberto, advogado, foi nomeado e empossado no cargo efetivo de Analista Judiciário de Tribunal Regional Federal. Diante dessa nova situação funcional, sua inscrição na OAB deverá ser:',
    alternativas: [
      'Mantida normalmente, podendo advogar contra qualquer ente público.',
      'Cancelada, por gerar incompatibilidade definitiva com o exercício da advocacia.',
      'Apenas averbada como impedimento para litigar contra a União.',
      'Licenciada automaticamente pelo prazo de 5 anos.'
    ],
    correta: 1,
    fundamentacao: 'Art. 28, inciso IV, c/c art. 11, inciso IV, da Lei nº 8.906/94: Ocupantes de cargos ou funções vinculados direta ou indiretamente a qualquer órgão do Poder Judiciário exercem atividade incompatível com a advocacia, gerando cancelamento da inscrição.'
  },
  {
    disciplina: 'Ética Profissional',
    assunto: 'Publicidade Profissional',
    banca: 'FGV - OAB',
    ano: 2024,
    enunciado: 'De acordo com o Código de Ética e Disciplina da OAB e o Provimento 205/2021 do CFOAB, a publicidade profissional do advogado deve ter caráter:',
    alternativas: [
      'Mercantilista, permitindo oferta de descontos e consultas gratuitas em outdoors.',
      'Meramente informativo, primando pela discrição e sobriedade, vedada a captação de clientela.',
      'Comparativo, podendo divulgar lista de clientes e valores de causas ganhas.',
      'Livre em rádio e televisão aberta, desde que mencione o número da OAB.'
    ],
    correta: 1,
    fundamentacao: 'Art. 39 do Código de Ética e Disciplina da OAB: A publicidade profissional do advogado tem caráter meramente informativo e deve primar pela discrição e sobriedade.'
  },
  // DIREITO PENAL (3)
  {
    disciplina: 'Direito Penal',
    assunto: 'Teoria Geral do Crime',
    banca: 'FGV - OAB',
    ano: 2024,
    enunciado: 'João, com intenção de matar Pedro, efetua três disparos de arma de fogo. Após atingir Pedro no braço e perceber que poderia prosseguir com os disparos (ainda tinha 10 munições), João se arrepende, cessa voluntariamente os tiros e leva Pedro imediatamente ao hospital, salvando-lhe a vida. Pedro sofreu apenas lesões corporais leves. João responderá por:',
    alternativas: [
      'Tentativa de homicídio qualificado, com redução de pena de um a dois terços.',
      'Lesão corporal leve, em razão da desistência voluntária.',
      'Tentativa de homicídio simples, pois o resultado morte não ocorreu por circunstâncias alheias.',
      'Fato atípico, diante do arrependimento posterior.'
    ],
    correta: 1,
    fundamentacao: 'Art. 15 do Código Penal (Desistência Voluntária): "O agente que, voluntariamente, desiste de prosseguir na execução ou impede que o resultado se produza, só responde pelos atos já praticados."'
  },
  {
    disciplina: 'Direito Penal',
    assunto: 'Excludentes de Ilicitude',
    banca: 'FGV - OAB',
    ano: 2025,
    enunciado: 'Para que se configure a legítima defesa prevista no art. 25 do Código Penal, exige-se que o agente:',
    alternativas: [
      'Aja diante de perigo atual gerado por fenômeno da natureza.',
      'Use moderadamente dos meios necessários para repelir injusta agressão, atual ou iminente, a direito seu ou de outrem.',
      'Comprove que não tinha possibilidade de fugir do local da agressão.',
      'Atue exclusivamente em defesa de sua própria integridade física, não abrangendo terceiros.'
    ],
    correta: 1,
    fundamentacao: 'Art. 25 do Código Penal: Entende-se em legítima defesa quem, usando moderadamente dos meios necessários, repele injusta agressão, atual ou iminente, a direito seu ou de outrem.'
  },
  {
    disciplina: 'Direito Penal',
    assunto: 'Crimes contra o Patrimônio',
    banca: 'FGV - OAB',
    ano: 2025,
    enunciado: 'Carlos subtraiu um relógio de pulso pertencente a seu pai, de 68 anos de idade, sem emprego de violência ou grave ameaça. Sobre a punibilidade de Carlos, o Código Penal estabelece que:',
    alternativas: [
      'Ele é isento de pena pela escusa absolutória prevista no art. 181 do CP.',
      'Não se aplica a isenção de pena porque a vítima possui idade igual ou superior a 60 anos.',
      'A ação penal passa a ser privada.',
      'O fato é considerado furto privilegiado com perdão judicial obrigatório.'
    ],
    correta: 1,
    fundamentacao: 'Art. 183, inciso III, do Código Penal: Não se aplica a isenção de pena dos arts. 181 e 182 se o crime é praticado contra pessoa com idade igual ou superior a 60 (sessenta) anos.'
  },
  // DIREITO CIVIL (3)
  {
    disciplina: 'Direito Civil',
    assunto: 'Negócio Jurídico e Decadência',
    banca: 'FGV - OAB',
    ano: 2025,
    enunciado: 'Sobre os defeitos do negócio jurídico previstos no Código Civil de 2002, assinale a opção que indica corretamente o prazo decadencial para pleitear a anulação do negócio celebrado com erro, dolo ou coação:',
    alternativas: [
      '2 anos, contados da data da celebração do negócio jurídico em todos os casos.',
      '4 anos, contados do dia em que cessar a coação, ou do dia em que se realizou o negócio jurídico, no caso de erro ou dolo.',
      '5 anos, tratando-se de prazo prescricional sujeito a interrupção.',
      '3 anos, contados da ciência do vício pelo prejudicado.'
    ],
    correta: 1,
    fundamentacao: 'Art. 178 do Código Civil: É de quatro anos o prazo de decadência para pleitear-se a anulação do negócio jurídico nos casos de coação, erro, dolo, fraude contra credores, estado de perigo ou lesão.'
  },
  {
    disciplina: 'Direito Civil',
    assunto: 'Responsabilidade Civil',
    banca: 'FGV - OAB',
    ano: 2024,
    enunciado: 'Lucas, de 15 anos de idade, residindo sob a autoridade e companhia de seus pais, quebrou propositalmente a vitrine de uma loja. Nos termos do Código Civil, a responsabilidade civil pelos danos causados recai sobre:',
    alternativas: [
      'Apenas Lucas, devendo a vítima aguardar ele completar 18 anos.',
      'Os pais de Lucas, independentemente de culpa destes (responsabilidade objetiva indireta).',
      'Os pais de Lucas, desde que a vítima comprove que foram negligentes na educação do filho.',
      'Solidariamente o Estado e os pais do menor.'
    ],
    correta: 1,
    fundamentacao: 'Art. 932, inciso I, c/c art. 933 do Código Civil: Os pais são responsáveis pela reparação civil pelos filhos menores que estiverem sob sua autoridade e em sua companhia, ainda que não haja culpa de sua parte.'
  },
  {
    disciplina: 'Direito Civil',
    assunto: 'Direito das Sucessões',
    banca: 'FGV - OAB',
    ano: 2025,
    enunciado: 'De acordo com o Código Civil, havendo herdeiros necessários (descendentes, ascendentes ou cônjuge), o testador somente poderá dispor por testamento de:',
    alternativas: [
      'Até 25% da herança.',
      'Metade (50%) da herança, pois a outra metade pertence de pleno direito aos herdeiros necessários.',
      'Todo o seu patrimônio, se justificar em escritura pública.',
      'Até um terço dos bens imóveis.'
    ],
    correta: 1,
    fundamentacao: 'Art. 1.789 c/c art. 1.846 do Código Civil: Havendo herdeiros necessários, o testador só poderá dispor da metade da herança, constituindo a legítima a outra metade.'
  }
];

export default function App() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authName, setAuthName] = useState('');
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState<'inicio' | 'questoes' | 'simulados' | 'desempenho'>('inicio');
  const [isPremium, setIsPremium] = useState(false);
  const [showPremiumModal, setShowPremiumModal] = useState(false);

  // Questões do Firestore (com fallback local imediato)
  const [questoes, setQuestoes] = useState<Question[]>(
    PACOTE_QUESTOES_SEED.map((q, i) => ({ ...q, id: `local_${i + 1}` }))
  );
  const [seeding, setSeeding] = useState(false);
  const [disciplinaFiltro, setDisciplinaFiltro] = useState<string>('Todas');
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [historicoRespostas, setHistoricoRespostas] = useState<Record<string, { escolhida: number; acertou: boolean }>>({});

  // Professor IA
  const [iaInput, setIaInput] = useState<string>('');
  const [iaMessages, setIaMessages] = useState<{ role: 'ai' | 'user'; text: string }[]>([]);
  const [iaLoading, setIaLoading] = useState<boolean>(false);

  // Simulado e Ranking
  const [simuladoAtivo, setSimuladoAtivo] = useState<boolean>(false);
  const [simuladoRespostas, setSimuladoRespostas] = useState<Record<string, number>>({});
  const [simuladoFinalizado, setSimuladoFinalizado] = useState<boolean>(false);
  const [tempoRestante, setTempoRestante] = useState<number>(1800);
  const [ranking, setRanking] = useState<RankingItem[]>([]);

  // Asaas Checkout
  const [planoSelecionado, setPlanoSelecionado] = useState<'mensal' | 'anual'>('anual');
  const [cpfAluno, setCpfAluno] = useState('');
  const [pixData, setPixData] = useState<{ encodedImage?: string; payload?: string } | null>(null);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [checkoutError, setCheckoutError] = useState('');
  const [copiado, setCopiado] = useState(false);

  // 1. Monitorar Autenticação + Perfil do Aluno no Firestore
  useEffect(() => {
    const unsubAuth = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);

      if (currentUser) {
        const userRef = doc(db, 'users', currentUser.uid);
        // Garante criação inicial sem sobrescrever isPremium existente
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

        // Escuta em tempo real se o Webhook Asaas mudou isPremium para true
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

  // 2. Carregar Questões e Ranking do Firestore
  useEffect(() => {
    const carregarDadosFirestore = async () => {
      try {
        const qSnap = await getDocs(collection(db, 'questions'));
        if (!qSnap.empty) {
          const lista: Question[] = qSnap.docs.map((d) => ({
            id: d.id,
            ...(d.data() as Omit<Question, 'id'>),
          }));
          setQuestoes(lista);
        }
      } catch (err) {
        console.warn('Usando banco local enquanto Firestore é inicializado:', err);
      }
    };
    carregarDadosFirestore();

    const qRank = query(collection(db, 'leaderboard'), orderBy('pontos', 'desc'), limit(20));
    const unsubRank = onSnapshot(
      qRank,
      (snap) => {
        const listaRank: RankingItem[] = snap.docs.map((d) => d.data() as RankingItem);
        setRanking(listaRank);
      },
      () => {}
    );
    return () => unsubRank();
  }, []);

  const popularBancoFirestore = async () => {
    setSeeding(true);
    try {
      for (const item of PACOTE_QUESTOES_SEED) {
        await addDoc(collection(db, 'questions'), item);
      }
      const qSnap = await getDocs(collection(db, 'questions'));
      const lista: Question[] = qSnap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<Question, 'id'>),
      }));
      setQuestoes(lista);
      alert('12 questões oficiais foram gravadas no seu novo Firestore com sucesso!');
    } catch (err: any) {
      alert('Erro ao gravar no Firestore. Verifique se o Firestore Database foi criado em Modo de Teste: ' + err.message);
    } finally {
      setSeeding(false);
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

  const handleAuthEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    try {
      if (authMode === 'register') {
        const cred = await createUserWithEmailAndPassword(auth, authEmail, authPassword);
        if (authName) await updateProfile(cred.user, { displayName: authName });
      } else {
        await signInWithEmailAndPassword(auth, authEmail, authPassword);
      }
      setShowAuthModal(false);
    } catch (err: any) {
      setAuthError('Verifique seu e-mail e senha (mínimo 6 caracteres).');
    }
  };

  const questoesFiltradas = disciplinaFiltro === 'Todas'
    ? questoes
    : questoes.filter((q) => q.disciplina === disciplinaFiltro);

  const questaoAtual = questoesFiltradas[currentIdx] || questoesFiltradas[0];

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
  }, [currentIdx, disciplinaFiltro, questaoAtual?.id]);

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

  const handleConfirmarResposta = async () => {
    if (selectedOption === null || !questaoAtual) return;
    const acertou = selectedOption === questaoAtual.correta;
    setIsAnswered(true);

    const novoHistorico = {
      ...historicoRespostas,
      [questaoAtual.id]: { escolhida: selectedOption, acertou },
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
      const resposta = `Análise Jurídica — **${questaoAtual.disciplina}** (${questaoAtual.assunto}):\n\n` +
        `📌 **Gabarito Oficial:** Alternativa **${letraCorreta}**.\n\n` +
        `⚖️ **Fundamentação Legal:** ${questaoAtual.fundamentacao}\n\n` +
        `💡 **Estratégia FGV:** Compare sempre a alternativa marcada com a literalidade do dispositivo legal citado acima.`;
      setIaMessages((prev) => [...prev, { role: 'ai', text: resposta }]);
      setIaLoading(false);
    }, 600);
  };

  const finalizarSimulado = async () => {
    setSimuladoFinalizado(true);
    let acertos = 0;
    questoes.forEach((q) => {
      if (simuladoRespostas[q.id] === q.correta) acertos++;
    });
    const pontos = acertos * 100 + Math.floor(tempoRestante / 60);
    const percentual = `${Math.round((acertos / questoes.length) * 100)}%`;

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
          billingType: 'PIX',
        }),
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || 'Erro ao gerar cobrança no Asaas.');
      setPixData(data.pix || { payload: data.invoiceUrl });
    } catch (err: any) {
      setCheckoutError(err.message);
    } finally {
      setCheckoutLoading(false);
    }
  };

  const totalRespondidas = Object.keys(historicoRespostas).length;
  const totalAcertos = Object.values(historicoRespostas).filter((r) => r.acertou).length;

  return (
    <div className="min-h-screen bg-[#0A111F] text-slate-100 font-sans">
      {/* CABEÇALHO */}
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
              { id: 'questoes', label: `Questões (${questoes.length})` },
              { id: 'simulados', label: 'Simulados' },
              { id: 'desempenho', label: 'Ranking' },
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
                  <span className="max-w-[100px] truncate">{user.displayName || user.email}</span>
                  <button onClick={() => signOut(auth)} title="Sair" className="text-slate-400 hover:text-rose-400 ml-1">
                    <LogOut className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowAuthModal(true)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#111C33] hover:bg-slate-800 border border-slate-700 text-xs text-white"
                >
                  <LogIn className="w-3.5 h-3.5 text-[#E5C158]" />
                  Entrar
                </button>
              )
            )}
          </div>
        </div>
      </header>

      {/* CONTEÚDO */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {activeTab === 'inicio' && (
          <section className="rounded-2xl border border-slate-800 bg-gradient-to-br from-[#0E182D] via-[#0A111F] to-[#132240] p-8 sm:p-14 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#16233D] border border-[#E5C158]/30 text-[#E5C158] text-[11px] font-semibold uppercase">
              <Scale className="w-3.5 h-3.5" /> Plataforma Oficial de Estudos • OAB & Concursos
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#E5C158] leading-tight max-w-3xl">
              SUA APROVAÇÃO COMEÇA COM A PREPARAÇÃO DE HOJE
            </h1>

            <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
              Domine as disciplinas da 1ª Fase da OAB com questões comentadas no Firestore, simulados cronometrados, Professor IA e ranking nacional em tempo real.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => setActiveTab('questoes')}
                className="px-6 py-3 rounded-lg bg-[#E5C158] hover:bg-[#d4b047] text-[#0A111F] font-bold text-sm flex items-center gap-2"
              >
                Resolver Questões Agora <ChevronRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => setActiveTab('simulados')}
                className="px-5 py-3 rounded-lg bg-[#111C33] hover:bg-[#192847] border border-slate-700 text-white font-semibold text-sm flex items-center gap-2"
              >
                <Clock className="w-4 h-4 text-[#E5C158]" /> Iniciar Simulado
              </button>
              <button
                onClick={popularBancoFirestore}
                disabled={seeding}
                className="px-4 py-3 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 text-xs font-semibold flex items-center gap-2"
              >
                {seeding ? <Loader2 className="w-4 h-4 animate-spin" /> : <Database className="w-4 h-4" />}
                Popular Firestore com 12 Questões OAB
              </button>
            </div>
          </section>
        )}

        {activeTab === 'questoes' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 bg-[#111C33] p-4 rounded-xl border border-slate-800">
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-[#E5C158]" />
                  <select
                    value={disciplinaFiltro}
                    onChange={(e) => {
                      setDisciplinaFiltro(e.target.value);
                      setCurrentIdx(0);
                    }}
                    className="bg-[#0A111F] border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white"
                  >
                    <option value="Todas">Todas as Disciplinas ({questoes.length})</option>
                    {Array.from(new Set(questoes.map((q) => q.disciplina))).map((disc) => (
                      <option key={disc} value={disc}>
                        {disc} ({questoes.filter((q) => q.disciplina === disc).length})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-4 text-xs">
                  <span>Questão <strong>{currentIdx + 1}</strong> de {questoesFiltradas.length}</span>
                  <span className="px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    Acertos: {totalAcertos}/{totalRespondidas}
                  </span>
                </div>
              </div>

              {questaoAtual && (
                <div className="bg-[#111C33] rounded-2xl border border-slate-800 p-6 space-y-6">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                    <span className="px-2.5 py-1 rounded bg-[#E5C158]/15 text-[#E5C158] text-xs font-semibold">
                      {questaoAtual.disciplina} • {questaoAtual.assunto}
                    </span>
                    <span className="text-xs font-mono text-slate-400">{questaoAtual.banca} ({questaoAtual.ano})</span>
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
                          className="px-5 py-2 rounded-lg bg-[#E5C158] disabled:opacity-40 text-[#0A111F] font-bold text-xs"
                        >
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
                      onClick={() => handlePerguntarProfessorIA('Explique esta questão e cite o artigo de lei.')}
                      className="px-4 py-2 rounded-lg bg-indigo-600/20 border border-indigo-500/40 text-indigo-300 text-xs font-semibold flex items-center gap-2"
                    >
                      <Sparkles className="w-4 h-4 text-[#E5C158]" /> Perguntar ao Professor IA
                    </button>
                  </div>

                  {isAnswered && (
                    <div className="p-4 rounded-xl border border-slate-700 bg-[#0A111F] space-y-2">
                      <div className="font-bold text-sm text-[#E5C158]">
                        Gabarito: Alternativa {['A', 'B', 'C', 'D'][questaoAtual.correta]}
                      </div>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{questaoAtual.fundamentacao}</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* PROFESSOR IA */}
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
                    Clique em <strong>"Perguntar ao Professor IA"</strong> ou envie sua dúvida sobre a questão atual abaixo.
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
        )}

        {activeTab === 'simulados' && (
          <div className="max-w-4xl mx-auto space-y-6">
            {!simuladoAtivo ? (
              <div className="bg-[#111C33] rounded-2xl border border-slate-800 p-8 text-center space-y-5">
                <Clock className="w-10 h-10 text-[#E5C158] mx-auto" />
                <h2 className="font-serif text-2xl font-bold">Simulado Oficial Cronometrado</h2>
                <p className="text-sm text-slate-300">Ao finalizar, sua nota é gravada diretamente no Ranking Nacional do Firestore.</p>
                <button
                  onClick={() => {
                    setSimuladoRespostas({});
                    setSimuladoFinalizado(false);
                    setTempoRestante(1800);
                    setSimuladoAtivo(true);
                  }}
                  className="px-6 py-3 rounded-xl bg-[#E5C158] text-[#0A111F] font-bold text-sm inline-flex items-center gap-2"
                >
                  <Play className="w-4 h-4" /> Iniciar Simulado ({questoes.length} Questões)
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="sticky top-20 z-30 bg-[#111C33] border border-slate-700 rounded-xl p-4 flex items-center justify-between">
                  <span className="text-sm font-bold text-[#E5C158]">
                    Tempo: {Math.floor(tempoRestante / 60).toString().padStart(2, '0')}:{(tempoRestante % 60).toString().padStart(2, '0')}
                  </span>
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

                {questoes.map((q, index) => (
                  <div key={q.id} className="bg-[#111C33] border border-slate-800 rounded-xl p-6 space-y-3">
                    <div className="text-xs text-[#E5C158] font-bold">Questão {index + 1} • {q.disciplina}</div>
                    <p className="text-sm">{q.enunciado}</p>
                    {q.alternativas.map((alt, idx) => (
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

        {activeTab === 'desempenho' && (
          <div className="max-w-4xl mx-auto bg-[#111C33] rounded-2xl border border-slate-800 p-6">
            <div className="flex items-center gap-3 mb-6">
              <Trophy className="w-6 h-6 text-[#E5C158]" />
              <h2 className="font-serif text-xl font-bold">Ranking Nacional (Firestore em Tempo Real)</h2>
            </div>
            {ranking.length === 0 ? (
              <p className="text-sm text-slate-400">Nenhum simulado finalizado ainda. Faça login e conclua um simulado para inaugurar o ranking!</p>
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
        )}
      </main>

      {/* MODAL LOGIN / CADASTRO */}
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
              className="w-full py-2.5 rounded-lg bg-white text-slate-900 font-bold text-xs flex items-center justify-center gap-2"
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

      {/* MODAL ASSINAR PREMIUM (ASAAS REAL) */}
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
                    <div className="text-lg font-bold">R$ 39,90</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPlanoSelecionado('anual')}
                    className={`p-3 rounded-xl border text-left ${planoSelecionado === 'anual' ? 'border-[#E5C158] bg-[#E5C158]/10' : 'border-slate-800 bg-[#0A111F]'}`}
                  >
                    <div className="text-xs text-[#E5C158] font-semibold">Anual OAB</div>
                    <div className="text-lg font-bold">R$ 297,00</div>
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
                {pixData.encodedImage ? (
                  <img src={`data:image/png;base64,${pixData.encodedImage}`} alt="QR Code Pix" className="w-44 h-44 mx-auto rounded-xl bg-white p-2" />
                ) : (
                  <QrCode className="w-28 h-28 mx-auto text-[#E5C158]" />
                )}
                <p className="text-xs text-slate-300">
                  Pague o Pix acima. Assim que confirmado pelo Asaas, o seu acesso Premium libera automaticamente nesta tela!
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
    </div>
  );
}

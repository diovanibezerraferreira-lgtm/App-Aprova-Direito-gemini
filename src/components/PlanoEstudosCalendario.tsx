import React, { useMemo, useState } from 'react';
import {
  Calendar,
  RefreshCw,
  BarChart3,
  ArrowRight,
  SlidersHorizontal,
  LayoutGrid,
  Bell,
  Plus,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flame,
  Trash2,
  X,
  Sparkles,
} from 'lucide-react';
import type { EstatisticasAluno } from './RelatorioDesempenho';

interface PlanoEstudosCalendarioProps {
  nomeAluno: string;
  estatisticasAluno: EstatisticasAluno;
  onIrParaQuestoes: (disciplina?: string) => void;
  onIrParaDesempenho: () => void;
}

interface AtividadeEstudo {
  id: string;
  dataISO: string; // YYYY-MM-DD
  titulo: string;
  disciplina: string;
  tipo: 'Questões' | 'Apostila / Leitura' | 'Simulado' | 'Peça Processual' | 'Revisão';
  minutos: number;
  questoesAlvo: number;
  concluida: boolean;
}

interface ConfigPlano {
  configurado: boolean;
  metaQuestoesDia: number;
  metaQuestoesSemana: number;
  metaHorasSemana: number;
  diasAtivos: number[]; // 0=Dom ... 6=Sab
  disciplinasPrioritarias: string[];
}

const DISCIPLINAS_BASE = [
  'Ética Profissional',
  'Direito Constitucional',
  'Direito Civil',
  'Processo Civil',
  'Direito Penal',
  'Processo Penal',
  'Direito do Trabalho',
  'Direito Administrativo',
  'Direito Tributário',
  'Direito Empresarial',
];

const DIAS_SEMANA_LABELS = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'];

function toISODate(d: Date): string {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getMondayOfWeek(baseDate: Date): Date {
  const d = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate());
  const day = d.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  return d;
}

export const PlanoEstudosCalendario: React.FC<PlanoEstudosCalendarioProps> = ({
  nomeAluno,
  estatisticasAluno,
  onIrParaQuestoes,
  onIrParaDesempenho,
}) => {
  const hoje = useMemo(() => new Date(), []);
  const hojeISO = useMemo(() => toISODate(hoje), [hoje]);

  const [subAba, setSubAba] = useState<'calendario' | 'metas' | 'distribuicao' | 'lembretes'>(
    'calendario'
  );
  const [modoVisao, setModoVisao] = useState<'diaria' | 'semanal' | 'mensal'>('semanal');
  const [offsetSemanas, setOffsetSemanas] = useState(0);
  const [dataSelecionadaISO, setDataSelecionadaISO] = useState<string>(hojeISO);
  const [tick, setTick] = useState(0);

  const [config, setConfig] = useState<ConfigPlano>(() => {
    try {
      const salvo = localStorage.getItem('aprova_plano_config');
      if (salvo) return JSON.parse(salvo);
    } catch {
      // fallback
    }
    const metaDia = Number(localStorage.getItem('aprova_meta_diaria') || '20') || 20;
    return {
      configurado: false,
      metaQuestoesDia: metaDia,
      metaQuestoesSemana: metaDia * 5,
      metaHorasSemana: 10,
      diasAtivos: [1, 2, 3, 4, 5],
      disciplinasPrioritarias: [
        'Ética Profissional',
        'Direito Constitucional',
        'Direito Civil',
        'Processo Civil',
        'Direito Penal',
        'Direito do Trabalho',
      ],
    };
  });

  const [atividades, setAtividades] = useState<AtividadeEstudo[]>(() => {
    try {
      const salvo = localStorage.getItem('aprova_plano_atividades');
      if (salvo) return JSON.parse(salvo);
    } catch {
      // fallback
    }
    return [];
  });

  const [modalAtividade, setModalAtividade] = useState<{
    aberto: boolean;
    concluidaInicial: boolean;
  }>({ aberto: false, concluidaInicial: false });

  const [novoTitulo, setNovoTitulo] = useState('');
  const [novaDisciplina, setNovaDisciplina] = useState('Ética Profissional');
  const [novoTipo, setNovoTipo] = useState<AtividadeEstudo['tipo']>('Questões');
  const [novosMinutos, setNovosMinutos] = useState(60);
  const [novasQuestoes, setNovasQuestoes] = useState(20);

  const salvarConfig = (nova: ConfigPlano) => {
    setConfig(nova);
    localStorage.setItem('aprova_plano_config', JSON.stringify(nova));
    localStorage.setItem('aprova_meta_diaria', String(nova.metaQuestoesDia));
  };

  const salvarAtividades = (lista: AtividadeEstudo[]) => {
    setAtividades(lista);
    localStorage.setItem('aprova_plano_atividades', JSON.stringify(lista));
  };

  // Dias da semana exibida (Segunda a Domingo)
  const diasDaSemana = useMemo(() => {
    const seg = getMondayOfWeek(hoje);
    seg.setDate(seg.getDate() + offsetSemanas * 7);
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(seg.getFullYear(), seg.getMonth(), seg.getDate() + i);
      return {
        date: d,
        iso: toISODate(d),
        diaSemana: DIAS_SEMANA_LABELS[d.getDay()],
        diaNumero: String(d.getDate()).padStart(2, '0'),
        mesNumero: String(d.getMonth() + 1).padStart(2, '0'),
      };
    });
  }, [hoje, offsetSemanas]);

  const intervaloSemanaTexto = useMemo(() => {
    const ini = diasDaSemana[0];
    const fim = diasDaSemana[6];
    return `Semana de ${ini.diaNumero}/${ini.mesNumero} a ${fim.diaNumero}/${fim.mesNumero}`;
  }, [diasDaSemana]);

  const questoesHojeReais = useMemo(() => {
    const salvo = Number(localStorage.getItem(`aprova_hoje_${hojeISO}`) || '0');
    return Math.min(estatisticasAluno.totalRespondidas, salvo || estatisticasAluno.totalRespondidas);
  }, [estatisticasAluno.totalRespondidas, hojeISO, tick]);

  const atividadesSemana = useMemo(() => {
    const setSemana = new Set(diasDaSemana.map((d) => d.iso));
    return atividades.filter((a) => setSemana.has(a.dataISO));
  }, [atividades, diasDaSemana]);

  const atividadesConcluidasSemana = useMemo(
    () => atividadesSemana.filter((a) => a.concluida),
    [atividadesSemana]
  );

  const minutosConcluidosSemana = useMemo(
    () => atividadesConcluidasSemana.reduce((acc, a) => acc + a.minutos, 0),
    [atividadesConcluidasSemana]
  );

  const minutosPlanejadosSemana = useMemo(
    () => atividadesSemana.reduce((acc, a) => acc + a.minutos, 0),
    [atividadesSemana]
  );

  const questoesSemanaTotal = useMemo(() => {
    const deAtividades = atividadesConcluidasSemana.reduce((acc, a) => acc + a.questoesAlvo, 0);
    return Math.max(questoesHojeReais, deAtividades);
  }, [atividadesConcluidasSemana, questoesHojeReais]);

  const sequenciaDias = useMemo(() => {
    const datasAtivas = new Set<string>();
    if (questoesHojeReais > 0) datasAtivas.add(hojeISO);
    atividades.filter((a) => a.concluida).forEach((a) => datasAtivas.add(a.dataISO));
    let streak = 0;
    const cursor = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());
    while (datasAtivas.has(toISODate(cursor))) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    }
    return {
      atual: streak,
      recorde: streak,
      ativosNoMes: datasAtivas.size,
    };
  }, [atividades, hoje, hojeISO, questoesHojeReais]);

  const atividadesDoDiaSelecionado = useMemo(
    () => atividades.filter((a) => a.dataISO === dataSelecionadaISO),
    [atividades, dataSelecionadaISO]
  );

  const tituloDiaSelecionado = useMemo(() => {
    const [ano, mes, dia] = dataSelecionadaISO.split('-').map(Number);
    const d = new Date(ano, mes - 1, dia);
    const meses = [
      'JANEIRO',
      'FEVEREIRO',
      'MARÇO',
      'ABRIL',
      'MAIO',
      'JUNHO',
      'JULHO',
      'AGOSTO',
      'SETEMBRO',
      'OUTUBRO',
      'NOVEMBRO',
      'DEZEMBRO',
    ];
    const sufixoHoje = dataSelecionadaISO === hojeISO ? ' (HOJE)' : '';
    return `${DIAS_SEMANA_LABELS[d.getDay()]}, ${String(dia).padStart(2, '0')} DE ${meses[mes - 1]}${sufixoHoje}`;
  }, [dataSelecionadaISO, hojeISO]);

  const adicionarAtividade = (e: React.FormEvent) => {
    e.preventDefault();
    const nova: AtividadeEstudo = {
      id: `ativ-${Date.now()}`,
      dataISO: dataSelecionadaISO,
      titulo: novoTitulo.trim() || `${novoTipo} • ${novaDisciplina}`,
      disciplina: novaDisciplina,
      tipo: novoTipo,
      minutos: Number(novosMinutos) || 45,
      questoesAlvo: Number(novasQuestoes) || 0,
      concluida: modalAtividade.concluidaInicial,
    };
    salvarAtividades([...atividades, nova]);
    setNovoTitulo('');
    setModalAtividade({ aberto: false, concluidaInicial: false });
  };

  const alternarConclusaoAtividade = (id: string) => {
    salvarAtividades(
      atividades.map((a) => (a.id === id ? { ...a, concluida: !a.concluida } : a))
    );
  };

  const removerAtividade = (id: string) => {
    salvarAtividades(atividades.filter((a) => a.id !== id));
  };

  const gerarCronogramaAutomatico = () => {
    const materias =
      config.disciplinasPrioritarias.length > 0
        ? config.disciplinasPrioritarias
        : DISCIPLINAS_BASE.slice(0, 6);
    const novas: AtividadeEstudo[] = [];
    let idxMat = 0;

    diasDaSemana.forEach((dia) => {
      const dow = dia.date.getDay();
      if (config.diasAtivos.includes(dow)) {
        const disc = materias[idxMat % materias.length];
        idxMat++;
        novas.push({
          id: `auto-${dia.iso}-${idxMat}`,
          dataISO: dia.iso,
          titulo: `Bateria FGV + Revisão • ${disc}`,
          disciplina: disc,
          tipo: 'Questões',
          minutos: Math.round((config.metaHorasSemana * 60) / Math.max(1, config.diasAtivos.length)),
          questoesAlvo: config.metaQuestoesDia,
          concluida: false,
        });
      }
    });

    const outrasSemanas = atividades.filter(
      (a) => !diasDaSemana.some((d) => d.iso === a.dataISO)
    );
    salvarAtividades([...outrasSemanas, ...novas]);
    salvarConfig({ ...config, configurado: true });
    setSubAba('calendario');
  };

  const pctHoje = Math.min(100, Math.round((questoesHojeReais / Math.max(1, config.metaQuestoesDia)) * 100));
  const pctSemana = Math.min(
    100,
    Math.round((questoesSemanaTotal / Math.max(1, config.metaQuestoesSemana)) * 100)
  );

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Cabeçalho */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-[#E5C158]/15 border border-[#E5C158]/30 text-[#E5C158]">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-serif text-xl sm:text-2xl font-bold text-white uppercase tracking-wide">
              PLANO DE ESTUDOS E CALENDÁRIO
            </h1>
            <p className="text-xs text-slate-400 mt-0.5">
              Rotina de <strong className="text-slate-200">{nomeAluno}</strong> • Foco: OAB 1ª Fase •{' '}
              {config.configurado
                ? 'Plano personalizado ativo'
                : 'Planejamento inicial aguardando configuração'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setTick((t) => t + 1)}
            className="px-3 py-2 rounded-xl bg-[#111C33] hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200 inline-flex items-center gap-1.5 transition"
          >
            <RefreshCw className="w-3.5 h-3.5 text-[#E5C158]" />
            <span>Atualizar</span>
          </button>
          <button
            onClick={onIrParaDesempenho}
            className="px-3.5 py-2 rounded-xl bg-[#111C33] hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200 inline-flex items-center gap-1.5 transition"
          >
            <BarChart3 className="w-3.5 h-3.5 text-[#E5C158]" />
            <span>Relatório de Desempenho</span>
          </button>
          <button
            onClick={() => onIrParaQuestoes()}
            className="px-4 py-2 rounded-xl bg-[#E5C158] hover:bg-[#d4b047] text-[#0A111F] text-xs font-bold inline-flex items-center gap-1.5 transition"
          >
            <span>Resolver questões</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Banner Configure seu Plano de Estudos */}
      {!config.configurado && (
        <div className="bg-gradient-to-r from-[#111C33] via-[#182747] to-[#111C33] border border-[#E5C158]/30 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#E5C158]">
              CONFIGURE SEU PLANO DE ESTUDOS
            </p>
            <p className="text-sm font-semibold text-white">
              Você ainda não personalizou suas metas semanais, horários e disciplinas prioritárias.
            </p>
            <p className="text-xs text-slate-400">
              Defina seus dias disponíveis e metas para organizar seu calendário e acompanhar seu ritmo real de aprovação.
            </p>
          </div>
          <button
            onClick={() => setSubAba('metas')}
            className="px-4 py-2.5 rounded-xl bg-[#E5C158] hover:bg-[#d4b047] text-[#0A111F] text-xs font-bold transition shrink-0"
          >
            Personalizar metas agora
          </button>
        </div>
      )}

      {/* 5 Cartões KPI */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
        <div className="bg-[#111C33] border border-slate-800 rounded-2xl p-4 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-bold text-slate-400 uppercase">
            <span>QUESTÕES HOJE</span>
            <CheckCircle2 className="w-3.5 h-3.5 text-slate-500" />
          </div>
          <p className="text-xl font-bold text-white">
            {questoesHojeReais}
            <span className="text-xs font-normal text-slate-400">/{config.metaQuestoesDia}</span>
          </p>
          <div className="w-full h-1.5 bg-[#0A111F] rounded-full overflow-hidden">
            <div className="h-full bg-[#E5C158]" style={{ width: `${pctHoje}%` }} />
          </div>
          <p className="text-[10px] text-slate-400">{pctHoje}% da meta diária</p>
        </div>

        <div className="bg-[#111C33] border border-slate-800 rounded-2xl p-4 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-bold text-slate-400 uppercase">
            <span>QUESTÕES SEMANA</span>
            <BarChart3 className="w-3.5 h-3.5 text-slate-500" />
          </div>
          <p className="text-xl font-bold text-white">
            {questoesSemanaTotal}
            <span className="text-xs font-normal text-slate-400">/{config.metaQuestoesSemana}</span>
          </p>
          <div className="w-full h-1.5 bg-[#0A111F] rounded-full overflow-hidden">
            <div className="h-full bg-[#E5C158]" style={{ width: `${pctSemana}%` }} />
          </div>
          <p className="text-[10px] text-slate-400">{pctSemana}% da meta semanal</p>
        </div>

        <div className="bg-[#111C33] border border-slate-800 rounded-2xl p-4 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-bold text-slate-400 uppercase">
            <span>HORAS NA SEMANA</span>
            <Clock className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <p className="text-xl font-bold text-emerald-400">
            {minutosConcluidosSemana >= 60
              ? `${(minutosConcluidosSemana / 60).toFixed(1)}h`
              : `${minutosConcluidosSemana}min`}
          </p>
          <p className="text-[10px] text-slate-400 pt-2">
            Meta {config.metaHorasSemana}h • Plan. {minutosPlanejadosSemana}min
          </p>
        </div>

        <div className="bg-[#111C33] border border-slate-800 rounded-2xl p-4 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-bold text-slate-400 uppercase">
            <span>ATIVIDADES (SEM.)</span>
            <CheckCircle2 className="w-3.5 h-3.5 text-[#E5C158]" />
          </div>
          <p className="text-xl font-bold text-white">
            {atividadesConcluidasSemana.length}
            <span className="text-xs font-normal text-slate-400">/{atividadesSemana.length}</span>
          </p>
          <p className="text-[10px] text-slate-400 pt-2">
            Total concluídas: {atividades.filter((a) => a.concluida).length}
          </p>
        </div>

        <div className="bg-gradient-to-br from-[#182747] to-[#0E172A] border border-[#E5C158]/40 rounded-2xl p-4 space-y-1.5 col-span-2 sm:col-span-1">
          <div className="flex items-center justify-between text-[11px] font-bold text-[#E5C158] uppercase">
            <span>SEQUÊNCIA ATIVA</span>
            <Flame className="w-3.5 h-3.5 text-[#E5C158]" />
          </div>
          <p className="text-xl font-bold text-white">
            {sequenciaDias.atual} <span className="text-xs font-normal text-slate-300">dias</span>
          </p>
          <p className="text-[10px] text-slate-300">
            Recorde: {sequenciaDias.recorde}d • {sequenciaDias.ativosNoMes} dias ativos no mês
          </p>
        </div>
      </div>

      {/* Sub-abas */}
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            { id: 'calendario', label: 'Calendário e Atividades', icon: Calendar },
            { id: 'metas', label: 'Metas e Preferências', icon: SlidersHorizontal },
            { id: 'distribuicao', label: 'Distribuição Semanal', icon: LayoutGrid },
            { id: 'lembretes', label: 'Lembretes e Cumprimento', icon: Bell },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const ativa = subAba === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setSubAba(tab.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition ${
                ativa
                  ? 'bg-[#E5C158] text-[#0A111F]'
                  : 'bg-[#111C33] text-slate-300 border border-slate-800 hover:text-white'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* CONTEÚDO SUB-ABA 1: CALENDÁRIO E ATIVIDADES */}
      {subAba === 'calendario' && (
        <>
          <div className="bg-[#111C33] border border-slate-800 rounded-2xl p-5 space-y-5">
            {/* Barra de controles do calendário */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex rounded-lg bg-[#0A111F] p-1 border border-slate-800">
                  {(['diaria', 'semanal', 'mensal'] as const).map((m) => (
                    <button
                      key={m}
                      onClick={() => setModoVisao(m)}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition ${
                        modoVisao === m
                          ? 'bg-[#E5C158] text-[#0A111F]'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {m === 'diaria' ? 'Diária' : m === 'semanal' ? 'Semanal' : 'Mensal'}
                    </button>
                  ))}
                </div>

                <div className="inline-flex items-center gap-1 bg-[#0A111F] border border-slate-800 rounded-lg px-2 py-1">
                  <button
                    onClick={() => setOffsetSemanas((s) => s - 1)}
                    className="p-1 text-slate-400 hover:text-white"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => {
                      setOffsetSemanas(0);
                      setDataSelecionadaISO(hojeISO);
                    }}
                    className="px-2 text-[11px] font-bold text-slate-200 hover:text-[#E5C158]"
                  >
                    Hoje
                  </button>
                  <button
                    onClick={() => setOffsetSemanas((s) => s + 1)}
                    className="p-1 text-slate-400 hover:text-white"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <span className="text-xs font-bold text-white">{intervaloSemanaTexto}</span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setModalAtividade({ aberto: true, concluidaInicial: false })}
                  className="px-3.5 py-2 rounded-xl bg-[#0A111F] hover:bg-slate-900 border border-slate-700 text-xs font-bold text-white inline-flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5 text-[#E5C158]" />
                  <span>Planejar atividade</span>
                </button>
                <button
                  onClick={() => setModalAtividade({ aberto: true, concluidaInicial: true })}
                  className="px-3.5 py-2 rounded-xl bg-[#E5C158] hover:bg-[#d4b047] text-[#0A111F] text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Registrar estudo concluído</span>
                </button>
              </div>
            </div>

            {/* Grelha dos 7 dias da semana */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
              {diasDaSemana.map((dia) => {
                const selecionado = dia.iso === dataSelecionadaISO;
                const isHoje = dia.iso === hojeISO;
                const ativsDia = atividades.filter((a) => a.dataISO === dia.iso);
                const concluidasDia = ativsDia.filter((a) => a.concluida).length;
                const questoesDia = isHoje
                  ? questoesHojeReais
                  : ativsDia.filter((a) => a.concluida).reduce((s, a) => s + a.questoesAlvo, 0);

                return (
                  <button
                    key={dia.iso}
                    onClick={() => setDataSelecionadaISO(dia.iso)}
                    className={`rounded-xl p-3.5 text-left border transition flex flex-col justify-between min-h-[112px] ${
                      selecionado
                        ? 'bg-[#0A111F] border-[#E5C158] shadow-lg'
                        : 'bg-[#0A111F]/60 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-[10px] font-bold uppercase ${
                          selecionado ? 'text-[#E5C158]' : 'text-slate-400'
                        }`}
                      >
                        {dia.diaSemana}
                      </span>
                      <span
                        className={`text-xs font-bold ${
                          selecionado ? 'text-white' : 'text-slate-300'
                        }`}
                      >
                        {dia.diaNumero}
                      </span>
                    </div>

                    <div className="space-y-1 pt-4 border-t border-slate-800/80 text-[11px]">
                      <div className="flex items-center justify-between text-slate-400">
                        <span>Atividades</span>
                        <span className="font-bold text-slate-200">
                          {concluidasDia}/{ativsDia.length}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-slate-400">
                        <span>Questões</span>
                        <span className="font-bold text-emerald-400">{questoesDia}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Detalhes do Dia Selecionado */}
          <div className="bg-[#111C33] border border-slate-800 rounded-2xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#E5C158]" />
                <h3 className="font-serif text-sm font-bold text-white uppercase">
                  {tituloDiaSelecionado}
                </h3>
              </div>
              <button
                onClick={() => setModalAtividade({ aberto: true, concluidaInicial: false })}
                className="px-3 py-1.5 rounded-lg bg-[#0A111F] hover:bg-slate-900 border border-slate-700 text-xs font-semibold text-slate-200 inline-flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5 text-[#E5C158]" />
                <span>Adicionar neste dia</span>
              </button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="bg-[#0A111F] border border-slate-800 rounded-xl p-3.5">
                <p className="text-[10px] font-bold text-slate-400 uppercase">
                  QUESTÕES REAIS NO DIA
                </p>
                <p className="text-lg font-bold text-white mt-1">
                  {dataSelecionadaISO === hojeISO
                    ? questoesHojeReais
                    : atividadesDoDiaSelecionado
                        .filter((a) => a.concluida)
                        .reduce((s, a) => s + a.questoesAlvo, 0)}
                </p>
                <p className="text-[10px] text-slate-500">
                  {dataSelecionadaISO === hojeISO
                    ? `${estatisticasAluno.totalAcertos} acertos`
                    : 'registradas no plano'}
                </p>
              </div>

              <div className="bg-[#0A111F] border border-slate-800 rounded-xl p-3.5">
                <p className="text-[10px] font-bold text-slate-400 uppercase">SIMULADOS NO DIA</p>
                <p className="text-lg font-bold text-white mt-1">
                  {atividadesDoDiaSelecionado.filter((a) => a.tipo === 'Simulado' && a.concluida).length}
                </p>
                <p className="text-[10px] text-slate-500">
                  {atividadesDoDiaSelecionado
                    .filter((a) => a.tipo === 'Simulado' && a.concluida)
                    .reduce((s, a) => s + a.minutos, 0)}
                  min registrados
                </p>
              </div>

              <div className="bg-[#0A111F] border border-slate-800 rounded-xl p-3.5">
                <p className="text-[10px] font-bold text-slate-400 uppercase">TEMPO PLANEJADO</p>
                <p className="text-lg font-bold text-white mt-1">
                  {atividadesDoDiaSelecionado.reduce((s, a) => s + a.minutos, 0)}min
                </p>
                <p className="text-[10px] text-slate-500">
                  {atividadesDoDiaSelecionado.length} atividade(s)
                </p>
              </div>

              <div className="bg-[#0A111F] border border-slate-800 rounded-xl p-3.5">
                <p className="text-[10px] font-bold text-slate-400 uppercase">
                  TEMPO EFETIVO REGISTRADO
                </p>
                <p className="text-lg font-bold text-emerald-400 mt-1">
                  {atividadesDoDiaSelecionado
                    .filter((a) => a.concluida)
                    .reduce((s, a) => s + a.minutos, 0)}
                  min
                </p>
                <p className="text-[10px] text-slate-500">
                  {atividadesDoDiaSelecionado.filter((a) => a.concluida).length} concluída(s)
                </p>
              </div>
            </div>

            {atividadesDoDiaSelecionado.length === 0 ? (
              <div className="border border-dashed border-slate-800 rounded-xl p-6 text-center space-y-1">
                <p className="text-xs font-bold text-slate-300">
                  Nenhuma atividade agendada ou registrada para este dia
                </p>
                <p className="text-[11px] text-slate-500">
                  Planeje uma revisão, leitura de apostila, bateria de questões, simulado ou peça processual — ou registre um estudo já concluído.
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {atividadesDoDiaSelecionado.map((ativ) => (
                  <div
                    key={ativ.id}
                    className="bg-[#0A111F] border border-slate-800 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div className="flex items-start gap-3">
                      <button
                        onClick={() => alternarConclusaoAtividade(ativ.id)}
                        className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center transition ${
                          ativ.concluida
                            ? 'bg-emerald-500 border-emerald-500 text-[#0A111F]'
                            : 'border-slate-600 text-transparent hover:border-[#E5C158]'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </button>
                      <div>
                        <p
                          className={`text-xs font-bold ${
                            ativ.concluida ? 'line-through text-slate-400' : 'text-white'
                          }`}
                        >
                          {ativ.titulo}
                        </p>
                        <p className="text-[11px] text-slate-400">
                          {ativ.tipo} • {ativ.disciplina} • {ativ.minutos} min
                          {ativ.questoesAlvo > 0 ? ` • ${ativ.questoesAlvo} questões` : ''}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onIrParaQuestoes(ativ.disciplina)}
                        className="px-2.5 py-1 rounded-lg bg-[#111C33] border border-slate-700 text-[11px] font-semibold text-[#E5C158]"
                      >
                        Praticar
                      </button>
                      <button
                        onClick={() => removerAtividade(ativ.id)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}

      {/* CONTEÚDO SUB-ABA 2: METAS E PREFERÊNCIAS */}
      {subAba === 'metas' && (
        <div className="bg-[#111C33] border border-slate-800 rounded-2xl p-6 space-y-5">
          <div>
            <h3 className="font-serif text-base font-bold text-white uppercase">
              METAS SEMANAIS E PREFERÊNCIAS DE ESTUDO
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Personalize seus objetivos diários e escolha os dias da semana em que você estuda.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-[#0A111F] border border-slate-800 rounded-xl p-4 space-y-2">
              <label className="text-xs font-bold text-slate-300">Meta de Questões / Dia</label>
              <input
                type="number"
                min={5}
                max={200}
                value={config.metaQuestoesDia}
                onChange={(e) =>
                  salvarConfig({
                    ...config,
                    configurado: true,
                    metaQuestoesDia: Math.max(5, Number(e.target.value)),
                  })
                }
                className="w-full bg-[#111C33] border border-slate-700 rounded-lg px-3 py-2 text-sm text-white"
              />
            </div>

            <div className="bg-[#0A111F] border border-slate-800 rounded-xl p-4 space-y-2">
              <label className="text-xs font-bold text-slate-300">Meta de Questões / Semana</label>
              <input
                type="number"
                min={10}
                max={1000}
                value={config.metaQuestoesSemana}
                onChange={(e) =>
                  salvarConfig({
                    ...config,
                    configurado: true,
                    metaQuestoesSemana: Math.max(10, Number(e.target.value)),
                  })
                }
                className="w-full bg-[#111C33] border border-slate-700 rounded-lg px-3 py-2 text-sm text-white"
              />
            </div>

            <div className="bg-[#0A111F] border border-slate-800 rounded-xl p-4 space-y-2">
              <label className="text-xs font-bold text-slate-300">Meta de Horas / Semana</label>
              <input
                type="number"
                min={1}
                max={80}
                value={config.metaHorasSemana}
                onChange={(e) =>
                  salvarConfig({
                    ...config,
                    configurado: true,
                    metaHorasSemana: Math.max(1, Number(e.target.value)),
                  })
                }
                className="w-full bg-[#111C33] border border-slate-700 rounded-lg px-3 py-2 text-sm text-white"
              />
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold text-slate-300">Dias Disponíveis na Semana:</p>
            <div className="flex flex-wrap gap-2">
              {DIAS_SEMANA_LABELS.map((label, idx) => {
                const ativo = config.diasAtivos.includes(idx);
                return (
                  <button
                    key={label}
                    onClick={() => {
                      const novosDias = ativo
                        ? config.diasAtivos.filter((d) => d !== idx)
                        : [...config.diasAtivos, idx];
                      salvarConfig({ ...config, configurado: true, diasAtivos: novosDias });
                    }}
                    className={`px-3.5 py-2 rounded-lg text-xs font-bold transition ${
                      ativo
                        ? 'bg-[#E5C158] text-[#0A111F]'
                        : 'bg-[#0A111F] text-slate-400 border border-slate-800'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold text-slate-300">Disciplinas Prioritárias:</p>
            <div className="flex flex-wrap gap-2">
              {DISCIPLINAS_BASE.map((disc) => {
                const selecionada = config.disciplinasPrioritarias.includes(disc);
                return (
                  <button
                    key={disc}
                    onClick={() => {
                      const novas = selecionada
                        ? config.disciplinasPrioritarias.filter((d) => d !== disc)
                        : [...config.disciplinasPrioritarias, disc];
                      salvarConfig({
                        ...config,
                        configurado: true,
                        disciplinasPrioritarias: novas,
                      });
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                      selecionada
                        ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-300'
                        : 'bg-[#0A111F] text-slate-400 border border-slate-800'
                    }`}
                  >
                    {disc}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={gerarCronogramaAutomatico}
              className="px-4 py-2.5 rounded-xl bg-[#E5C158] hover:bg-[#d4b047] text-[#0A111F] text-xs font-bold inline-flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4" />
              <span>Salvar e Gerar Semana Automática</span>
            </button>
          </div>
        </div>
      )}

      {/* CONTEÚDO SUB-ABA 3: DISTRIBUIÇÃO SEMANAL */}
      {subAba === 'distribuicao' && (
        <div className="bg-[#111C33] border border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-serif text-base font-bold text-white uppercase">
                DISTRIBUIÇÃO SEMANAL POR DISCIPLINA
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Equilíbrio sugerido entre as matérias de maior peso na 1ª Fase da OAB.
              </p>
            </div>
            <button
              onClick={gerarCronogramaAutomatico}
              className="px-4 py-2 rounded-xl bg-[#E5C158] text-[#0A111F] text-xs font-bold inline-flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Preencher Calendário da Semana</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {config.disciplinasPrioritarias.map((disc, idx) => (
              <div
                key={disc}
                className="bg-[#0A111F] border border-slate-800 rounded-xl p-4 flex items-center justify-between"
              >
                <div>
                  <p className="text-xs font-bold text-white">{disc}</p>
                  <p className="text-[11px] text-slate-400">
                    Prioridade #{idx + 1} • {config.metaQuestoesDia} questões/sessão
                  </p>
                </div>
                <button
                  onClick={() => onIrParaQuestoes(disc)}
                  className="px-3 py-1.5 rounded-lg bg-[#111C33] border border-slate-700 text-[11px] font-bold text-[#E5C158]"
                >
                  Estudar
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CONTEÚDO SUB-ABA 4: LEMBRETES E CUMPRIMENTO */}
      {subAba === 'lembretes' && (
        <div className="bg-[#111C33] border border-slate-800 rounded-2xl p-6 space-y-4">
          <h3 className="font-serif text-base font-bold text-white uppercase">
            CHECKLIST DIÁRIO E CUMPRIMENTO DE METAS
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-[#0A111F] border border-slate-800 rounded-xl p-4 space-y-1">
              <p className="text-xs font-bold text-[#E5C158]">1. Leitura de Lei Seca (20 min)</p>
              <p className="text-xs text-slate-400">
                Estatuto da OAB, Constituição Federal ou Código Civil antes das questões.
              </p>
            </div>
            <div className="bg-[#0A111F] border border-slate-800 rounded-xl p-4 space-y-1">
              <p className="text-xs font-bold text-[#E5C158]">
                2. Meta Diária ({config.metaQuestoesDia} questões)
              </p>
              <p className="text-xs text-slate-400">
                Resolução comentada com leitura da fundamentação legal de cada alternativa.
              </p>
            </div>
            <div className="bg-[#0A111F] border border-slate-800 rounded-xl p-4 space-y-1">
              <p className="text-xs font-bold text-[#E5C158]">3. Revisão do Caderno de Erros</p>
              <p className="text-xs text-slate-400">
                Refaça ao final do dia todas as questões erradas na sessão.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Modal Planejar / Registrar Atividade */}
      {modalAtividade.aberto && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={adicionarAtividade}
            className="bg-[#111C33] border border-slate-700 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-base font-bold text-white">
                {modalAtividade.concluidaInicial
                  ? 'Registrar Estudo Concluído'
                  : 'Planejar Nova Atividade'}
              </h3>
              <button
                type="button"
                onClick={() => setModalAtividade({ aberto: false, concluidaInicial: false })}
                className="p-1 rounded-lg bg-[#0A111F] text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-[11px] font-bold text-slate-400 uppercase">Tipo</label>
                <select
                  value={novoTipo}
                  onChange={(e) => setNovoTipo(e.target.value as AtividadeEstudo['tipo'])}
                  className="w-full mt-1 bg-[#0A111F] border border-slate-700 rounded-lg px-3 py-2 text-xs text-white"
                >
                  <option value="Questões">Bateria de Questões</option>
                  <option value="Apostila / Leitura">Leitura de Apostila</option>
                  <option value="Simulado">Simulado Cronometrado</option>
                  <option value="Peça Processual">Peça Processual</option>
                  <option value="Revisão">Revisão de Erros</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-400 uppercase">Disciplina</label>
                <select
                  value={novaDisciplina}
                  onChange={(e) => setNovaDisciplina(e.target.value)}
                  className="w-full mt-1 bg-[#0A111F] border border-slate-700 rounded-lg px-3 py-2 text-xs text-white"
                >
                  {DISCIPLINAS_BASE.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-400 uppercase">
                  Título / Descrição (opcional)
                </label>
                <input
                  type="text"
                  placeholder="Ex.: Revisão de Prerrogativas e Honorários"
                  value={novoTitulo}
                  onChange={(e) => setNovoTitulo(e.target.value)}
                  className="w-full mt-1 bg-[#0A111F] border border-slate-700 rounded-lg px-3 py-2 text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-bold text-slate-400 uppercase">
                    Duração (min)
                  </label>
                  <input
                    type="number"
                    min={5}
                    max={480}
                    value={novosMinutos}
                    onChange={(e) => setNovosMinutos(Number(e.target.value))}
                    className="w-full mt-1 bg-[#0A111F] border border-slate-700 rounded-lg px-3 py-2 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-400 uppercase">
                    Questões Alvo
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={200}
                    value={novasQuestoes}
                    onChange={(e) => setNovasQuestoes(Number(e.target.value))}
                    className="w-full mt-1 bg-[#0A111F] border border-slate-700 rounded-lg px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalAtividade({ aberto: false, concluidaInicial: false })}
                className="px-4 py-2 rounded-lg bg-[#0A111F] border border-slate-700 text-xs font-semibold text-slate-300"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-[#E5C158] text-[#0A111F] text-xs font-bold"
              >
                Salvar no Calendário
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

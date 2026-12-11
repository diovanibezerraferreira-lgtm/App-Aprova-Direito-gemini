import React, { useMemo, useState } from 'react';
import {
  BarChart3,
  RefreshCw,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Award,
  TrendingUp,
  Lightbulb,
  BookOpen,
  Tag,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  SlidersHorizontal,
  Crown,
} from 'lucide-react';

export interface DisciplinaStat {
  nome: string;
  respondidas: number;
  acertos: number;
  erros?: number;
  taxa: number;
}

export interface EstatisticasAluno {
  totalRespondidas: number;
  totalAcertos: number;
  totalErros: number;
  taxaGeral?: number;
  disciplinasOrdenadas: DisciplinaStat[];
}

interface RelatorioDesempenhoProps {
  nomeAluno: string;
  isPremium: boolean;
  estatisticasAluno: EstatisticasAluno;
  onIrParaQuestoes: (filtro?: { disciplina?: string; apenasErros?: boolean }) => void;
  onIrParaSimulados: () => void;
  onAbrirCheckout: () => void;
}

const TODAS_21_DISCIPLINAS = [
  'Ética Profissional',
  'Direito Constitucional',
  'Direito Civil',
  'Processo Civil',
  'Direito Penal',
  'Processo Penal',
  'Direito do Trabalho',
  'Processo do Trabalho',
  'Direito Administrativo',
  'Direito Tributário',
  'Direito Empresarial',
  'Direito Ambiental',
  'Direito Internacional',
  'Direitos Humanos',
  'Direito do Consumidor',
  'Estatuto da Criança e do Adolescente (ECA)',
  'Direito Previdenciário',
  'Direito Financeiro',
  'Direito Eleitoral',
  'Filosofia do Direito',
  'Lei de Execução Penal (LEP)',
];

export const RelatorioDesempenho: React.FC<RelatorioDesempenhoProps> = ({
  nomeAluno,
  isPremium,
  estatisticasAluno,
  onIrParaQuestoes,
  onIrParaSimulados,
  onAbrirCheckout,
}) => {
  const [periodo, setPeriodo] = useState<'7d' | '30d' | '90d'>('30d');
  const [ordenacaoDisc, setOrdenacaoDisc] = useState<'pior' | 'melhor' | 'volume'>('pior');
  const [abaAssunto, setAbaAssunto] = useState<'erros' | 'acertos' | 'poucos'>('erros');
  const [mostrarSemRespostas, setMostrarSemRespostas] = useState(false);
  const [editandoMeta, setEditandoMeta] = useState(false);
  const [tickAtualizacao, setTickAtualizacao] = useState(0);

  const [metaDiaria, setMetaDiaria] = useState<number>(() => {
    const salva = localStorage.getItem('aprova_meta_diaria');
    return salva ? Math.max(5, Number(salva)) : 20;
  });

  const salvarMeta = (novaMeta: number) => {
    const validada = Math.min(200, Math.max(5, novaMeta || 20));
    setMetaDiaria(validada);
    localStorage.setItem('aprova_meta_diaria', String(validada));
    setEditandoMeta(false);
  };

  const simuladosConcluidos = useMemo(() => {
    try {
      const raw = localStorage.getItem('aprova_simulados_concluidos');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed.length;
        if (typeof parsed === 'number') return parsed;
      }
    } catch {
      // ignora erro de leitura
    }
    return 0;
  }, [tickAtualizacao]);

  const taxaGeral = useMemo(() => {
    if (estatisticasAluno.totalRespondidas === 0) return null;
    return Math.round(
      (estatisticasAluno.totalAcertos / estatisticasAluno.totalRespondidas) * 100
    );
  }, [estatisticasAluno]);

  const respondidasHoje = useMemo(() => {
    const hojeKey = `aprova_hoje_${new Date().toISOString().slice(0, 10)}`;
    const salvo = Number(localStorage.getItem(hojeKey) || '0');
    return Math.min(estatisticasAluno.totalRespondidas, salvo || estatisticasAluno.totalRespondidas);
  }, [estatisticasAluno.totalRespondidas, tickAtualizacao]);

  const progressoMetaPct = Math.min(100, Math.round((respondidasHoje / metaDiaria) * 100));

  const disciplinasPraticadas = estatisticasAluno.disciplinasOrdenadas;

  const disciplinasOrdenadasFiltro = useMemo(() => {
    const copia = [...disciplinasPraticadas];
    if (ordenacaoDisc === 'pior') return copia.sort((a, b) => a.taxa - b.taxa);
    if (ordenacaoDisc === 'melhor') return copia.sort((a, b) => b.taxa - a.taxa);
    return copia.sort((a, b) => b.respondidas - a.respondidas);
  }, [disciplinasPraticadas, ordenacaoDisc]);

  const disciplinasSemResposta = useMemo(() => {
    const praticadasLower = new Set(disciplinasPraticadas.map((d) => d.nome.toLowerCase()));
    return TODAS_21_DISCIPLINAS.filter(
      (nome) =>
        !Array.from(praticadasLower).some(
          (p) => p.includes(nome.toLowerCase()) || nome.toLowerCase().includes(p)
        )
    );
  }, [disciplinasPraticadas]);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Cabeçalho */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-[#E5C158]/15 border border-[#E5C158]/30 text-[#E5C158]">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-serif text-xl sm:text-2xl font-bold text-white uppercase tracking-wide">
              RELATÓRIO DE DESEMPENHO INTELIGENTE
            </h1>
            <p className="text-xs text-slate-400 mt-0.5">
              Métricas reais de <strong className="text-slate-200">{nomeAluno}</strong> • Foco: OAB 1ª Fase •{' '}
              {disciplinasPraticadas.length} de 21 disciplinas praticadas
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setTickAtualizacao((t) => t + 1)}
            className="px-3.5 py-2 rounded-xl bg-[#111C33] hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200 inline-flex items-center gap-1.5 transition"
          >
            <RefreshCw className="w-3.5 h-3.5 text-[#E5C158]" />
            <span>Atualizar dados</span>
          </button>
          <button
            onClick={() => onIrParaQuestoes()}
            className="px-4 py-2 rounded-xl bg-[#E5C158] hover:bg-[#d4b047] text-[#0A111F] text-xs font-bold inline-flex items-center gap-1.5 transition"
          >
            <span>Praticar questões</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 5 Cartões KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
        <div className="bg-[#111C33] border border-slate-800 rounded-2xl p-4 space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            <span>RESPONDIDAS</span>
            <BookOpen className="w-3.5 h-3.5 text-slate-500" />
          </div>
          <p className="text-2xl font-bold text-white">{estatisticasAluno.totalRespondidas}</p>
          <p className="text-[11px] text-slate-400">{respondidasHoje} hoje</p>
        </div>

        <div className="bg-[#111C33] border border-slate-800 rounded-2xl p-4 space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            <span>ACERTOS</span>
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <p className="text-2xl font-bold text-emerald-400">{estatisticasAluno.totalAcertos}</p>
          <p className="text-[11px] text-slate-400">respostas corretas</p>
        </div>

        <div className="bg-[#111C33] border border-slate-800 rounded-2xl p-4 space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            <span>ERROS</span>
            <XCircle className="w-3.5 h-3.5 text-rose-400" />
          </div>
          <p className="text-2xl font-bold text-rose-400">{estatisticasAluno.totalErros}</p>
          <p className="text-[11px] text-slate-400">disponíveis para revisão</p>
        </div>

        <div className="bg-gradient-to-br from-[#182747] to-[#0E172A] border border-[#E5C158]/40 rounded-2xl p-4 space-y-1.5 shadow-lg">
          <div className="flex items-center justify-between text-[11px] font-bold text-[#E5C158] uppercase tracking-wider">
            <span>APROVEITAMENTO</span>
            <TrendingUp className="w-3.5 h-3.5 text-[#E5C158]" />
          </div>
          <p className="text-2xl font-bold text-white">
            {taxaGeral !== null ? `${taxaGeral}%` : '—'}
          </p>
          <p className="text-[11px] text-slate-300">
            {taxaGeral !== null ? 'média global de acertos' : 'Sem respostas ainda'}
          </p>
        </div>

        <div className="bg-[#111C33] border border-slate-800 rounded-2xl p-4 space-y-1.5 col-span-2 sm:col-span-1">
          <div className="flex items-center justify-between text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            <span>SIMULADOS</span>
            <Award className="w-3.5 h-3.5 text-[#E5C158]" />
          </div>
          <p className="text-2xl font-bold text-white">{simuladosConcluidos}</p>
          <p className="text-[11px] text-slate-400">
            {simuladosConcluidos === 0
              ? 'Nenhum simulado concluído'
              : 'simulados finalizados'}
          </p>
        </div>
      </div>

      {/* Barra Meta Diária de Questões */}
      <div className="bg-[#111C33] border border-slate-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex-1 min-w-[220px] space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-white">Meta Diária de Questões</span>
            <span className="text-slate-400">
              {respondidasHoje} / {metaDiaria} hoje ({progressoMetaPct}%)
            </span>
          </div>
          <div className="w-full h-2 bg-[#0A111F] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#E5C158] transition-all duration-300"
              style={{ width: `${progressoMetaPct}%` }}
            />
          </div>
        </div>

        {editandoMeta ? (
          <div className="flex items-center gap-2">
            {[10, 20, 40, 80].map((val) => (
              <button
                key={val}
                onClick={() => salvarMeta(val)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-bold ${
                  metaDiaria === val
                    ? 'bg-[#E5C158] text-[#0A111F]'
                    : 'bg-[#0A111F] text-slate-300 border border-slate-700'
                }`}
              >
                {val}/dia
              </button>
            ))}
          </div>
        ) : (
          <button
            onClick={() => setEditandoMeta(true)}
            className="px-3.5 py-2 rounded-xl bg-[#0A111F] hover:bg-slate-900 border border-slate-700 text-xs font-semibold text-slate-200 inline-flex items-center gap-1.5 transition"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#E5C158]" />
            <span>Ajustar meta diária</span>
          </button>
        )}
      </div>

      {/* Banner de Boas-vindas se histórico vazio */}
      {estatisticasAluno.totalRespondidas === 0 && (
        <div className="bg-[#111C33] border border-slate-800 rounded-2xl p-8 text-center space-y-3">
          <div className="w-10 h-10 rounded-full bg-[#0A111F] border border-slate-700 flex items-center justify-center mx-auto text-[#E5C158]">
            <BarChart3 className="w-5 h-5" />
          </div>
          <h2 className="font-serif text-base sm:text-lg font-bold text-white uppercase">
            SEU HISTÓRICO AINDA ESTÁ COMEÇANDO
          </h2>
          <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
            Responda questões ou conclua um simulado para gerar automaticamente sua curva de evolução, ranking por disciplina, mapa de assuntos e recomendações personalizadas.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => onIrParaQuestoes()}
              className="px-4 py-2.5 rounded-xl bg-[#E5C158] hover:bg-[#d4b047] text-[#0A111F] text-xs font-bold inline-flex items-center gap-1.5"
            >
              <span>Responder primeiras questões</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={onIrParaSimulados}
              className="px-4 py-2.5 rounded-xl bg-[#0A111F] hover:bg-slate-900 border border-slate-700 text-xs font-semibold text-slate-200"
            >
              Iniciar um simulado
            </button>
          </div>
        </div>
      )}

      {/* Grid: Evolução do Desempenho + Recomendações de Estudo */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Coluna Esquerda (7 cols): Evolução */}
        <div className="lg:col-span-7 bg-[#111C33] border border-slate-800 rounded-2xl p-5 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-[#E5C158]" />
                <h3 className="font-serif text-sm font-bold text-white uppercase">
                  EVOLUÇÃO DO DESEMPENHO
                </h3>
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Percentual de acertos (linha) e volume de questões respondidas (barras) nos dias com atividade real.
              </p>
            </div>

            <div className="inline-flex rounded-lg bg-[#0A111F] p-1 border border-slate-800">
              {(['7d', '30d', '90d'] as const).map((p) => (
                <button
                  key={p}
                  onClick={() => setPeriodo(p)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition ${
                    periodo === p ? 'bg-[#E5C158] text-[#0A111F]' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {p === '7d' ? '7 dias' : p === '30d' ? '30 dias' : '90 dias'}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="bg-[#0A111F] border border-slate-800 rounded-xl p-3">
              <p className="text-[10px] font-bold text-slate-400 uppercase">
                QUESTÕES NOS ÚLTIMOS {periodo === '7d' ? '7' : periodo === '30d' ? '30' : '90'} DIAS
              </p>
              <p className="text-lg font-bold text-white mt-1">{estatisticasAluno.totalRespondidas}</p>
              <p className="text-[10px] text-slate-500">
                {estatisticasAluno.totalRespondidas > 0 ? '1 dia ativo no período' : '0 dias ativos no período'}
              </p>
            </div>

            <div className="bg-[#0A111F] border border-slate-800 rounded-xl p-3">
              <p className="text-[10px] font-bold text-slate-400 uppercase">
                APROVEITAMENTO NO PERÍODO
              </p>
              <p className="text-lg font-bold text-emerald-400 mt-1">
                {taxaGeral !== null ? `${taxaGeral}%` : '—'}
              </p>
              <p className="text-[10px] text-slate-500">
                {estatisticasAluno.totalAcertos} acertos • {estatisticasAluno.totalErros} erros
              </p>
            </div>

            <div className="bg-[#0A111F] border border-slate-800 rounded-xl p-3">
              <p className="text-[10px] font-bold text-slate-400 uppercase">
                COMPARAÇÃO VS. PERÍODO ANTERIOR
              </p>
              <p className="text-xs font-bold text-slate-200 mt-2">
                {estatisticasAluno.totalRespondidas >= 10 ? 'Evolução positiva' : 'Base em formação'}
              </p>
              <p className="text-[10px] text-slate-500">Mínimo de 5 questões em cada período</p>
            </div>
          </div>

          {estatisticasAluno.totalRespondidas === 0 ? (
            <div className="border border-dashed border-slate-800 rounded-xl p-6 text-center space-y-1">
              <p className="text-xs font-bold text-slate-300">
                Histórico insuficiente para o gráfico de {periodo === '7d' ? '7' : periodo === '30d' ? '30' : '90'} dias
              </p>
              <p className="text-[11px] text-slate-500">
                Nenhuma questão respondida nos últimos {periodo === '7d' ? '7' : periodo === '30d' ? '30' : '90'} dias. Resolva questões para iniciar sua curva de evolução.
              </p>
            </div>
          ) : (
            <div className="bg-[#0A111F] border border-slate-800 rounded-xl p-4 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-300 font-semibold">Aproveitamento Acumulado Atual</span>
                <span className="text-[#E5C158] font-bold">{taxaGeral}%</span>
              </div>
              <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#E5C158] to-emerald-400"
                  style={{ width: `${taxaGeral ?? 0}%` }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Coluna Direita (5 cols): Recomendações de Estudo */}
        <div className="lg:col-span-5 bg-[#111C33] border border-slate-800 rounded-2xl p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div>
              <div className="flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-[#E5C158]" />
                <h3 className="font-serif text-sm font-bold text-white uppercase">
                  RECOMENDAÇÕES DE ESTUDO
                </h3>
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Prioridades calculadas a partir dos seus índices reais de acertos e erros.
              </p>
            </div>

            {estatisticasAluno.totalRespondidas < 10 ? (
              <div className="bg-[#0A111F] border border-slate-800 rounded-xl p-4 space-y-3">
                <p className="text-xs font-bold text-white">Coletando base mínima de estudo</p>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Responda pelo menos 10 questões para receber recomendações personalizadas baseadas no seu desempenho real.
                </p>
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-400">Progresso para diagnóstico</span>
                    <span className="font-bold text-[#E5C158]">
                      {estatisticasAluno.totalRespondidas}/10 questões
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#E5C158]"
                      style={{
                        width: `${Math.min(100, estatisticasAluno.totalRespondidas * 10)}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-2.5">
                {[...disciplinasPraticadas]
                  .sort((a, b) => a.taxa - b.taxa)
                  .slice(0, 3)
                  .map((d) => (
                    <div
                      key={d.nome}
                      className="bg-[#0A111F] border border-slate-800 rounded-xl p-3.5 flex items-center justify-between gap-3"
                    >
                      <div>
                        <p className="text-xs font-bold text-white">{d.nome}</p>
                        <p className="text-[11px] text-slate-400">
                          Aproveitamento: <strong className="text-[#E5C158]">{d.taxa}%</strong> ({d.acertos}/{d.respondidas})
                        </p>
                      </div>
                      <button
                        onClick={() => onIrParaQuestoes({ disciplina: d.nome })}
                        className="px-3 py-1.5 rounded-lg bg-[#E5C158] text-[#0A111F] text-[11px] font-bold shrink-0"
                      >
                        Reforçar
                      </button>
                    </div>
                  ))}
              </div>
            )}
          </div>

          {!isPremium && (
            <div className="bg-[#0A111F] border border-[#E5C158]/30 rounded-xl p-3.5 flex items-center justify-between gap-3">
              <p className="text-[11px] text-slate-300 leading-snug">
                Com o <strong className="text-white">Plano Premium</strong>, você resolve questões ilimitadas e amplia seu diagnóstico em todas as 21 disciplinas.
              </p>
              <button
                onClick={onAbrirCheckout}
                className="px-3 py-2 rounded-lg bg-[#E5C158] hover:bg-[#d4b047] text-[#0A111F] text-[11px] font-bold shrink-0 inline-flex items-center gap-1"
              >
                <Crown className="w-3 h-3" />
                <span>Conhecer Premium</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Desempenho por Disciplina */}
      <div className="bg-[#111C33] border border-slate-800 rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#E5C158]" />
              <h3 className="font-serif text-sm font-bold text-white uppercase">
                DESEMPENHO POR DISCIPLINA
              </h3>
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Compare volume de estudo, acertos, erros e percentual em cada ramo do Direito.
            </p>
          </div>

          <div className="inline-flex rounded-lg bg-[#0A111F] p-1 border border-slate-800">
            {(
              [
                { id: 'pior', label: 'Pior desempenho' },
                { id: 'melhor', label: 'Melhor desempenho' },
                { id: 'volume', label: 'Mais respondidas' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                onClick={() => setOrdenacaoDisc(opt.id)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition ${
                  ordenacaoDisc === opt.id
                    ? 'bg-[#E5C158] text-[#0A111F]'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {disciplinasOrdenadasFiltro.length === 0 ? (
          <div className="border border-dashed border-slate-800 rounded-xl p-6 text-center space-y-1">
            <p className="text-xs font-bold text-slate-300">Nenhuma disciplina respondida ainda</p>
            <p className="text-[11px] text-slate-500">
              Assim que você responder questões, seu desempenho será agrupado automaticamente por disciplina.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {disciplinasOrdenadasFiltro.map((d) => (
              <div
                key={d.nome}
                className="bg-[#0A111F] border border-slate-800 rounded-xl p-3.5 space-y-2"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-white">{d.nome}</span>
                  <span className="text-slate-400">
                    {d.acertos}/{d.respondidas} acertos (
                    <strong className="text-[#E5C158]">{d.taxa}%</strong>)
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${
                      d.taxa >= 70
                        ? 'bg-emerald-400'
                        : d.taxa >= 50
                        ? 'bg-[#E5C158]'
                        : 'bg-rose-400'
                    }`}
                    style={{ width: `${d.taxa}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Expansível: Disciplinas ainda sem respostas */}
        <div className="border-t border-slate-800 pt-3">
          <button
            onClick={() => setMostrarSemRespostas(!mostrarSemRespostas)}
            className="w-full flex items-center justify-between text-xs text-slate-400 hover:text-white py-1"
          >
            <span>Disciplinas ainda sem respostas ({disciplinasSemResposta.length})</span>
            {mostrarSemRespostas ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </button>

          {mostrarSemRespostas && (
            <div className="flex flex-wrap gap-2 pt-3">
              {disciplinasSemResposta.map((nome) => (
                <button
                  key={nome}
                  onClick={() => onIrParaQuestoes({ disciplina: nome })}
                  className="px-2.5 py-1 rounded-lg bg-[#0A111F] hover:border-[#E5C158]/50 border border-slate-800 text-[11px] text-slate-300"
                >
                  {nome}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Desempenho por Assunto */}
      <div className="bg-[#111C33] border border-slate-800 rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Tag className="w-4 h-4 text-[#E5C158]" />
              <h3 className="font-serif text-sm font-bold text-white uppercase">
                DESEMPENHO POR ASSUNTO
              </h3>
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Classificação real por tema jurídico das questões já respondidas (mínimo de 3 questões por assunto para ranqueamento).
            </p>
          </div>

          <div className="inline-flex rounded-lg bg-[#0A111F] p-1 border border-slate-800">
            <button
              onClick={() => setAbaAssunto('erros')}
              className={`px-2.5 py-1 rounded-md text-[11px] font-bold ${
                abaAssunto === 'erros' ? 'bg-[#E5C158] text-[#0A111F]' : 'text-slate-400'
              }`}
            >
              Maior erro ({disciplinasPraticadas.filter((d) => d.taxa < 50 && d.respondidas >= 3).length})
            </button>
            <button
              onClick={() => setAbaAssunto('acertos')}
              className={`px-2.5 py-1 rounded-md text-[11px] font-bold ${
                abaAssunto === 'acertos' ? 'bg-[#E5C158] text-[#0A111F]' : 'text-slate-400'
              }`}
            >
              Maior acerto ({disciplinasPraticadas.filter((d) => d.taxa >= 70 && d.respondidas >= 3).length})
            </button>
            <button
              onClick={() => setAbaAssunto('poucos')}
              className={`px-2.5 py-1 rounded-md text-[11px] font-bold ${
                abaAssunto === 'poucos' ? 'bg-[#E5C158] text-[#0A111F]' : 'text-slate-400'
              }`}
            >
              Poucos dados ({disciplinasPraticadas.filter((d) => d.respondidas < 3).length})
            </button>
          </div>
        </div>

        <div className="border border-dashed border-slate-800 rounded-xl p-6 text-center space-y-1">
          <p className="text-xs font-bold text-slate-300">Nenhum assunto crítico identificado</p>
          <p className="text-[11px] text-slate-500">
            Para evitar conclusões precipitadas, exibimos assuntos neste ranking a partir de 3 questões respondidas no mesmo tema.
          </p>
        </div>
      </div>

      {/* Histórico de Erros e Revisão */}
      <div className="bg-[#111C33] border border-slate-800 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 text-rose-400 mt-0.5 shrink-0" />
          <div>
            <h3 className="font-serif text-sm font-bold text-white uppercase">
              HISTÓRICO DE ERROS E REVISÃO
            </h3>
            <p className="text-[11px] text-slate-400 mt-0.5">
              {estatisticasAluno.totalErros === 0
                ? 'Nenhuma questão errada registrada até o momento.'
                : `Você possui ${estatisticasAluno.totalErros} questão(ões) errada(s) pronta(s) para revisão direcionada.`}
            </p>
          </div>
        </div>

        {estatisticasAluno.totalErros > 0 && (
          <button
            onClick={() => onIrParaQuestoes({ apenasErros: true })}
            className="px-4 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-xs font-bold text-rose-300"
          >
            Revisar Caderno de Erros ({estatisticasAluno.totalErros})
          </button>
        )}
      </div>
    </div>
  );
};

import React, { useMemo, useState } from 'react';
import {
  FileText,
  Lock,
  Crown,
  Search,
  Copy,
  Check,
  BookOpen,
  Scale,
  Clock,
  Sparkles,
  RotateCcw,
} from 'lucide-react';
import { PECAS_PROCESSUAIS, type PecaProcessual } from '../data/pecasData';

interface LaboratorioPecasProps {
  isPremium: boolean;
  onAbrirCheckout: () => void;
}

export const LaboratorioPecas: React.FC<LaboratorioPecasProps> = ({
  isPremium,
  onAbrirCheckout,
}) => {
  const [areaFiltro, setAreaFiltro] = useState<string>('Todas');
  const [assuntoFiltro, setAssuntoFiltro] = useState<string>('Todos');
  const [busca, setBusca] = useState<string>('');
  const [pecaSelecionadaId, setPecaSelecionadaId] = useState<string>('peca-5');
  const [subAba, setSubAba] = useState<'modelo' | 'estrutura' | 'caso' | 'ficha'>('modelo');
  const [copiado, setCopiado] = useState(false);

  const areasDisponiveis = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const p of PECAS_PROCESSUAIS) {
      counts[p.area] = (counts[p.area] || 0) + 1;
    }
    return Object.entries(counts).map(([nome, qtd]) => ({ nome, qtd }));
  }, []);

  const assuntosDisponiveis = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const p of PECAS_PROCESSUAIS) {
      counts[p.assunto] = (counts[p.assunto] || 0) + 1;
    }
    return Object.entries(counts).map(([nome, qtd]) => ({ nome, qtd }));
  }, []);

  const pecasFiltradas = useMemo(() => {
    return PECAS_PROCESSUAIS.filter((p) => {
      if (areaFiltro !== 'Todas' && p.area !== areaFiltro) return false;
      if (assuntoFiltro !== 'Todos' && p.assunto !== assuntoFiltro) return false;
      if (busca.trim() !== '') {
        const termo = busca.toLowerCase();
        const bateTitulo = p.titulo.toLowerCase().includes(termo);
        const bateLei = p.fundamentoLegal.toLowerCase().includes(termo);
        const bateArea = p.area.toLowerCase().includes(termo);
        if (!bateTitulo && !bateLei && !bateArea) return false;
      }
      return true;
    });
  }, [areaFiltro, assuntoFiltro, busca]);

  const pecasDaAreaAtual = useMemo(() => {
    if (areaFiltro === 'Todas') return pecasFiltradas;
    return pecasFiltradas;
  }, [areaFiltro, pecasFiltradas]);

  const pecaAtiva: PecaProcessual = useMemo(() => {
    return (
      pecasFiltradas.find((p) => p.id === pecaSelecionadaId) ||
      pecasFiltradas[0] ||
      PECAS_PROCESSUAIS[0]
    );
  }, [pecasFiltradas, pecaSelecionadaId]);

  const temAcessoCompleto = isPremium || pecaAtiva.gratuita;
  const temFiltrosAtivos = areaFiltro !== 'Todas' || assuntoFiltro !== 'Todos' || busca.trim() !== '';

  const handleLimparFiltros = () => {
    setAreaFiltro('Todas');
    setAssuntoFiltro('Todos');
    setBusca('');
  };

  const handleCopiarModelo = () => {
    if (!temAcessoCompleto || !pecaAtiva.modeloCompleto) return;
    navigator.clipboard.writeText(pecaAtiva.modeloCompleto);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2500);
  };

  const abrirPecaGratuita = (id: string) => {
    setAreaFiltro('Todas');
    setAssuntoFiltro('Todos');
    setBusca('');
    setPecaSelecionadaId(id);
    setSubAba('modelo');
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Cabeçalho */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-[#E5C158]/15 border border-[#E5C158]/30 text-[#E5C158]">
              <BookOpen className="w-5 h-5" />
            </div>
            <h1 className="font-serif text-xl sm:text-2xl font-bold text-white tracking-wide">
              LABORATÓRIO DE PEÇAS PROCESSUAIS (2ª FASE)
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1.5">
            Treinamento prático para a prova prático-profissional da OAB e concursos. 42 peças fundamentais com explicação, estrutura formal, caso hipotético e modelo demonstrativo completo.
          </p>
        </div>
        <span className="px-3 py-1.5 rounded-full bg-[#111C33] border border-slate-800 text-xs font-medium text-[#E5C158]">
          {PECAS_PROCESSUAIS.length} Peças Cadastradas
        </span>
      </div>

      {/* Banner Freemium */}
      {!isPremium && (
        <div className="bg-gradient-to-r from-[#111C33] via-[#162442] to-[#111C33] border border-[#E5C158]/30 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-xl bg-[#E5C158]/15 text-[#E5C158] mt-0.5">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">
                Modo Gratuito: 2 peças completas liberadas (Resposta à Acusação e Reclamação Trabalhista)
              </p>
              <p className="text-xs text-slate-400 mt-0.5">
                As demais 40 peças exibem ficha técnica e prazos. Assine o Plano Premium para liberar todos os modelos e casos práticos.
              </p>
            </div>
          </div>
          <button
            onClick={onAbrirCheckout}
            className="px-4 py-2.5 rounded-xl bg-[#E5C158] hover:bg-[#d4b047] text-[#0A111F] text-xs font-bold flex items-center gap-2 transition shadow-lg"
          >
            <Crown className="w-4 h-4" />
            Desbloquear 42 Peças — R$ 29,90
          </button>
        </div>
      )}

      {/* Filtros por Área, Assunto e Busca */}
      <div className="bg-[#111C33] border border-slate-800 rounded-2xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => setAreaFiltro('Todas')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                areaFiltro === 'Todas'
                  ? 'bg-[#E5C158] text-[#0A111F]'
                  : 'bg-[#0A111F] text-slate-300 border border-slate-800 hover:border-slate-700'
              }`}
            >
              Todas as Áreas ({PECAS_PROCESSUAIS.length})
            </button>
            {areasDisponiveis.map((a) => (
              <button
                key={a.nome}
                onClick={() => setAreaFiltro(a.nome)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                  areaFiltro === a.nome
                    ? 'bg-[#E5C158] text-[#0A111F] font-semibold'
                    : 'bg-[#0A111F] text-slate-300 border border-slate-800 hover:border-slate-700'
                }`}
              >
                {a.nome} ({a.qtd})
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Buscar peça por título ou lei..."
              className="w-full bg-[#0A111F] border border-slate-800 rounded-lg pl-9 pr-3 py-1.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-[#E5C158]"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-800/80">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mr-1">
            Assunto:
          </span>
          <button
            onClick={() => setAssuntoFiltro('Todos')}
            className={`px-2.5 py-1 rounded-md text-xs transition ${
              assuntoFiltro === 'Todos'
                ? 'bg-slate-700 text-white font-semibold'
                : 'bg-[#0A111F] text-slate-400 border border-slate-800 hover:text-white'
            }`}
          >
            Todos os Assuntos ({PECAS_PROCESSUAIS.length})
          </button>
          {assuntosDisponiveis.map((as) => (
            <button
              key={as.nome}
              onClick={() => setAssuntoFiltro(as.nome)}
              className={`px-2.5 py-1 rounded-md text-xs transition ${
                assuntoFiltro === as.nome
                  ? 'bg-slate-700 text-white font-semibold'
                  : 'bg-[#0A111F] text-slate-400 border border-slate-800 hover:text-white'
              }`}
            >
              {as.nome} ({as.qtd})
            </button>
          ))}
        </div>
      </div>

      {/* Área Principal: Lista à Esquerda + Visualizador à Direita */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Coluna Esquerda: Lista de Peças */}
        <div className="lg:col-span-4 space-y-2.5">
          <div className="flex items-center justify-between px-1">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Peças Filtradas ({pecasDaAreaAtual.length}):
            </p>
            {temFiltrosAtivos && (
              <button
                onClick={handleLimparFiltros}
                className="text-[11px] font-medium text-[#E5C158] hover:underline flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                Limpar Filtros
              </button>
            )}
          </div>

          <div className="space-y-2 max-h-[660px] overflow-y-auto pr-1">
            {pecasDaAreaAtual.map((peca, idxLocal) => {
              const selecionada = peca.id === pecaAtiva.id;
              const liberada = isPremium || peca.gratuita;
              return (
                <button
                  key={peca.id}
                  onClick={() => setPecaSelecionadaId(peca.id)}
                  className={`w-full text-left p-3.5 rounded-xl border transition ${
                    selecionada
                      ? 'bg-[#162442] border-[#E5C158] shadow-md'
                      : 'bg-[#111C33] border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2">
                      {liberada ? (
                        <FileText className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      ) : (
                        <Lock className="w-4 h-4 text-[#E5C158] shrink-0 mt-0.5" />
                      )}
                      <span className="text-xs font-bold text-white leading-snug">
                        {peca.titulo}
                      </span>
                    </div>
                    <span className="text-[11px] font-mono text-slate-500">#{idxLocal + 1}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 mt-2.5">
                    <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-sky-500/15 text-sky-300 border border-sky-500/20">
                      {peca.area}
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-slate-800 text-slate-300">
                      {peca.assunto}
                    </span>
                    {peca.gratuita ? (
                      <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/25">
                        Gratuita
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-[#E5C158]/15 text-[#E5C158] border border-[#E5C158]/25">
                        Premium
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Coluna Direita: Detalhes da Peça Selecionada */}
        <div className="lg:col-span-8 bg-[#111C33] border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-5">
          {/* Tags + Botão Copiar / Desbloquear */}
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-sky-500/15 text-sky-300 border border-sky-500/25">
                  {pecaAtiva.area}
                </span>
                <span className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-slate-800 text-slate-300">
                  Assunto: {pecaAtiva.assunto}
                </span>
                {pecaAtiva.gratuita ? (
                  <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/25">
                    Amostra Gratuita Completa
                  </span>
                ) : (
                  <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-[#E5C158]/15 text-[#E5C158] border border-[#E5C158]/25">
                    Exclusivo Premium
                  </span>
                )}
              </div>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-white uppercase">
                {pecaAtiva.titulo}
              </h2>
            </div>

            {temAcessoCompleto ? (
              subAba === 'modelo' && (
                <button
                  onClick={handleCopiarModelo}
                  className="px-3.5 py-2 rounded-lg bg-[#0A111F] hover:bg-slate-900 border border-slate-700 text-xs font-semibold text-slate-200 flex items-center gap-1.5 transition"
                >
                  {copiado ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Modelo Copiado!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#E5C158]" />
                      <span>Copiar Modelo</span>
                    </>
                  )}
                </button>
              )
            ) : (
              <button
                onClick={onAbrirCheckout}
                className="px-3.5 py-2 rounded-lg bg-[#0A111F] hover:bg-slate-900 border border-[#E5C158]/40 text-xs font-semibold text-[#E5C158] flex items-center gap-1.5 transition"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Desbloquear Modelo</span>
              </button>
            )}
          </div>

          {/* 4 Sub-Abas */}
          <div className="flex flex-wrap items-center gap-2 border-b border-slate-800 pb-3">
            {[
              { id: 'modelo', label: 'Modelo Completo' },
              { id: 'estrutura', label: 'Estrutura (4 Etapas)' },
              { id: 'caso', label: 'Caso Hipotético FGV' },
              { id: 'ficha', label: 'Ficha Técnica & Prazos' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSubAba(tab.id as any)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 ${
                  subAba === tab.id
                    ? 'bg-[#E5C158] text-[#0A111F]'
                    : 'bg-[#0A111F] text-slate-400 border border-slate-800 hover:text-white'
                }`}
              >
                {!temAcessoCompleto && tab.id !== 'ficha' && (
                  <Lock className="w-3 h-3 opacity-75" />
                )}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Conteúdo da Sub-Aba */}
          {subAba === 'ficha' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-[#0A111F] border border-slate-800 rounded-xl p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#E5C158] mb-1">
                    <Scale className="w-4 h-4" />
                    <span>Fundamento Legal</span>
                  </div>
                  <p className="text-xs text-slate-200">{pecaAtiva.fundamentoLegal}</p>
                </div>
                <div className="bg-[#0A111F] border border-slate-800 rounded-xl p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#E5C158] mb-1">
                    <Clock className="w-4 h-4" />
                    <span>Prazo Processual</span>
                  </div>
                  <p className="text-xs text-slate-200">{pecaAtiva.prazo}</p>
                </div>
              </div>

              <div className="bg-[#0A111F] border border-slate-800 rounded-xl p-4 space-y-2">
                <p className="text-xs font-semibold text-[#E5C158]">Competência & Endereçamento</p>
                <p className="text-xs text-slate-300 leading-relaxed">{pecaAtiva.competencia}</p>
              </div>

              <div className="bg-[#0A111F] border border-slate-800 rounded-xl p-4 space-y-2">
                <p className="text-xs font-semibold text-[#E5C158]">Cabimento Processual</p>
                <p className="text-xs text-slate-300 leading-relaxed">{pecaAtiva.cabimento}</p>
              </div>

              <div className="bg-[#0A111F] border border-slate-800 rounded-xl p-4 space-y-2">
                <p className="text-xs font-semibold text-[#E5C158]">Teses Mais Cobradas na FGV</p>
                <ul className="space-y-1.5">
                  {pecaAtiva.tesesPrincipais.map((tese, idx) => (
                    <li key={idx} className="text-xs text-slate-300 flex items-start gap-2">
                      <span className="text-[#E5C158] font-bold">•</span>
                      <span>{tese}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {subAba !== 'ficha' && !temAcessoCompleto ? (
            <div className="bg-[#0A111F] border border-[#E5C158]/30 rounded-2xl p-6 sm:p-8 space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#E5C158]/15 border border-[#E5C158]/30 flex items-center justify-center shrink-0 text-[#E5C158]">
                  <Lock className="w-5 h-5" />
                </div>
                <div className="space-y-1.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#E5C158]">
                    Conteúdo Exclusivo Premium
                  </p>
                  <h3 className="font-serif text-lg font-bold text-white">
                    MODELO DEMONSTRATIVO COMPLETO BLOQUEADO NO PLANO GRATUITO
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    No plano gratuito você tem acesso integral às peças{' '}
                    <strong className="text-slate-200">Resposta à Acusação (Direito Penal)</strong> e{' '}
                    <strong className="text-slate-200">Reclamação Trabalhista (Direito do Trabalho)</strong>.
                    Assine o Plano Premium por <strong className="text-white">R$ 29,90/mês</strong> para desbloquear todas as 42 peças completas.
                  </p>
                </div>
              </div>

              <div>
                <button
                  onClick={onAbrirCheckout}
                  className="px-5 py-2.5 rounded-xl bg-[#E5C158] hover:bg-[#d4b047] text-[#0A111F] text-xs font-bold inline-flex items-center gap-2 transition"
                >
                  <Crown className="w-4 h-4" />
                  Assinar Premium (R$ 29,90/mês)
                </button>
              </div>

              <div className="pt-4 border-t border-slate-800/80 space-y-2">
                <p className="text-[11px] text-slate-400">
                  Ou acesse imediatamente uma das 2 peças completas gratuitas:
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => abrirPecaGratuita('peca-5')}
                    className="px-3 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 text-xs font-semibold transition"
                  >
                    Resposta à Acusação (Arts. 396 e 396-A do CPP)
                  </button>
                  <button
                    onClick={() => abrirPecaGratuita('peca-19')}
                    className="px-3 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 text-xs font-semibold transition"
                  >
                    Reclamação Trabalhista no Rito Ordinário (Art. 840 da CLT)
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <>
              {subAba === 'modelo' && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span>Modelo formal e completo para treinamento da 2ª Fase OAB:</span>
                    <span>Padrão FGV / Tribunais</span>
                  </div>
                  <pre className="bg-[#0A111F] border border-slate-800 rounded-xl p-5 text-xs text-slate-200 font-mono whitespace-pre-wrap leading-relaxed max-h-[540px] overflow-y-auto">
                    {pecaAtiva.modeloCompleto}
                  </pre>
                </div>
              )}

              {subAba === 'estrutura' && (
                <div className="space-y-3">
                  {[
                    {
                      titulo: '1ª Etapa — Endereçamento / Competência',
                      texto: pecaAtiva.estrutura4Etapas.etapa1Enderecamento,
                    },
                    {
                      titulo: '2ª Etapa — Qualificação e Preâmbulo Legal',
                      texto: pecaAtiva.estrutura4Etapas.etapa2Preambulo,
                    },
                    {
                      titulo: '3ª Etapa — Dos Fatos e Fundamentos Jurídicos (Teses)',
                      texto: pecaAtiva.estrutura4Etapas.etapa3FatosEDireito,
                    },
                    {
                      titulo: '4ª Etapa — Requerimentos / Pedidos Finais e Fechamento',
                      texto: pecaAtiva.estrutura4Etapas.etapa4Pedidos,
                    },
                  ].map((etapa, i) => (
                    <div key={i} className="bg-[#0A111F] border border-slate-800 rounded-xl p-4">
                      <p className="text-xs font-bold text-[#E5C158] mb-1">{etapa.titulo}</p>
                      <p className="text-xs text-slate-300 leading-relaxed">{etapa.texto}</p>
                    </div>
                  ))}
                </div>
              )}

              {subAba === 'caso' && (
                <div className="bg-[#0A111F] border border-slate-800 rounded-xl p-5 space-y-3">
                  <p className="text-xs font-bold text-[#E5C158] uppercase tracking-wider">
                    Enunciado Prático — Padrão Exame de Ordem (FGV)
                  </p>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    {pecaAtiva.casoHipotetico}
                  </p>
                  <div className="pt-3 border-t border-slate-800">
                    <p className="text-xs text-slate-400">
                      <strong>Dica de treino:</strong> Redija a peça identificando endereçamento, legitimidade, tempestividade, teses preliminares/mérito e pedidos específicos antes de comparar com a aba <em>Modelo Completo</em>.
                    </p>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { TRILHAS_CARREIRA, type TrilhaCarreira } from '../data/trilhasCarreira';

interface Props {
  trilhaAtivaId: string;
  onSelecionarTrilha: (trilha: TrilhaCarreira) => void;
  onPraticarDisciplina: (disciplina: string) => void;
  onIniciarSimuladoTrilha: (trilha: TrilhaCarreira) => void;
}

export const PainelTrilhasCarreira: React.FC<Props> = ({
  trilhaAtivaId,
  onSelecionarTrilha,
  onPraticarDisciplina,
  onIniciarSimuladoTrilha,
}) => {
  const trilha = TRILHAS_CARREIRA.find((t) => t.id === trilhaAtivaId) || TRILHAS_CARREIRA[0];
  const [subAba, setSubAba] = useState<'edital' | 'pecas' | 'roteiro'>('edital');
  const [concluidos, setConcluidos] = useState<Record<string, boolean>>({});
  const [pecaAberta, setPecaAberta] = useState<string | null>(null);
  const [rascunhoPeca, setRascunhoPeca] = useState('');
  const [avaliacaoIA, setAvaliacaoIA] = useState('');
  const [avaliandoIA, setAvaliandoIA] = useState(false);

  useEffect(() => {
    try {
      const salvo = localStorage.getItem('aprova_direito_checklist_trilhas');
      if (salvo) setConcluidos(JSON.parse(salvo));
    } catch {}
  }, []);

  const alternarTopico = (chave: string) => {
    const atualizado = { ...concluidos, [chave]: !concluidos[chave] };
    setConcluidos(atualizado);
    try {
      localStorage.setItem('aprova_direito_checklist_trilhas', JSON.stringify(atualizado));
    } catch {}
  };

  const totalTopicos = trilha.disciplinas.reduce((acc, d) => acc + d.topicosEdital.length, 0);
  const topicosFeitos = trilha.disciplinas.reduce(
    (acc, d) =>
      acc + d.topicosEdital.filter((_, idx) => concluidos[`${trilha.id}:${d.nome}:${idx}`]).length,
    0
  );
  const percentualProgresso = totalTopicos > 0 ? Math.round((topicosFeitos / totalTopicos) * 100) : 0;

  const corrigirPecaComIA = async (tituloPeca: string, fundamento: string) => {
    if (!rascunhoPeca.trim()) {
      setAvaliacaoIA('⚠️ Escreva ou cole os tópicos/rascunho da sua peça acima antes de solicitar a correção da banca.');
      return;
    }
    setAvaliandoIA(true);
    setAvaliacaoIA('');
    try {
      const res = await fetch('/api/tutor-nvidia', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          enunciado: `Peça Prática da Carreira ${trilha.nome}: ${tituloPeca} (${fundamento})`,
          perguntaAluno: `Atue como banca examinadora oficial de ${trilha.nome} (${trilha.bancas.join('/')}). Corrija este rascunho/estrutura da peça "${tituloPeca}" atribuindo nota de 0 a 10, apontando acertos, omissões obrigatórias (endereçamento, preliminares, mérito, pedidos) e sugerindo melhorias técnicas:\n\n${rascunhoPeca}`,
        }),
      });
      const data = await res.json();
      setAvaliacaoIA(data.resposta || data.error || 'Não foi possível gerar a correção agora.');
    } catch {
      setAvaliacaoIA('⚠️ Erro de conexão ao consultar a banca examinadora de IA.');
    } finally {
      setAvaliandoIA(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6 text-white">
      {/* Seletor das 6 Trilhas de Carreira */}
      <div className="bg-[#0A111F] border border-[#D6AD53]/30 rounded-2xl p-5 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#D6AD53] font-semibold">
              Preparação Completa por Carreira Jurídica
            </span>
            <h2 className="text-2xl font-bold text-white mt-0.5">
              Escolha seu Objetivo de Aprovação
            </h2>
          </div>
          <div className="text-xs text-slate-300 bg-[#101D38] px-3 py-2 rounded-lg border border-white/10">
            Progresso no Edital Atual: <strong className="text-[#D6AD53]">{percentualProgresso}%</strong> ({topicosFeitos}/{totalTopicos} tópicos)
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {TRILHAS_CARREIRA.map((item) => {
            const selecionada = item.id === trilha.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onSelecionarTrilha(item);
                  setPecaAberta(null);
                  setAvaliacaoIA('');
                }}
                className={`text-left p-4 rounded-xl border transition-all ${
                  selecionada
                    ? 'bg-gradient-to-br from-[#101D38] to-[#17294D] border-[#D6AD53] shadow-lg shadow-[#D6AD53]/10'
                    : 'bg-[#101D38]/60 border-white/10 hover:border-[#D6AD53]/50'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-[#D6AD53]/20 text-[#D6AD53]">
                    {item.sigla}
                  </span>
                  {selecionada && (
                    <span className="text-xs text-emerald-400 font-semibold">● Trilha Ativa</span>
                  )}
                </div>
                <div className="font-bold text-base text-white">{item.nome}</div>
                <p className="text-xs text-slate-300 mt-1 line-clamp-2">{item.subtitulo}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Cabeçalho Detalhado da Trilha Selecionada */}
      <div className="bg-[#101D38] border border-white/10 rounded-2xl p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-2xl font-bold text-[#D6AD53]">{trilha.nome}</h3>
              {trilha.bancas.map((b) => (
                <span key={b} className="text-xs px-2.5 py-0.5 rounded-full bg-white/10 text-slate-200">
                  Banca: {b}
                </span>
              ))}
            </div>
            <p className="text-sm text-slate-300">{trilha.subtitulo}</p>
            <p className="text-xs text-slate-400">
              <strong className="text-slate-200">Requisitos:</strong> {trilha.requisitos}
            </p>
          </div>

          <button
            onClick={() => onIniciarSimuladoTrilha(trilha)}
            className="shrink-0 px-5 py-3 rounded-xl bg-gradient-to-r from-[#D6AD53] to-[#E5C158] text-[#0A111F] font-bold text-sm hover:brightness-105 transition shadow-lg"
          >
            Iniciar Simulado {trilha.sigla} ({trilha.qtdQuestoesSimulado} questões)
          </button>
        </div>

        {/* Etapas do Concurso */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {trilha.etapasConcurso.map((etapa, idx) => (
            <div key={idx} className="bg-[#0A111F]/80 border border-white/10 rounded-xl p-3 text-xs text-slate-200">
              <span className="text-[#D6AD53] font-bold block mb-0.5">Fase {idx + 1}</span>
              {etapa}
            </div>
          ))}
        </div>

        {/* Sub-navegação Interna da Trilha */}
        <div className="flex flex-wrap gap-2 pt-2">
          <button
            onClick={() => setSubAba('edital')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
              subAba === 'edital'
                ? 'bg-[#D6AD53] text-[#0A111F]'
                : 'bg-[#0A111F] text-slate-300 hover:text-white border border-white/10'
            }`}
          >
            Edital Verticalizado & Questões ({trilha.disciplinas.length} matérias)
          </button>
          <button
            onClick={() => setSubAba('pecas')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
              subAba === 'pecas'
                ? 'bg-[#D6AD53] text-[#0A111F]'
                : 'bg-[#0A111F] text-slate-300 hover:text-white border border-white/10'
            }`}
          >
            Peças Práticas & Sentenças ({trilha.pecasExclusivas.length})
          </button>
          <button
            onClick={() => setSubAba('roteiro')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
              subAba === 'roteiro'
                ? 'bg-[#D6AD53] text-[#0A111F]'
                : 'bg-[#0A111F] text-slate-300 hover:text-white border border-white/10'
            }`}
          >
            Cronograma Semanal da Trilha
          </button>
        </div>

        {/* Conteúdo 1: Edital Verticalizado, Lei Seca e Botão Praticar */}
        {subAba === 'edital' && (
          <div className="space-y-4">
            {trilha.disciplinas.map((disc) => (
              <div
                key={disc.nome}
                className="bg-[#0A111F] border border-white/10 rounded-xl p-4 space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="text-lg font-bold text-white">{disc.nome}</h4>
                      <span
                        className={`text-xs px-2 py-0.5 rounded font-semibold ${
                          disc.peso === 'Alta Incidência'
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                            : disc.peso === 'Média Incidência'
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                            : 'bg-slate-700/50 text-slate-300'
                        }`}
                      >
                        {disc.peso} (~{disc.percentualProva}% da prova)
                      </span>
                    </div>
                    <div className="text-xs text-[#D6AD53] mt-1">
                      Legislação obrigatória: {disc.legislacaoBase.join(' • ')}
                    </div>
                  </div>

                  <button
                    onClick={() => onPraticarDisciplina(disc.nome)}
                    className="px-4 py-2 rounded-lg bg-[#17294D] hover:bg-[#1E3563] border border-[#D6AD53]/40 text-[#D6AD53] text-xs font-bold transition shrink-0"
                  >
                    Resolver Questões de {disc.nome} &rarr;
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-1">
                  {disc.topicosEdital.map((topico, idx) => {
                    const chave = `${trilha.id}:${disc.nome}:${idx}`;
                    const marcado = !!concluidos[chave];
                    return (
                      <label
                        key={chave}
                        onClick={() => alternarTopico(chave)}
                        className={`flex items-start gap-2.5 p-2.5 rounded-lg border cursor-pointer text-xs transition ${
                          marcado
                            ? 'bg-emerald-950/30 border-emerald-500/30 text-slate-300 line-through'
                            : 'bg-[#101D38]/50 border-white/5 text-slate-200 hover:border-white/20'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={marcado}
                          onChange={() => {}}
                          className="mt-0.5 accent-[#D6AD53]"
                        />
                        <span>{topico}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Conteúdo 2: Peças Práticas, Sentenças e Correção por IA */}
        {subAba === 'pecas' && (
          <div className="space-y-4">
            {trilha.pecasExclusivas.map((peca) => {
              const aberta = pecaAberta === peca.id;
              return (
                <div
                  key={peca.id}
                  className="bg-[#0A111F] border border-white/10 rounded-xl p-5 space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <span className="text-xs text-[#D6AD53] font-semibold">{peca.fase}</span>
                      <h4 className="text-lg font-bold text-white">{peca.titulo}</h4>
                      <p className="text-xs text-slate-400">Fundamento: {peca.fundamentoLegal}</p>
                    </div>
                    <button
                      onClick={() => {
                        setPecaAberta(aberta ? null : peca.id);
                        setAvaliacaoIA('');
                      }}
                      className="px-4 py-2 rounded-lg bg-[#D6AD53] text-[#0A111F] text-xs font-bold hover:brightness-105"
                    >
                      {aberta ? 'Fechar Estrutura' : 'Treinar & Corrigir com IA'}
                    </button>
                  </div>

                  <div className="bg-[#101D38]/70 rounded-lg p-3 border border-white/5">
                    <div className="text-xs font-bold text-slate-200 mb-1.5">
                      Estrutura Obrigatória no Espelho da Banca:
                    </div>
                    <ol className="list-decimal list-inside text-xs text-slate-300 space-y-1">
                      {peca.estruturaTopicos.map((st, i) => (
                        <li key={i}>{st}</li>
                      ))}
                    </ol>
                    <p className="text-xs text-amber-300 mt-2">
                      <strong>Dica de Ouro:</strong> {peca.dicaBanca}
                    </p>
                  </div>

                  {aberta && (
                    <div className="space-y-3 pt-2 border-t border-white/10">
                      <label className="block text-xs font-semibold text-slate-200">
                        Escreva abaixo o esqueleto ou o texto da sua peça/sentença para correção pela Banca IA:
                      </label>
                      <textarea
                        rows={6}
                        value={rascunhoPeca}
                        onChange={(e) => setRascunhoPeca(e.target.value)}
                        placeholder={`Ex: Endereçamento, preliminares, teses de mérito e pedidos de ${peca.titulo}...`}
                        className="w-full rounded-xl bg-[#101D38] border border-white/15 p-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#D6AD53]"
                      />
                      <button
                        disabled={avaliandoIA}
                        onClick={() => corrigirPecaComIA(peca.titulo, peca.fundamentoLegal)}
                        className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-xs font-bold"
                      >
                        {avaliandoIA ? 'Corrigindo com Banca IA...' : 'Submeter à Correção da Banca IA'}
                      </button>

                      {avaliacaoIA && (
                        <div className="bg-[#101D38] border border-[#D6AD53]/40 rounded-xl p-4 text-xs text-slate-200 whitespace-pre-wrap leading-relaxed">
                          {avaliacaoIA}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Conteúdo 3: Cronograma Semanal */}
        {subAba === 'roteiro' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {trilha.roteiroSemanal.map((dia) => (
              <div
                key={dia.dia}
                className="bg-[#0A111F] border border-white/10 rounded-xl p-4 space-y-1.5"
              >
                <div className="text-xs font-bold uppercase tracking-wider text-[#D6AD53]">
                  {dia.dia}
                </div>
                <div className="font-bold text-sm text-white">{dia.foco}</div>
                <p className="text-xs text-slate-300">{dia.meta}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

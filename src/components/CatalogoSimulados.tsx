import React, { useMemo, useState } from 'react';
import { BookOpen, Clock, Lock, Play, Crown } from 'lucide-react';
import {
  SIMULADOS_DIRECIONADOS,
  type CategoriaSimulado,
  type SimuladoDirecionado,
} from '../data/simuladosData';

interface CatalogoSimuladosProps {
  isPremium: boolean;
  onIniciarSimulado: (simulado: SimuladoDirecionado) => void;
  onAbrirCheckout: () => void;
}

const CATEGORIAS_ABAS: Array<'Todos' | CategoriaSimulado> = [
  'Todos',
  'Provas Oficiais OAB (80Q)',
  'Carreiras Jurídicas',
  'Blocos & Especiais',
  'Sprints & Rápidos',
  'Por Disciplina (21)',
];

export const CatalogoSimulados: React.FC<CatalogoSimuladosProps> = ({
  isPremium,
  onIniciarSimulado,
  onAbrirCheckout,
}) => {
  const [categoriaAtiva, setCategoriaAtiva] = useState<'Todos' | CategoriaSimulado>('Todos');

  const simuladosFiltrados = useMemo(() => {
    if (categoriaAtiva === 'Todos') return SIMULADOS_DIRECIONADOS;
    return SIMULADOS_DIRECIONADOS.filter((s) => s.categoria === categoriaAtiva);
  }, [categoriaAtiva]);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Cabeçalho */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <BookOpen className="w-5 h-5 text-[#E5C158]" />
          <h2 className="font-serif text-lg sm:text-xl font-bold text-white tracking-wide uppercase">
            Modalidades, Concursos & Desafios
          </h2>
        </div>
        <span className="text-xs font-medium text-slate-400">
          {SIMULADOS_DIRECIONADOS.length} simulados prontos
        </span>
      </div>

      {/* Filtros por Categoria */}
      <div className="flex flex-wrap items-center gap-2">
        {CATEGORIAS_ABAS.map((cat) => {
          const ativo = categoriaAtiva === cat;
          const label = cat === 'Todos' ? `Todos (${SIMULADOS_DIRECIONADOS.length})` : cat;
          return (
            <button
              key={cat}
              onClick={() => setCategoriaAtiva(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition ${
                ativo
                  ? 'bg-[#E5C158] text-[#0A111F]'
                  : 'bg-[#111C33] text-slate-300 border border-slate-800 hover:border-slate-700 hover:text-white'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Grid de 40 Cartões */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {simuladosFiltrados.map((sim) => {
          const liberado = isPremium || sim.gratuito;
          return (
            <div
              key={sim.id}
              className={`bg-[#111C33] rounded-2xl p-5 border flex flex-col justify-between transition ${
                sim.gratuito
                  ? 'border-emerald-500/40 shadow-md shadow-emerald-950/20'
                  : 'border-slate-800 hover:border-[#E5C158]/40'
              }`}
            >
              <div className="space-y-3">
                {/* Linha superior: Tag + Badge Premium/Gratuito + Tempo */}
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-[#0A111F] border border-slate-800 text-[11px] font-medium text-slate-300">
                    {sim.tag}
                  </span>

                  <div className="flex items-center gap-2">
                    {sim.gratuito ? (
                      <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-500/30 text-[11px] font-semibold text-emerald-300">
                        Gratuito (1/dia)
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-md bg-[#E5C158]/15 border border-[#E5C158]/30 text-[11px] font-semibold text-[#E5C158] inline-flex items-center gap-1">
                        <Lock className="w-3 h-3" />
                        Premium
                      </span>
                    )}
                    <span className="text-[11px] text-slate-400 inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {sim.duracaoMinutos} min
                    </span>
                  </div>
                </div>

                {/* Título e Descrição */}
                <div className="space-y-1.5">
                  <h3 className="font-serif text-base font-bold text-white leading-snug">
                    {sim.titulo}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{sim.descricao}</p>
                </div>
              </div>

              {/* Rodapé do Cartão */}
              <div className="flex items-center justify-between pt-4 mt-4 border-t border-slate-800/80">
                <span className="text-xs font-bold text-slate-300">
                  {sim.questoesCount} Questões
                </span>

                {liberado ? (
                  <button
                    onClick={() => onIniciarSimulado(sim)}
                    className="px-4 py-2 rounded-lg bg-[#E5C158] hover:bg-[#d4b047] text-[#0A111F] text-xs font-bold inline-flex items-center gap-1.5 transition"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    Iniciar
                  </button>
                ) : (
                  <button
                    onClick={onAbrirCheckout}
                    className="px-3.5 py-2 rounded-lg bg-[#0A111F] hover:bg-slate-900 border border-slate-700 text-xs font-semibold text-slate-300 hover:text-[#E5C158] inline-flex items-center gap-1.5 transition"
                  >
                    <Lock className="w-3.5 h-3.5 text-[#E5C158]" />
                    Premium
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {!isPremium && (
        <div className="bg-[#111C33] border border-[#E5C158]/30 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-0.5">
            <p className="text-sm font-bold text-white">
              Desbloqueie todos os 40 Simulados Oficiais, Carreiras Jurídicas e Desafios por Disciplina
            </p>
            <p className="text-xs text-slate-400">
              Acesso ilimitado às provas de 80 questões da FGV, simulados de Magistratura, MP, Defensoria, Delegado e 21 desafios temáticos.
            </p>
          </div>
          <button
            onClick={onAbrirCheckout}
            className="px-4 py-2.5 rounded-xl bg-[#E5C158] hover:bg-[#d4b047] text-[#0A111F] text-xs font-bold inline-flex items-center gap-2 transition"
          >
            <Crown className="w-4 h-4" />
            Assinar Premium — R$ 29,90/mês
          </button>
        </div>
      )}
    </div>
  );
};

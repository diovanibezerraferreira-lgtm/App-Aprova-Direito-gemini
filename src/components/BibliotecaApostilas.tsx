import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Lock,
  Crown,
  Eye,
  Clock,
  FileText,
  Sparkles,
  X,
  CheckCircle2,
  Filter,
} from 'lucide-react';
import {
  APOSTILAS_JURIDICAS,
  type ApostilaJuridica,
  type GrupoAreaApostila,
} from '../data/apostilasData';

interface BibliotecaApostilasProps {
  isPremium: boolean;
  onAbrirCheckout: () => void;
}

export const BibliotecaApostilas: React.FC<BibliotecaApostilasProps> = ({
  isPremium,
  onAbrirCheckout,
}) => {
  const [abaTipo, setAbaTipo] = useState<'todas' | 'manuais' | 'resumos'>('todas');
  const [grupoArea, setGrupoArea] = useState<'Todas as Áreas' | GrupoAreaApostila>('Todas as Áreas');
  const [disciplinaSelect, setDisciplinaSelect] = useState<string>('Todas');

  const [apostilaSumario, setApostilaSumario] = useState<ApostilaJuridica | null>(null);
  const [leituraAtiva, setLeituraAtiva] = useState<{
    apostila: ApostilaJuridica;
    capituloIdx: number;
  } | null>(null);

  const disciplinasUnicas = useMemo(() => {
    return Array.from(new Set(APOSTILAS_JURIDICAS.map((a) => a.disciplina)));
  }, []);

  const totalManuais = useMemo(
    () => APOSTILAS_JURIDICAS.filter((a) => a.tipo === 'Manual Extensivo').length,
    []
  );

  const totalResumos = useMemo(
    () => APOSTILAS_JURIDICAS.filter((a) => a.tipo === 'Resumo por Disciplina').length,
    []
  );

  const apostilasFiltradas = useMemo(() => {
    return APOSTILAS_JURIDICAS.filter((a) => {
      if (abaTipo === 'manuais' && a.tipo !== 'Manual Extensivo') return false;
      if (abaTipo === 'resumos' && a.tipo !== 'Resumo por Disciplina') return false;
      if (grupoArea !== 'Todas as Áreas' && a.grupoArea !== grupoArea) return false;
      if (disciplinaSelect !== 'Todas' && a.disciplina !== disciplinaSelect) return false;
      return true;
    });
  }, [abaTipo, grupoArea, disciplinaSelect]);

  const abrirLeitura = (apostila: ApostilaJuridica, capIdx = 0) => {
    const cap = apostila.capitulos[capIdx];
    const podeLer = isPremium || cap?.gratuito;
    if (!podeLer) {
      onAbrirCheckout();
      return;
    }
    setApostilaSumario(null);
    setLeituraAtiva({ apostila, capituloIdx: capIdx });
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Banner Freemium */}
      {!isPremium && (
        <div className="bg-gradient-to-r from-[#111C33] via-[#162442] to-[#111C33] border border-[#E5C158]/30 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-xl bg-[#E5C158]/15 text-[#E5C158] mt-0.5">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">
                Modo Gratuito: 3 apostilas com o 1º capítulo liberado (Ética, Direito Constitucional e Direito Civil)
              </p>
              <p className="text-xs text-slate-400 mt-0.5">
                Os demais capítulos e apostilas são exclusivos do Plano Premium (R$ 29,90/mês).
              </p>
            </div>
          </div>
          <button
            onClick={onAbrirCheckout}
            className="px-4 py-2.5 rounded-xl bg-[#E5C158] hover:bg-[#d4b047] text-[#0A111F] text-xs font-bold inline-flex items-center gap-2 transition shadow-lg"
          >
            <Crown className="w-4 h-4" />
            Liberar Acervo Completo • R$ 29,90
          </button>
        </div>
      )}

      {/* Abas Principais de Formato */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => setAbaTipo('todas')}
          className={`px-4 py-2 rounded-full text-xs font-bold transition ${
            abaTipo === 'todas'
              ? 'bg-[#E5C158] text-[#0A111F]'
              : 'bg-[#111C33] text-slate-300 border border-slate-800 hover:text-white'
          }`}
        >
          Acervo Completo ({APOSTILAS_JURIDICAS.length})
        </button>
        <button
          onClick={() => setAbaTipo('manuais')}
          className={`px-4 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 transition ${
            abaTipo === 'manuais'
              ? 'bg-[#E5C158] text-[#0A111F] font-bold'
              : 'bg-[#111C33] text-slate-300 border border-slate-800 hover:text-white'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          Manuais Extensivos (50+ Páginas) ({totalManuais})
        </button>
        <button
          onClick={() => setAbaTipo('resumos')}
          className={`px-4 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 transition ${
            abaTipo === 'resumos'
              ? 'bg-[#E5C158] text-[#0A111F] font-bold'
              : 'bg-[#111C33] text-slate-300 border border-slate-800 hover:text-white'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          Resumos por Disciplina ({totalResumos})
        </button>
      </div>

      {/* Filtro por Grupo de Área e Dropdown de Disciplina */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              'Todas as Áreas',
              'Fundamentais',
              'Direito Material',
              'Direito Processual',
              'Especializadas',
            ] as const
          ).map((grupo) => (
            <button
              key={grupo}
              onClick={() => setGrupoArea(grupo)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                grupoArea === grupo
                  ? 'bg-slate-700 text-white'
                  : 'bg-[#111C33] text-slate-400 border border-slate-800 hover:text-white'
              }`}
            >
              {grupo}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Filter className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <select
            value={disciplinaSelect}
            onChange={(e) => setDisciplinaSelect(e.target.value)}
            className="w-full bg-[#111C33] border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-[#E5C158]"
          >
            <option value="Todas">Filtrar por disciplina...</option>
            {disciplinasUnicas.map((disc) => (
              <option key={disc} value={disc}>
                {disc}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Grid de 31 Apostilas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {apostilasFiltradas.map((ap) => {
          const liberadoCap1 = isPremium || ap.cap1Gratuito;
          return (
            <div
              key={ap.id}
              className="bg-[#111C33] border border-slate-800 hover:border-[#E5C158]/40 rounded-2xl overflow-hidden flex flex-col justify-between transition shadow-lg"
            >
              <div>
                {/* Cabeçalho Escuro Editorial da Capa */}
                <div className="bg-[#0A111F] p-5 border-b border-slate-800/80 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#E5C158]">
                      {ap.disciplina}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {ap.cap1Gratuito ? (
                        <span className="px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-500/30 text-[10px] font-bold text-emerald-300">
                          Cap. 1 Gratuito
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-[10px] font-semibold text-[#E5C158] inline-flex items-center gap-1">
                          <Lock className="w-2.5 h-2.5" />
                          Premium
                        </span>
                      )}

                      {ap.tipo === 'Manual Extensivo' ? (
                        <span className="px-2 py-0.5 rounded bg-[#E5C158] text-[#0A111F] text-[10px] font-bold inline-flex items-center gap-1">
                          <BookOpen className="w-2.5 h-2.5" />
                          {ap.badgeTempoOuPaginas}
                        </span>
                      ) : (
                        <span className="text-[10px] text-slate-400 inline-flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {ap.badgeTempoOuPaginas}
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="font-serif text-sm sm:text-base font-bold text-white leading-snug">
                    {ap.titulo}
                  </h3>
                  <p className="text-[11px] text-slate-400 truncate">
                    ✒️ {ap.autores}
                  </p>
                </div>

                {/* Corpo da Descrição */}
                <div className="p-5 space-y-3">
                  <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
                    {ap.descricao}
                  </p>
                </div>
              </div>

              {/* Rodapé com Metadados + Botões Sumário e Ler/Assinar */}
              <div className="px-5 pb-5 pt-2 space-y-3">
                <div className="flex items-center justify-between text-[11px] pt-2 border-t border-slate-800/80">
                  <span className="text-slate-400">{ap.totalModulos} Módulos / Capítulos</span>
                  {isPremium ? (
                    <span className="text-emerald-400 font-semibold">Acesso Total</span>
                  ) : ap.cap1Gratuito ? (
                    <span className="text-emerald-400 font-semibold">Cap. 1 Liberado</span>
                  ) : (
                    <span className="text-[#E5C158] font-semibold">Exclusivo Premium</span>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setApostilaSumario(ap)}
                    className="py-2 px-3 rounded-lg bg-[#0A111F] hover:bg-slate-900 border border-slate-700 text-xs font-semibold text-slate-200 inline-flex items-center justify-center gap-1.5 transition"
                  >
                    <Eye className="w-3.5 h-3.5 text-slate-400" />
                    <span>Sumário</span>
                  </button>

                  {isPremium ? (
                    <button
                      onClick={() => abrirLeitura(ap, 0)}
                      className="py-2 px-3 rounded-lg bg-[#E5C158] hover:bg-[#d4b047] text-[#0A111F] text-xs font-bold inline-flex items-center justify-center gap-1.5 transition"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Ler Obra</span>
                    </button>
                  ) : liberadoCap1 ? (
                    <button
                      onClick={() => abrirLeitura(ap, 0)}
                      className="py-2 px-3 rounded-lg bg-[#E5C158] hover:bg-[#d4b047] text-[#0A111F] text-xs font-bold inline-flex items-center justify-center gap-1.5 transition"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Ler Cap. 1</span>
                    </button>
                  ) : (
                    <button
                      onClick={onAbrirCheckout}
                      className="py-2 px-3 rounded-lg bg-[#0A111F] hover:bg-slate-900 border border-[#E5C158]/40 text-xs font-bold text-[#E5C158] inline-flex items-center justify-center gap-1.5 transition"
                    >
                      <Lock className="w-3.5 h-3.5" />
                      <span>Assinar</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal de Sumário */}
      {apostilaSumario && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#111C33] border border-slate-700 rounded-2xl max-w-2xl w-full p-6 space-y-5 shadow-2xl max-h-[88vh] flex flex-col">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#E5C158]">
                  {apostilaSumario.disciplina} • {apostilaSumario.badgeTempoOuPaginas}
                </span>
                <h3 className="font-serif text-lg font-bold text-white mt-1">
                  {apostilaSumario.titulo}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">{apostilaSumario.autores}</p>
              </div>
              <button
                onClick={() => setApostilaSumario(null)}
                className="p-1.5 rounded-lg bg-[#0A111F] text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2 overflow-y-auto pr-1 flex-1">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Índice de Capítulos ({apostilaSumario.capitulos.length}):
              </p>
              {apostilaSumario.capitulos.map((cap, idx) => {
                const liberado = isPremium || cap.gratuito;
                return (
                  <div
                    key={cap.numero}
                    className="bg-[#0A111F] border border-slate-800 rounded-xl p-3.5 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-start gap-2.5">
                      {liberado ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      ) : (
                        <Lock className="w-4 h-4 text-[#E5C158] shrink-0 mt-0.5" />
                      )}
                      <span className="text-xs text-slate-200 font-medium">{cap.titulo}</span>
                    </div>

                    {liberado ? (
                      <button
                        onClick={() => abrirLeitura(apostilaSumario, idx)}
                        className="px-3 py-1.5 rounded-lg bg-[#E5C158] text-[#0A111F] text-[11px] font-bold shrink-0"
                      >
                        Ler Agora
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          setApostilaSumario(null);
                          onAbrirCheckout();
                        }}
                        className="px-3 py-1.5 rounded-lg bg-slate-800 text-[#E5C158] text-[11px] font-semibold shrink-0"
                      >
                        Premium
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Modal Leitor de Capítulo */}
      {leituraAtiva && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#111C33] border border-slate-700 rounded-2xl max-w-4xl w-full p-6 space-y-5 shadow-2xl max-h-[90vh] flex flex-col">
            <div className="flex items-start justify-between gap-3 border-b border-slate-800 pb-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#E5C158]">
                  {leituraAtiva.apostila.disciplina} • Leitura Estudantil
                </span>
                <h3 className="font-serif text-lg font-bold text-white mt-1">
                  {leituraAtiva.apostila.titulo}
                </h3>
              </div>
              <button
                onClick={() => setLeituraAtiva(null)}
                className="p-1.5 rounded-lg bg-[#0A111F] text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Seletor rápido de capítulos */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {leituraAtiva.apostila.capitulos.map((cap, idx) => {
                const liberado = isPremium || cap.gratuito;
                const atual = idx === leituraAtiva.capituloIdx;
                return (
                  <button
                    key={cap.numero}
                    onClick={() => abrirLeitura(leituraAtiva.apostila, idx)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold shrink-0 inline-flex items-center gap-1.5 transition ${
                      atual
                        ? 'bg-[#E5C158] text-[#0A111F]'
                        : 'bg-[#0A111F] text-slate-300 border border-slate-800'
                    }`}
                  >
                    {!liberado && <Lock className="w-3 h-3 text-[#E5C158]" />}
                    <span>Cap. {cap.numero}</span>
                  </button>
                );
              })}
            </div>

            <div className="bg-[#0A111F] border border-slate-800 rounded-xl p-6 overflow-y-auto flex-1">
              <pre className="whitespace-pre-wrap font-sans text-sm text-slate-200 leading-relaxed">
                {leituraAtiva.apostila.capitulos[leituraAtiva.capituloIdx]?.conteudo}
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import {
  Scale,
  Clock,
  ArrowRight,
  Calendar,
  Award,
  FileText,
  CheckCircle2,
  X,
  BookOpen,
} from 'lucide-react';

interface CentralOABProps {
  onIrParaQuestoes: (disciplina?: string) => void;
  onIrParaSimulados: () => void;
  onIrParaPecas: () => void;
}

interface MateriaEstrategica {
  id: string;
  nome: string;
  filtroDisciplina: string;
  peso: string;
  resumo: string;
  temasQuentes: string[];
  dicaFgv: string;
}

const MATERIAS_ESTRATEGICAS: MateriaEstrategica[] = [
  {
    id: 'etica',
    nome: 'ÉTICA PROFISSIONAL',
    filtroDisciplina: 'Ética',
    peso: '~8 questões',
    resumo:
      'Estatuto da Advocacia (Lei nº 8.906/94), Código de Ética e Disciplina e Regulamento Geral. Matéria decisiva para a aprovação na 1ª Fase.',
    temasQuentes: [
      'Prerrogativas do advogado (art. 7º do Estatuto) e inviolabilidade do escritório',
      'Honorários advocatícios (contratuais, sucumbenciais e arbitrados) e prescrição quinquenal',
      'Incompatibilidades e impedimentos para o exercício da advocacia (arts. 27 a 30)',
      'Infrações e sanções disciplinares (censura, suspensão, exclusão e multa)',
      'Publicidade profissional (Provimento 205/2021) e sociedade de advogados',
    ],
    dicaFgv:
      'Gabaritar Ética garante 20% dos 40 pontos necessários. Leia a letra seca dos arts. 1º a 43 da Lei 8.906/94 na semana da prova.',
  },
  {
    id: 'constitucional',
    nome: 'DIREITO CONSTITUCIONAL',
    filtroDisciplina: 'Constitucional',
    peso: '~6 questões',
    resumo:
      'Normas fundamentais, direitos e garantias, organização do Estado, repartição de competências e controle de constitucionalidade.',
    temasQuentes: [
      'Controle concentrado e difuso de constitucionalidade (ADI, ADC, ADPF e cláusula de reserva de plenário)',
      'Repartição constitucional de competências (União, Estados, DF e Municípios — arts. 21 a 24 CF)',
      'Remédios constitucionais (Mandado de Segurança, Habeas Data, Mandado de Injunção e Ação Popular)',
      'Processo legislativo (medidas provisórias, emendas constitucionais e veto)',
      'Direitos fundamentais, nacionalidade e direitos políticos (arts. 5º, 12 e 14 CF)',
    ],
    dicaFgv:
      'A FGV cobra casos concretos envolvendo conflito de competência legislativa entre Estado e União e legitimidade ativa para ADI.',
  },
  {
    id: 'civil',
    nome: 'DIREITO CIVIL',
    filtroDisciplina: 'Civil',
    peso: '~6 questões',
    resumo:
      'Parte Geral, Obrigações, Contratos, Responsabilidade Civil, Direitos Reais, Família e Sucessões.',
    temasQuentes: [
      'Defeitos do negócio jurídico (erro, dolo, coação, estado de perigo, lesão e fraude contra credores)',
      'Prescrição e decadência (prazos gerais e especiais dos arts. 205 e 206 CC)',
      'Responsabilidade civil objetiva e subjetiva, excludentes e dano moral',
      'Contratos em espécie (compra e venda, locação, doação e fiança) e vícios redibitórios',
      'Direito de Família (regimes de bens, alimentos) e Sucessões (ordem de vocação hereditária)',
    ],
    dicaFgv:
      'Atenção especial à diferença entre nulidade absoluta (art. 166 CC) e anulabilidade (art. 171 CC) e às regras de bem de família.',
  },
  {
    id: 'processo-civil',
    nome: 'PROCESSO CIVIL',
    filtroDisciplina: 'Processo Civil',
    peso: '~6 questões',
    resumo:
      'Normas fundamentais, competência, tutela provisória, procedimento comum, cumprimento de sentença, execução e recursos.',
    temasQuentes: [
      'Tutelas provisórias de urgência (antecipada e cautelar, antecedente e incidental) e evidência (art. 311 CPC)',
      'Recursos: cabimento de Agravo de Instrumento (art. 1.015 CPC e Tema 988 STJ) e Apelação',
      'Cumprimento de sentença e impugnação (art. 525 CPC) vs. Embargos à Execução (art. 914 CPC)',
      'Intervenção de terceiros (denunciação da lide, chamamento ao processo e amicus curiae)',
      'Prazos processuais em dias úteis, litisconsórcio e negócios jurídicos processuais (art. 190 CPC)',
    ],
    dicaFgv:
      'Sempre verifique se o pronunciamento judicial é decisão interlocutória ou sentença antes de escolher o recurso na questão.',
  },
  {
    id: 'penal',
    nome: 'DIREITO PENAL',
    filtroDisciplina: 'Penal',
    peso: '~6 questões',
    resumo:
      'Teoria do crime, imputabilidade, dosimetria da pena, crimes contra a pessoa, patrimônio e administração pública.',
    temasQuentes: [
      'Excludentes de ilicitude (legítima defesa, estado de necessidade) e erro de tipo vs. erro de proibição',
      'Tentativa, desistência voluntária, arrependimento eficaz e arrependimento posterior (arts. 14 a 16 CP)',
      'Concurso de pessoas (coautoria e participação) e concurso de crimes (material, formal e continuidade delitiva)',
      'Dosimetria da pena (sistema trifásico — art. 68 CP), prescrição penal e livramento condicional',
      'Crimes contra o patrimônio (furto, roubo, extorsão e estelionato) e contra a Administração Pública',
    ],
    dicaFgv:
      'Fique atento à distinção entre arrependimento posterior (reduz a pena de 1/3 a 2/3 até o recebimento da denúncia) e desistência voluntária.',
  },
  {
    id: 'trabalho',
    nome: 'DIREITO DO TRABALHO',
    filtroDisciplina: 'Trabalho',
    peso: '~5 questões',
    resumo:
      'Contrato individual de trabalho, jornada de trabalho, remuneração, alteração e rescisão, estabilidades e direito coletivo.',
    temasQuentes: [
      'Modalidades de extinção do contrato (justa causa do art. 482, rescisão indireta do art. 483 e acordo do art. 484-A CLT)',
      'Jornada de trabalho, horas in itinere (extintas), banco de horas, regime 12x36 e teletrabalho',
      'Estabilidades provisórias (gestante, dirigente sindical, membro da CIPA e acidentado)',
      'Adicionais de insalubridade (salário mínimo) e periculosidade (30% sobre salário-base) — vedação de cumulação',
      'Equiparação salarial (art. 461 CLT) e terceirização de atividade-fim e atividade-meio',
    ],
    dicaFgv:
      'A FGV explora muito as alterações da Reforma Trabalhista (Lei 13.467/17), como o fim da incorporação da gratificação de função.',
  },
];

export const CentralOAB: React.FC<CentralOABProps> = ({
  onIrParaQuestoes,
  onIrParaSimulados,
  onIrParaPecas,
}) => {
  const [faseAtiva, setFaseAtiva] = useState<'fase1' | 'fase2'>('fase1');
  const [materiaRaioX, setMateriaRaioX] = useState<MateriaEstrategica | null>(null);

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Cabeçalho */}
      <div>
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-[#E5C158]/15 border border-[#E5C158]/30 text-[#E5C158]">
            <Scale className="w-5 h-5" />
          </div>
          <h1 className="font-serif text-xl sm:text-2xl font-bold text-white tracking-wide uppercase">
            CENTRAL DO EXAME DE ORDEM (OAB)
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-slate-400 mt-1.5">
          Guia estratégico completo para conquistar sua carteira da OAB na 1ª e na 2ª Fase.
        </p>
      </div>

      {/* Seletor 1ª Fase / 2ª Fase */}
      <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-[#111C33] border border-slate-800">
        <button
          onClick={() => setFaseAtiva('fase1')}
          className={`px-4 py-2 rounded-lg text-xs font-bold transition ${
            faseAtiva === 'fase1'
              ? 'bg-[#E5C158] text-[#0A111F]'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          1ª Fase: Prova Objetiva (80 Questões)
        </button>
        <button
          onClick={() => setFaseAtiva('fase2')}
          className={`px-4 py-2 rounded-lg text-xs font-bold transition ${
            faseAtiva === 'fase2'
              ? 'bg-[#E5C158] text-[#0A111F]'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          2ª Fase: Prático-Profissional (Peça + 4 Questões)
        </button>
      </div>

      {faseAtiva === 'fase1' ? (
        <>
          {/* Cartão Regra de Ouro */}
          <div className="bg-[#111C33] border border-slate-800 rounded-2xl p-6 sm:p-7 space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E5C158]/15 border border-[#E5C158]/30 text-[11px] font-semibold text-[#E5C158]">
              <Award className="w-3.5 h-3.5" />
              Regra de Ouro da 1ª Fase OAB
            </span>

            <div className="space-y-2">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-white">
                A META É CRAVAR 40/80 (50% DE APROVEITAMENTO)
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl">
                Na 1ª Fase da OAB você não concorre com ninguém. Acertou 40 questões, está aprovado para a 2ª Fase. Concentrar esforços no grupo das <strong className="text-white">6 matérias essenciais</strong> representa mais de 45% da prova toda!
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={() => onIrParaQuestoes()}
                className="px-4 py-2.5 rounded-xl bg-[#E5C158] hover:bg-[#d4b047] text-[#0A111F] text-xs font-bold inline-flex items-center gap-2 transition"
              >
                <span>Treinar Questões FGV</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={onIrParaSimulados}
                className="px-4 py-2.5 rounded-xl bg-[#0A111F] hover:bg-slate-900 border border-slate-700 text-xs font-semibold text-slate-200 inline-flex items-center gap-2 transition"
              >
                <Clock className="w-4 h-4 text-[#E5C158]" />
                <span>Simulado com Cronômetro</span>
              </button>
            </div>
          </div>

          {/* Grid das 6 Disciplinas Estratégicas */}
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
              DISCIPLINAS ESTRATÉGICAS COM MAIOR PESO:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {MATERIAS_ESTRATEGICAS.map((mat) => (
                <div
                  key={mat.id}
                  className="bg-[#111C33] border border-slate-800 hover:border-[#E5C158]/40 rounded-2xl p-5 flex flex-col justify-between space-y-4 transition"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-xs font-bold text-white tracking-wide">{mat.nome}</h3>
                      <span className="px-2 py-0.5 rounded-md bg-[#E5C158]/15 border border-[#E5C158]/30 text-[11px] font-semibold text-[#E5C158] shrink-0">
                        {mat.peso}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">{mat.resumo}</p>
                  </div>

                  <button
                    onClick={() => setMateriaRaioX(mat)}
                    className="text-left text-xs font-bold text-[#E5C158] hover:underline inline-flex items-center gap-1 pt-1"
                  >
                    <span>Ver Raio-X da Matéria →</span>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Cronograma Sugerido de 90 Dias */}
          <div className="bg-[#111C33] border border-slate-800 rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#E5C158]" />
              <h3 className="font-serif text-base font-bold text-white uppercase tracking-wide">
                CRONOGRAMA SUGERIDO DE 90 DIAS
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-[#0A111F] border border-slate-800 rounded-xl p-4 space-y-1.5">
                <p className="text-xs font-bold text-[#E5C158]">Mês 1 — Base Sólida</p>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Estudo intensivo de Ética (Estatuto OAB e Código de Ética), Direito Constitucional e Direito Civil (Parte Geral e Contratos).
                </p>
              </div>
              <div className="bg-[#0A111F] border border-slate-800 rounded-xl p-4 space-y-1.5">
                <p className="text-xs font-bold text-[#E5C158]">Mês 2 — Processos & Penal</p>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Processo Civil (Recursos e Tutelas), Direito Penal (Teoria do Crime), Processo Penal e Direito do Trabalho com resolução de questões.
                </p>
              </div>
              <div className="bg-[#0A111F] border border-slate-800 rounded-xl p-4 space-y-1.5">
                <p className="text-xs font-bold text-[#E5C158]">Mês 3 — Reta Final & Simulados</p>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Realização semanal de simulados cronometrados, revisão das matérias com 2 questões (ECA, CDC, Ambiental) e foco nos erros.
                </p>
              </div>
            </div>
          </div>
        </>
      ) : (
        /* Conteúdo da 2ª Fase Prático-Profissional */
        <div className="space-y-6">
          <div className="bg-[#111C33] border border-slate-800 rounded-2xl p-6 sm:p-7 space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E5C158]/15 border border-[#E5C158]/30 text-[11px] font-semibold text-[#E5C158]">
              <FileText className="w-3.5 h-3.5" />
              Prova Prático-Profissional (5 Horas)
            </span>

            <div className="space-y-2">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-white">
                NOTA MÍNIMA 6,00 — PEÇA PROCESSUAL (5,0 PTS) + 4 QUESTÕES (5,0 PTS)
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl">
                Na 2ª Fase você escolhe uma das 7 áreas jurídicas (Penal, Trabalho, Civil, Constitucional, Tributário, Empresarial ou Administrativo) e pode consultar o Vade Mecum seco sem anotações.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <div className="bg-[#0A111F] border border-slate-800 rounded-xl p-4">
                <p className="text-xs font-bold text-[#E5C158]">1. Identificação da Peça</p>
                <p className="text-xs text-slate-400 mt-1">
                  Erro na nomenclatura ou no endereçamento pode zerar a peça. Confira o momento processual no enunciado.
                </p>
              </div>
              <div className="bg-[#0A111F] border border-slate-800 rounded-xl p-4">
                <p className="text-xs font-bold text-[#E5C158]">2. Estrutura em 4 Etapas</p>
                <p className="text-xs text-slate-400 mt-1">
                  Endereçamento, Qualificação/Preâmbulo, Fatos + Fundamentos Jurídicos (teses) e Requerimentos Finais.
                </p>
              </div>
              <div className="bg-[#0A111F] border border-slate-800 rounded-xl p-4">
                <p className="text-xs font-bold text-[#E5C158]">3. Citação de Artigos e Súmulas</p>
                <p className="text-xs text-slate-400 mt-1">
                  O espelho de correção da FGV pontua expressamente cada dispositivo legal e súmula indicada.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={onIrParaPecas}
                className="px-5 py-2.5 rounded-xl bg-[#E5C158] hover:bg-[#d4b047] text-[#0A111F] text-xs font-bold inline-flex items-center gap-2 transition"
              >
                <BookOpen className="w-4 h-4" />
                <span>Acessar Laboratório de 42 Peças Processuais</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Raio-X da Matéria */}
      {materiaRaioX && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#111C33] border border-slate-700 rounded-2xl max-w-xl w-full p-6 space-y-5 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="px-2.5 py-0.5 rounded-md bg-[#E5C158]/15 border border-[#E5C158]/30 text-[11px] font-semibold text-[#E5C158]">
                  Raio-X FGV • {materiaRaioX.peso}
                </span>
                <h3 className="font-serif text-lg font-bold text-white mt-2">
                  {materiaRaioX.nome}
                </h3>
              </div>
              <button
                onClick={() => setMateriaRaioX(null)}
                className="p-1.5 rounded-lg bg-[#0A111F] text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                Assuntos Mais Cobrados na 1ª Fase:
              </p>
              <ul className="space-y-2">
                {materiaRaioX.temasQuentes.map((tema, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{tema}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#0A111F] border border-[#E5C158]/30 rounded-xl p-4">
              <p className="text-xs font-bold text-[#E5C158] mb-1">Estratégia de Prova FGV:</p>
              <p className="text-xs text-slate-300 leading-relaxed">{materiaRaioX.dicaFgv}</p>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setMateriaRaioX(null)}
                className="px-4 py-2 rounded-lg bg-[#0A111F] border border-slate-700 text-xs font-semibold text-slate-300 hover:text-white"
              >
                Fechar
              </button>
              <button
                onClick={() => {
                  const disc = materiaRaioX.filtroDisciplina;
                  setMateriaRaioX(null);
                  onIrParaQuestoes(disc);
                }}
                className="px-4 py-2 rounded-lg bg-[#E5C158] hover:bg-[#d4b047] text-[#0A111F] text-xs font-bold inline-flex items-center gap-1.5"
              >
                <span>Resolver Questões de {materiaRaioX.filtroDisciplina}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

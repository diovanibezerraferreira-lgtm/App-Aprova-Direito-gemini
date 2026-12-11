export type CategoriaSimulado =
  | 'Provas Oficiais OAB (80Q)'
  | 'Carreiras Jurídicas'
  | 'Blocos & Especiais'
  | 'Sprints & Rápidos'
  | 'Por Disciplina (21)';

export interface SimuladoDirecionado {
  id: string;
  tag: string;
  titulo: string;
  descricao: string;
  categoria: CategoriaSimulado;
  questoesCount: number;
  duracaoMinutos: number;
  gratuito: boolean;
  disciplinasAlvo: string[];
}

export const SIMULADOS_DIRECIONADOS: SimuladoDirecionado[] = [
  // ==================== PROVAS OFICIAIS OAB (80Q) (4) ====================
  {
    id: 'oab-41',
    tag: 'Prova Oficial FGV',
    titulo: 'Simulado Oficial 41º Exame de Ordem Unificado',
    descricao:
      'Prova completa com 80 questões no padrão FGV com a distribuição oficial das 20 disciplinas e 5 horas de duração real.',
    categoria: 'Provas Oficiais OAB (80Q)',
    questoesCount: 80,
    duracaoMinutos: 300,
    gratuito: false,
    disciplinasAlvo: [],
  },
  {
    id: 'oab-40',
    tag: 'Prova Oficial FGV',
    titulo: 'Simulado Oficial 40º Exame de Ordem Unificado',
    descricao:
      '80 questões cobrindo todo o edital da OAB com foco na matriz de relevância de Ética, Constitucional e Civil.',
    categoria: 'Provas Oficiais OAB (80Q)',
    questoesCount: 80,
    duracaoMinutos: 300,
    gratuito: false,
    disciplinasAlvo: [],
  },
  {
    id: 'oab-39',
    tag: 'Prova Oficial FGV',
    titulo: 'Simulado Oficial 39º Exame de Ordem Unificado',
    descricao:
      'Treino exaustivo de 5 horas com cronômetro regressivo para adaptação à pressão temporal do dia da prova.',
    categoria: 'Provas Oficiais OAB (80Q)',
    questoesCount: 80,
    duracaoMinutos: 300,
    gratuito: false,
    disciplinasAlvo: [],
  },
  {
    id: 'oab-38',
    tag: 'Prova Oficial FGV',
    titulo: 'Simulado Oficial 38º Exame de Ordem Unificado',
    descricao:
      'Gabarito completo e distribuição rigorosa de 80 questões multidisciplinares com fundamentação jurídica detalhada.',
    categoria: 'Provas Oficiais OAB (80Q)',
    questoesCount: 80,
    duracaoMinutos: 300,
    gratuito: false,
    disciplinasAlvo: [],
  },

  // ==================== CARREIRAS JURÍDICAS (5) ====================
  {
    id: 'carreira-magistratura',
    tag: 'Nível Superior / Juiz',
    titulo: 'Simulado Carreira: Magistratura Estadual',
    descricao:
      '50 questões aprofundadas com ênfase em Direito Civil, Processo Civil, Constitucional, Penal, Consumidor e ECA.',
    categoria: 'Carreiras Jurídicas',
    questoesCount: 50,
    duracaoMinutos: 150,
    gratuito: false,
    disciplinasAlvo: ['Civil', 'Processo Civil', 'Constitucional', 'Penal', 'Consumidor', 'ECA'],
  },
  {
    id: 'carreira-mp',
    tag: 'Nível Superior / Promotor',
    titulo: 'Simulado Carreira: Ministério Público Estadual',
    descricao:
      '50 questões focadas em Direito Penal, Processo Penal, Interesses Difusos e Coletivos, Ambiental, Constitucional e Administrativo.',
    categoria: 'Carreiras Jurídicas',
    questoesCount: 50,
    duracaoMinutos: 150,
    gratuito: false,
    disciplinasAlvo: ['Penal', 'Processo Penal', 'Ambiental', 'Constitucional', 'Administrativo', 'ECA'],
  },
  {
    id: 'carreira-defensoria',
    tag: 'Nível Superior / Defensor',
    titulo: 'Simulado Carreira: Defensoria Pública (DPE/DPU)',
    descricao:
      '40 questões com forte incidência em Direitos Humanos, Execução Penal, Processo Penal, Infância/Juventude e Consumidor.',
    categoria: 'Carreiras Jurídicas',
    questoesCount: 40,
    duracaoMinutos: 120,
    gratuito: false,
    disciplinasAlvo: ['Direitos Humanos', 'Penal', 'Processo Penal', 'ECA', 'Consumidor', 'Constitucional'],
  },
  {
    id: 'carreira-delegado',
    tag: 'Nível Superior / Delegado',
    titulo: 'Simulado Carreira: Delegado de Polícia Civil',
    descricao:
      '40 questões voltadas para Direito Penal, Processo Penal, Prisões Cautelares, Legislação Penal Especial e Constitucional.',
    categoria: 'Carreiras Jurídicas',
    questoesCount: 40,
    duracaoMinutos: 120,
    gratuito: false,
    disciplinasAlvo: ['Penal', 'Processo Penal', 'Constitucional', 'Administrativo', 'Direitos Humanos'],
  },
  {
    id: 'carreira-analista',
    tag: 'Analista Judiciário',
    titulo: 'Simulado Carreira: Analista Judiciário dos Tribunais (TJ/TRF/TRT)',
    descricao:
      '30 questões direcionadas para Processo Civil, Processo Penal, Direito do Trabalho, Constitucional e Administrativo.',
    categoria: 'Carreiras Jurídicas',
    questoesCount: 30,
    duracaoMinutos: 90,
    gratuito: false,
    disciplinasAlvo: ['Processo Civil', 'Processo Penal', 'Trabalho', 'Processo do Trabalho', 'Constitucional', 'Administrativo'],
  },

  // ==================== BLOCOS & ESPECIAIS (7) ====================
  {
    id: 'bloco-pegadinhas-fgv',
    tag: 'Nível Difícil',
    titulo: 'Desafio Pegadinhas & Jurisprudência FGV (25 Questões)',
    descricao:
      'Questões com alto percentual de distratores bem elaborados para treinar a atenção contra as armadilhas recorrentes da banca.',
    categoria: 'Blocos & Especiais',
    questoesCount: 25,
    duracaoMinutos: 50,
    gratuito: false,
    disciplinasAlvo: ['Ética', 'Constitucional', 'Civil', 'Penal', 'Administrativo'],
  },
  {
    id: 'bloco-diagnostico',
    tag: 'Diagnóstico',
    titulo: 'Simulado Diagnóstico Geral (30 Questões)',
    descricao:
      'Avaliação inicial para mapear seus pontos fortes e matérias prioritárias de estudo em todas as áreas.',
    categoria: 'Blocos & Especiais',
    questoesCount: 30,
    duracaoMinutos: 60,
    gratuito: false,
    disciplinasAlvo: [],
  },
  {
    id: 'bloco-penal-completo',
    tag: 'Bloco Temático',
    titulo: 'Desafio Ciências Criminais (12 Questões)',
    descricao:
      'Questões integradas de Direito Penal e Processo Penal: tipicidade, dosimetria, inquérito, prisões cautelares e recursos.',
    categoria: 'Blocos & Especiais',
    questoesCount: 12,
    duracaoMinutos: 30,
    gratuito: false,
    disciplinasAlvo: ['Penal', 'Processo Penal'],
  },
  {
    id: 'bloco-trabalhista',
    tag: 'Bloco Temático',
    titulo: 'Desafio Trabalhista Completo (10 Questões)',
    descricao:
      'Questões práticas de Direito Material e Processual do Trabalho: jornada, rescisão contratual, ritos e recursos na Justiça do Trabalho.',
    categoria: 'Blocos & Especiais',
    questoesCount: 10,
    duracaoMinutos: 25,
    gratuito: false,
    disciplinasAlvo: ['Trabalho', 'Processo do Trabalho'],
  },
  {
    id: 'bloco-civel-processual',
    tag: 'Bloco Temático',
    titulo: 'Desafio Cível & Processual (12 Questões)',
    descricao:
      'Questões essenciais de Direito Civil e Processo Civil: negócio jurídico, contratos, responsabilidade civil, recursos e tutelas provisórias.',
    categoria: 'Blocos & Especiais',
    questoesCount: 12,
    duracaoMinutos: 30,
    gratuito: false,
    disciplinasAlvo: ['Civil', 'Processo Civil'],
  },
  {
    id: 'bloco-direito-publico',
    tag: 'Bloco Temático',
    titulo: 'Desafio Direito Público (15 Questões)',
    descricao:
      'Controle de constitucionalidade, nova lei de licitações 14.133/21, sistema tributário nacional e orçamento público.',
    categoria: 'Blocos & Especiais',
    questoesCount: 15,
    duracaoMinutos: 40,
    gratuito: false,
    disciplinasAlvo: ['Constitucional', 'Administrativo', 'Tributário', 'Financeiro'],
  },
  {
    id: 'bloco-transversais',
    tag: 'Estratégico',
    titulo: 'Desafio Disciplinas Transversais (16 Questões)',
    descricao:
      'Gabarite as matérias complementares da 1ª Fase: Direitos Humanos, Ambiental, Consumidor, ECA, Filosofia, Eleitoral e Previdenciário.',
    categoria: 'Blocos & Especiais',
    questoesCount: 16,
    duracaoMinutos: 40,
    gratuito: false,
    disciplinasAlvo: ['Direitos Humanos', 'Ambiental', 'Consumidor', 'ECA', 'Filosofia', 'Eleitoral', 'Previdenciário'],
  },

  // ==================== SPRINTS & RÁPIDOS (3) ====================
  {
    id: 'sprint-meia-prova',
    tag: 'Avançado',
    titulo: 'Simulado Meia-Prova OAB (40 Questões)',
    descricao:
      'Simulação intermediária com 40 questões e 2h30min de duração. Excelente para testar ritmo e fixação no meio da semana.',
    categoria: 'Sprints & Rápidos',
    questoesCount: 40,
    duracaoMinutos: 150,
    gratuito: false,
    disciplinasAlvo: [],
  },
  {
    id: 'sprint-diario-20',
    tag: 'Foco Diário',
    titulo: 'Simulado Sprint OAB (20 Questões)',
    descricao:
      'Sessão diária focada de 45 minutos cobrindo disciplinas basilares para manter a consistência de resolução.',
    categoria: 'Sprints & Rápidos',
    questoesCount: 20,
    duracaoMinutos: 45,
    gratuito: false,
    disciplinasAlvo: [],
  },
  {
    id: 'sprint-express-gratuito',
    tag: 'Rápido',
    titulo: 'Simulado Express (10 Questões)',
    descricao:
      'Treino rápido de 20 minutos com questões interdisciplinares para momentos de estudo focado e intervalos.',
    categoria: 'Sprints & Rápidos',
    questoesCount: 10,
    duracaoMinutos: 20,
    gratuito: true,
    disciplinasAlvo: [],
  },

  // ==================== POR DISCIPLINA (21) ====================
  {
    id: 'disc-etica',
    tag: 'Essencial OAB',
    titulo: 'Desafio OAB: Ética Profissional (20 Questões)',
    descricao:
      'Treino intensivo sobre o Estatuto da OAB (Lei 8.906/94), Prerrogativas, Honorários e Código de Ética.',
    categoria: 'Por Disciplina (21)',
    questoesCount: 20,
    duracaoMinutos: 40,
    gratuito: false,
    disciplinasAlvo: ['Ética'],
  },
  {
    id: 'disc-constitucional',
    tag: 'Fundamental',
    titulo: 'Desafio OAB: Direito Constitucional (20 Questões)',
    descricao:
      'Controle de constitucionalidade, ações constitucionais, direitos fundamentais e repartição de competências.',
    categoria: 'Por Disciplina (21)',
    questoesCount: 20,
    duracaoMinutos: 45,
    gratuito: false,
    disciplinasAlvo: ['Constitucional'],
  },
  {
    id: 'disc-civil',
    tag: 'Material',
    titulo: 'Desafio OAB: Direito Civil (20 Questões)',
    descricao:
      'Parte geral, obrigações, contratos, responsabilidade civil, família e sucessões.',
    categoria: 'Por Disciplina (21)',
    questoesCount: 20,
    duracaoMinutos: 45,
    gratuito: false,
    disciplinasAlvo: ['Civil'],
  },
  {
    id: 'disc-processo-civil',
    tag: 'Processual',
    titulo: 'Desafio OAB: Processo Civil (20 Questões)',
    descricao:
      'Recursos no CPC/15, tutelas de urgência, cumprimento de sentença e precedentes obrigatórios.',
    categoria: 'Por Disciplina (21)',
    questoesCount: 20,
    duracaoMinutos: 45,
    gratuito: false,
    disciplinasAlvo: ['Processo Civil'],
  },
  {
    id: 'disc-penal',
    tag: 'Material',
    titulo: 'Desafio OAB: Direito Penal (20 Questões)',
    descricao:
      'Teoria do crime, tipicidade, excludentes, concurso de pessoas e crimes contra a pessoa e patrimônio.',
    categoria: 'Por Disciplina (21)',
    questoesCount: 20,
    duracaoMinutos: 45,
    gratuito: false,
    disciplinasAlvo: ['Penal'],
  },
  {
    id: 'disc-processo-penal',
    tag: 'Processual',
    titulo: 'Desafio OAB: Processo Penal (20 Questões)',
    descricao:
      'Inquérito policial, ação penal pública, prisões cautelares, Tribunal do Júri e recursos criminais.',
    categoria: 'Por Disciplina (21)',
    questoesCount: 20,
    duracaoMinutos: 45,
    gratuito: false,
    disciplinasAlvo: ['Processo Penal'],
  },
  {
    id: 'disc-lep',
    tag: 'Execução Penal',
    titulo: 'Desafio OAB & Concursos: Lei de Execução Penal (LEP) (20 Questões)',
    descricao:
      'Lei nº 7.210/1984, progressão pós-Pacote Anticrime, saídas temporárias (Lei 14.843/2024), remição e RDD.',
    categoria: 'Por Disciplina (21)',
    questoesCount: 20,
    duracaoMinutos: 45,
    gratuito: false,
    disciplinasAlvo: ['Execução Penal', 'Penal', 'Processo Penal'],
  },
  {
    id: 'disc-trabalho',
    tag: 'Material',
    titulo: 'Desafio OAB: Direito do Trabalho (20 Questões)',
    descricao:
      'CLT pós-reforma, jornada de trabalho, verbas rescisórias, equiparação e estabilidades.',
    categoria: 'Por Disciplina (21)',
    questoesCount: 20,
    duracaoMinutos: 45,
    gratuito: false,
    disciplinasAlvo: ['Trabalho'],
  },
  {
    id: 'disc-processo-trabalho',
    tag: 'Processual',
    titulo: 'Desafio OAB: Processo do Trabalho (20 Questões)',
    descricao:
      'Ritos ordinário e sumaríssimo, audiência trabalhista, recurso ordinário e execução no TST.',
    categoria: 'Por Disciplina (21)',
    questoesCount: 20,
    duracaoMinutos: 45,
    gratuito: false,
    disciplinasAlvo: ['Processo do Trabalho'],
  },
  {
    id: 'disc-administrativo',
    tag: 'Material',
    titulo: 'Desafio OAB: Direito Administrativo (20 Questões)',
    descricao:
      'Nova Lei 14.133/21, atos administrativos, responsabilidade do Estado e nova Lei de Improbidade.',
    categoria: 'Por Disciplina (21)',
    questoesCount: 20,
    duracaoMinutos: 45,
    gratuito: false,
    disciplinasAlvo: ['Administrativo'],
  },
  {
    id: 'disc-tributario',
    tag: 'Material',
    titulo: 'Desafio OAB: Direito Tributário (20 Questões)',
    descricao:
      'Imunidades tributárias, espécies de tributos, crédito tributário, decadência e prescrição no CTN.',
    categoria: 'Por Disciplina (21)',
    questoesCount: 20,
    duracaoMinutos: 45,
    gratuito: false,
    disciplinasAlvo: ['Tributário'],
  },
  {
    id: 'disc-empresarial',
    tag: 'Material',
    titulo: 'Desafio OAB: Direito Empresarial (20 Questões)',
    descricao:
      'Sociedades limitadas, títulos de crédito, recuperação judicial e processo de falência.',
    categoria: 'Por Disciplina (21)',
    questoesCount: 20,
    duracaoMinutos: 45,
    gratuito: false,
    disciplinasAlvo: ['Empresarial'],
  },
  {
    id: 'disc-ambiental',
    tag: 'Especializada',
    titulo: 'Desafio OAB: Direito Ambiental (15 Questões)',
    descricao:
      'Princípios da precaução, licenciamento, responsabilidade ecológica tríplice e Código Florestal.',
    categoria: 'Por Disciplina (21)',
    questoesCount: 15,
    duracaoMinutos: 30,
    gratuito: false,
    disciplinasAlvo: ['Ambiental'],
  },
  {
    id: 'disc-internacional',
    tag: 'Especializada',
    titulo: 'Desafio OAB: Direito Internacional (15 Questões)',
    descricao:
      'Tratados internacionais, extradição, homologação de sentença estrangeira e Lei de Migração.',
    categoria: 'Por Disciplina (21)',
    questoesCount: 15,
    duracaoMinutos: 30,
    gratuito: false,
    disciplinasAlvo: ['Internacional'],
  },
  {
    id: 'disc-direitos-humanos',
    tag: 'Fundamental',
    titulo: 'Desafio OAB: Direitos Humanos (15 Questões)',
    descricao:
      'Pacto de San José da Costa Rica, controle de convencionalidade e Sistema Interamericano.',
    categoria: 'Por Disciplina (21)',
    questoesCount: 15,
    duracaoMinutos: 30,
    gratuito: false,
    disciplinasAlvo: ['Direitos Humanos'],
  },
  {
    id: 'disc-consumidor',
    tag: 'Especializada',
    titulo: 'Desafio OAB: Direito do Consumidor (15 Questões)',
    descricao:
      'CDC, responsabilidade pelo fato e vício, direito de arrependimento e práticas abusivas.',
    categoria: 'Por Disciplina (21)',
    questoesCount: 15,
    duracaoMinutos: 30,
    gratuito: false,
    disciplinasAlvo: ['Consumidor'],
  },
  {
    id: 'disc-eca',
    tag: 'Especializada',
    titulo: 'Desafio OAB: ECA (15 Questões)',
    descricao:
      'Ato infracional, medidas socioeducativas, internação, acolhimento e adoção no ECA.',
    categoria: 'Por Disciplina (21)',
    questoesCount: 15,
    duracaoMinutos: 30,
    gratuito: false,
    disciplinasAlvo: ['ECA'],
  },
  {
    id: 'disc-previdenciario',
    tag: 'Especializada',
    titulo: 'Desafio OAB: Direito Previdenciário (15 Questões)',
    descricao:
      'Segurados do RGPS, benefícios, pensão por morte e regras da Reforma da Previdência (EC 103/19).',
    categoria: 'Por Disciplina (21)',
    questoesCount: 15,
    duracaoMinutos: 30,
    gratuito: false,
    disciplinasAlvo: ['Previdenciário'],
  },
  {
    id: 'disc-financeiro',
    tag: 'Especializada',
    titulo: 'Desafio OAB: Direito Financeiro (15 Questões)',
    descricao:
      'PPA, LDO, LOA, Lei de Responsabilidade Fiscal e regras constitucionais de precatórios.',
    categoria: 'Por Disciplina (21)',
    questoesCount: 15,
    duracaoMinutos: 30,
    gratuito: false,
    disciplinasAlvo: ['Financeiro'],
  },
  {
    id: 'disc-eleitoral',
    tag: 'Especializada',
    titulo: 'Desafio OAB: Direito Eleitoral (15 Questões)',
    descricao:
      'Condições de elegibilidade, causas de inelegibilidade, Lei da Ficha Limpa e ações eleitorais.',
    categoria: 'Por Disciplina (21)',
    questoesCount: 15,
    duracaoMinutos: 30,
    gratuito: false,
    disciplinasAlvo: ['Eleitoral'],
  },
  {
    id: 'disc-filosofia',
    tag: 'Fundamental',
    titulo: 'Desafio OAB: Filosofia do Direito (15 Questões)',
    descricao:
      'Jusnaturalismo, positivismo kelseniano, Dworkin, Robert Alexy e hermenêutica filosófica.',
    categoria: 'Por Disciplina (21)',
    questoesCount: 15,
    duracaoMinutos: 30,
    gratuito: false,
    disciplinasAlvo: ['Filosofia'],
  },
];

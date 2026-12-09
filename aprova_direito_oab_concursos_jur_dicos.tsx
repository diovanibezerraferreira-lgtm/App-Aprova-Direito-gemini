import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Scale,
  BookOpen,
  Trophy,
  Clock,
  Sparkles,
  CheckCircle2,
  XCircle,
  ChevronRight,
  ChevronLeft,
  Flame,
  Target,
  Send,
  X,
  Filter,
  Play,
  Flag,
  RotateCcw,
  User,
  BarChart3,
  GraduationCap,
  ShieldCheck,
  Menu,
  Search,
  Check,
  Crown,
  FileText,
  Landmark,
  Briefcase,
  Calendar,
  HelpCircle,
  ArrowRight,
  Award,
  BookMarked,
  PenTool,
  Layers,
  CheckSquare,
  Square,
  MessageSquare,
  ChevronDown,
  ChevronUp,
  Star
} from 'lucide-react';

// ============================================================================
// TIPOS E INTERFACES
// ============================================================================

type NavTab =
  | 'inicio'
  | 'oab'
  | 'concursos'
  | 'questoes'
  | 'simulados'
  | 'pecas'
  | 'apostilas'
  | 'desempenho'
  | 'plano'
  | 'suporte';

type Discipline =
  | 'Todas'
  | 'Ética Profissional'
  | 'Direito Constitucional'
  | 'Direito Civil'
  | 'Processo Civil'
  | 'Direito Penal'
  | 'Processo Penal'
  | 'Direito Administrativo'
  | 'Direito do Trabalho'
  | 'Direito Tributário'
  | 'Direito Empresarial';

type ExamBoard = 'Todas' | 'FGV' | 'CESPE/CEBRASPE' | 'FCC' | 'VUNESP';
type TrackType = 'Todas' | 'OAB' | 'Concursos';

interface Question {
  id: string;
  track: 'OAB' | 'Concursos';
  discipline: Exclude<Discipline, 'Todas'>;
  subject: string;
  board: Exclude<ExamBoard, 'Todas'>;
  year: number;
  statement: string;
  options: string[];
  correctIndex: number;
  legalBasis: string;
  explanation: string;
}

interface PracticalCase {
  id: string;
  area: string;
  exam: string;
  pieceName: string;
  title: string;
  statement: string;
  checklist: { criterion: string; legalBasis: string; points: number }[];
  modelSkeleton: {
    enderecamento: string;
    qualificacao: string;
    fatos: string;
    direito: string;
    pedidos: string;
    fechamento: string;
  };
}

interface StudyGuide {
  id: string;
  discipline: string;
  title: string;
  pages: number;
  readTime: string;
  tag: string;
  summary: string;
  keyArticles: { article: string; description: string }[];
  bindingPrecedents: string[];
  contentSections: { heading: string; body: string }[];
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

interface AIContextPayload {
  type: 'question' | 'piece' | 'guide';
  title: string;
  subtitle: string;
  contextText: string;
  questionObj?: Question;
}

interface LeaderboardEntry {
  id: string;
  name: string;
  avatarInitials: string;
  points: number;
  examsCompleted: number;
  accuracy: number;
  streak: number;
  isCurrentUser?: boolean;
  targetExam: string;
}

interface ExamResult {
  score: number;
  totalQuestions: number;
  correctCount: number;
  timeSpentSeconds: number;
  pointsEarned: number;
  byDiscipline: Record<string, { correct: number; total: number }>;
  answers: Record<string, number>;
  questions: Question[];
}

// ============================================================================
// BANCO DE QUESTÕES JURÍDICAS COMENTADAS (OAB & CONCURSOS)
// ============================================================================

const LEGAL_QUESTIONS: Question[] = [
  {
    id: 'q1',
    track: 'OAB',
    discipline: 'Direito Constitucional',
    subject: 'Direitos e Garantias Fundamentais',
    board: 'FGV',
    year: 2025,
    statement:
      'Durante operação policial de rotina, sem mandado judicial e sem situação de flagrante delito, desastre ou necessidade de prestar socorro, agentes públicos ingressaram na residência de Carlos às 23h, alegando suspeita genérica de armazenamento de mercadorias irregulares. À luz da Constituição Federal de 1988, a conduta dos agentes é:',
    options: [
      'Lícita, pois o poder de polícia administrativo autoriza o ingresso domiciliar a qualquer hora mediante suspeita.',
      'Ilícita, pois a casa é asilo inviolável do indivíduo, nela ninguém podendo penetrar sem consentimento do morador, salvo em flagrante delito ou desastre, ou para prestar socorro, ou, durante o dia, por determinação judicial.',
      'Lícita, desde que os agentes lavrem auto circunstanciado da diligência no prazo de 24 horas ao juiz.',
      'Ilícita apenas pelo horário noturno, sendo permitido o ingresso sem mandado judicial durante o dia por autoridade policial.'
    ],
    correctIndex: 1,
    legalBasis: 'Art. 5º, inciso XI, da Constituição Federal de 1988',
    explanation:
      'A inviolabilidade domiciliar é garantia fundamental expressa no art. 5º, XI, da CF/88. Sem consentimento do morador, o ingresso só ocorre a qualquer hora em flagrante delito, desastre ou para prestar socorro; ou, exclusivamente durante o dia, mediante determinação judicial.'
  },
  {
    id: 'q2',
    track: 'OAB',
    discipline: 'Ética Profissional',
    subject: 'Direitos e Prerrogativas do Advogado',
    board: 'FGV',
    year: 2025,
    statement:
      'Dr. Henrique, advogado regularmente inscrito na OAB, compareceu à Delegacia de Polícia para examinar autos de inquérito policial já documentado, no qual seu cliente figura como investigado. O Delegado negou vista sob o argumento de sigilo e ausência de procuração nos autos. Nos termos do Estatuto da Advocacia e da OAB (Lei nº 8.906/94), assinale a afirmativa correta:',
    options: [
      'A negativa é legítima, pois o sigilo inquisitorial impede o acesso sem autorização judicial.',
      'O advogado tem direito de examinar, mesmo sem procuração, autos de flagrante e de investigações de qualquer natureza, findos ou em andamento, ainda que conclusos à autoridade, podendo copiar peças e tomar apontamentos, salvo se decretado sigilo judicial.',
      'O acesso sem procuração restringe-se aos processos judiciais eletrônicos.',
      'O advogado somente terá vista dos autos após o indiciamento formal pela autoridade policial.'
    ],
    correctIndex: 1,
    legalBasis: 'Art. 7º, XIV e § 10, da Lei nº 8.906/1994 e Súmula Vinculante 14 do STF',
    explanation:
      'O art. 7º, XIV, do Estatuto da OAB garante ao advogado examinar, em qualquer instituição responsável por conduzir investigação, mesmo sem procuração, autos de flagrante e de investigações de qualquer natureza, findos ou em andamento. A procuração somente é exigida quando decretado sigilo judicial (§ 10).'
  },
  {
    id: 'q3',
    track: 'OAB',
    discipline: 'Direito Penal',
    subject: 'Excludentes de Ilicitude',
    board: 'FGV',
    year: 2024,
    statement:
      'Mariana, ao caminhar por uma rua deserta à noite, foi abordada por um assaltante armado com faca que anunciou o roubo e avançou contra ela. Para defender-se, Mariana utilizou spray de pimenta e empurrou o agressor, fazendo-o cair e sofrer lesão corporal leve. Segundo o Código Penal Brasileiro:',
    options: [
      'Mariana responderá por lesão corporal leve privilegiada.',
      'A conduta de Mariana é atípica por ausência de dolo.',
      'Mariana agiu amparada pela excludente de ilicitude da legítima defesa, utilizando moderadamente dos meios necessários para repelir injusta agressão, atual ou iminente, a direito seu.',
      'Configura-se estado de necessidade, pois sacrificou bem jurídico alheio para salvar patrimônio.'
    ],
    correctIndex: 2,
    legalBasis: 'Art. 23, inciso II, e Art. 25 do Código Penal',
    explanation:
      'Entende-se em legítima defesa quem, usando moderadamente dos meios necessários, repele injusta agressão, atual ou iminente, a direito seu ou de outrem (art. 25 do CP).'
  },
  {
    id: 'q4',
    track: 'Concursos',
    discipline: 'Direito Civil',
    subject: 'Prescrição e Decadência',
    board: 'CESPE/CEBRASPE',
    year: 2025,
    statement:
      'Acerca da prescrição e da decadência no Código Civil Brasileiro (Lei nº 10.406/2002), assinale a opção correta:',
    options: [
      'Os prazos de prescrição podem ser alterados por acordo entre as partes mediante escritura pública.',
      'A renúncia da prescrição pode ser expressa ou tácita, e só valerá, sendo feita, sem prejuízo de terceiro, depois que a prescrição se consumar.',
      'A prescrição iniciada contra uma pessoa não continua a correr contra o seu sucessor.',
      'Aplicam-se à decadência todas as causas que impedem, suspendem ou interrompem a prescrição.'
    ],
    correctIndex: 1,
    legalBasis: 'Art. 191, Art. 192, Art. 196 e Art. 207 do Código Civil',
    explanation:
      'Conforme o art. 191 do CC, a renúncia da prescrição pode ser expressa ou tácita, e só valerá, sendo feita, sem prejuízo de terceiro, depois que a prescrição se consumar. Prazos prescricionais são inalteráveis por acordo (art. 192).'
  },
  {
    id: 'q5',
    track: 'Concursos',
    discipline: 'Direito Administrativo',
    subject: 'Poderes e Atos Administrativos',
    board: 'VUNESP',
    year: 2025,
    statement:
      'Determinado Secretário Estadual constatou que um ato administrativo praticado por subordinado continha vício insanável de ilegalidade quanto ao objeto. Com base no princípio da autotutela administrativa e na jurisprudência do STF:',
    options: [
      'A Administração deve revogar o ato administrativo, produzindo efeitos ex nunc.',
      'A Administração deve anular o ato ilegal, produzindo efeitos ex tunc (retroativos à origem), respeitados os direitos de terceiros de boa-fé.',
      'A Administração somente poderá invalidar o ato mediante ação judicial anulatória.',
      'O ato administrativo ilegal convalida-se automaticamente após 30 dias.'
    ],
    correctIndex: 1,
    legalBasis: 'Súmula 473 do STF e Art. 53 da Lei nº 9.784/1999',
    explanation:
      'Pela Súmula 473 do STF, a Administração deve anular seus próprios atos quando eivados de vício de legalidade (efeitos ex tunc), e pode revogá-los por conveniência ou oportunidade (efeitos ex nunc).'
  },
  {
    id: 'q6',
    track: 'OAB',
    discipline: 'Processo Civil',
    subject: 'Tutela Provisória',
    board: 'FGV',
    year: 2025,
    statement:
      'Em ação ordinária visando ao fornecimento urgente de medicamento indispensável à vida do autor, o advogado requereu tutela provisória de urgência antecipada. Segundo o CPC/2015, para a concessão dessa tutela exige-se:',
    options: [
      'Apenas a demonstração do perigo de dano, dispensada a probabilidade do direito.',
      'Prova documental irrefutável e trânsito em julgado de precedente vinculante.',
      'Elementos que evidenciem a probabilidade do direito e o perigo de dano ou o risco ao resultado útil do processo, vedada a concessão se houver perigo de irreversibilidade, ressalvada a ponderação de bens em casos extremos como o direito à vida.',
      'A citação e oitiva obrigatória do réu no prazo de 15 dias úteis antes de qualquer decisão.'
    ],
    correctIndex: 2,
    legalBasis: 'Art. 300, caput e § 3º, do CPC (Lei nº 13.105/2015)',
    explanation:
      'O art. 300 do CPC exige probabilidade do direito (fumus boni iuris) e perigo de dano ou risco ao resultado útil do processo (periculum in mora). A vedação à irreversibilidade (§ 3º) é mitigada diante da irreversibilidade recíproca envolvendo direito à saúde/vida.'
  },
  {
    id: 'q7',
    track: 'OAB',
    discipline: 'Direito do Trabalho',
    subject: 'Jornada de Trabalho e Horas Extras',
    board: 'FGV',
    year: 2025,
    statement:
      'Conforme a Consolidação das Leis do Trabalho (CLT), com a redação dada pela Reforma Trabalhista (Lei nº 13.467/2017), o tempo despendido pelo empregado desde a sua residência até a efetiva ocupação do posto de trabalho e para o seu retorno, caminhando ou por qualquer meio de transporte, inclusive o fornecido pelo empregador:',
    options: [
      'Será computado na jornada de trabalho como horas in itinere sempre que o local for de difícil acesso.',
      'Não será computado na jornada de trabalho, por não ser tempo à disposição do empregador.',
      'Será computado pela metade caso o empregador forneça transporte fretado.',
      'Integra o salário-base para todos os efeitos legais.'
    ],
    correctIndex: 1,
    legalBasis: 'Art. 58, § 2º, da CLT (redação da Lei nº 13.467/2017)',
    explanation:
      'O art. 58, § 2º, da CLT extinguiu as horas in itinere: o tempo despendido pelo empregado desde a residência até a efetiva ocupação do posto de trabalho e para o retorno não será computado na jornada, por não ser tempo à disposição do empregador.'
  },
  {
    id: 'q8',
    track: 'Concursos',
    discipline: 'Processo Penal',
    subject: 'Prisões Cautelares',
    board: 'CESPE/CEBRASPE',
    year: 2025,
    statement:
      'De acordo com o Código de Processo Penal (com as alterações do Pacote Anticrime - Lei nº 13.964/2019), sobre a decretação da prisão preventiva, assinale a alternativa correta:',
    options: [
      'O juiz pode decretar a prisão preventiva de ofício durante a fase de inquérito policial e no curso da ação penal.',
      'A prisão preventiva poderá ser decretada de ofício pelo juiz apenas no curso da instrução criminal.',
      'Em nenhuma hipótese o juiz poderá decretar a prisão preventiva de ofício, dependendo sempre de requerimento do Ministério Público, do querelante ou do assistente, ou de representação da autoridade policial.',
      'A decisão que decreta a prisão preventiva dispensa fundamentação concreta quando o crime for hediondo.'
    ],
    correctIndex: 2,
    legalBasis: 'Art. 311 e Art. 315, § 2º, do Código de Processo Penal',
    explanation:
      'Com a Lei nº 13.964/2019, o art. 311 do CPP passou a vedar expressamente a decretação da prisão preventiva de ofício pelo magistrado tanto na fase investigatória quanto na fase processual, preservando o sistema acusatório.'
  },
  {
    id: 'q9',
    track: 'OAB',
    discipline: 'Direito Tributário',
    subject: 'Princípios Constitucionais Tributários',
    board: 'FGV',
    year: 2024,
    statement:
      'Determinado Estado da Federação publicou lei ordinária em 15 de novembro de 2025 majorando a alíquota do IPVA. Considerando as limitações constitucionais ao poder de tributar relativas à anterioridade, a cobrança da nova alíquota majorada poderá ocorrer a partir de:',
    options: [
      '1º de janeiro de 2026, pois a majoração do IPVA se submete apenas à anterioridade anual (de exercício), sendo exceção à anterioridade nonagesimal.',
      '13 de fevereiro de 2026, após decorridos 90 dias da publicação da lei.',
      'Imediatamente na data da publicação da lei, por se tratar de imposto estadual.',
      '1º de janeiro de 2027, exigindo-se lei complementar.'
    ],
    correctIndex: 0,
    legalBasis: 'Art. 150, inciso III, alíneas "b" e "c", e § 1º, da CF/88',
    explanation:
      'Nos termos do art. 150, § 1º, da CF/88, a fixação da base de cálculo do IPVA e do IPTU constitui exceção à anterioridade nonagesimal, submetendo-se apenas à anterioridade anual. Assim, publicada em novembro de 2025, vale já a partir de 1º de janeiro de 2026.'
  },
  {
    id: 'q10',
    track: 'Concursos',
    discipline: 'Direito Empresarial',
    subject: 'Títulos de Crédito e Recuperação Judicial',
    board: 'FCC',
    year: 2025,
    statement:
      'Nos termos da Lei nº 11.101/2005 (Lei de Recuperação de Empresas e Falências), o deferimento do processamento da recuperação judicial suspende o curso da prescrição e de todas as ações e execuções em face do devedor (stay period) pelo prazo de:',
    options: [
      '90 dias, improrrogáveis em qualquer hipótese.',
      '180 dias, prorrogável por igual período, uma única vez, em caráter excepcional, desde que o devedor não haja concorrido com a superação do lapso temporal.',
      '360 dias corridos, renováveis automaticamente até a homologação do plano.',
      '60 dias úteis, aplicando-se inclusive aos créditos fiscais e tributários.'
    ],
    correctIndex: 1,
    legalBasis: 'Art. 6º, inciso II e § 4º, da Lei nº 11.101/2005',
    explanation:
      'O art. 6º, § 4º, da Lei 11.101/2005 estabelece que a suspensão (stay period) perdura pelo prazo de 180 dias, prorrogável por igual período, uma única vez, em caráter excepcional, desde que o devedor não haja concorrido com a superação do lapso temporal.'
  }
];

// ============================================================================
// CASOS PRÁTICOS PARA O LABORATÓRIO DE PEÇAS PROCESSUAIS (2ª FASE OAB)
// ============================================================================

const PRACTICAL_CASES: PracticalCase[] = [
  {
    id: 'peca-const',
    area: 'Direito Constitucional',
    exam: 'OAB 2ª Fase - Exame 42º',
    pieceName: 'Mandado de Segurança Individual com Pedido Liminar',
    title: 'Negativa Ilegal de Fornecimento de Medicamento de Alto Custo Registrado na ANVISA',
    statement:
      'Joana, idosa de 68 anos, hipossuficiente econômica, foi diagnosticada com doença grave e rara. Seu médico assistente vinculado ao SUS prescreveu medicamento imprescindível à manutenção de sua vida, devidamente registrado na ANVISA, porém não incorporado às listas do SUS. Ao requerer administrativamente o fármaco junto à Secretaria Estadual de Saúde, o Secretário de Estado indeferiu formalmente o pedido por escrito há 10 dias, alegando reserva do possível e ausência na lista RENAME. Diante da urgência e da prova documental pré-constituída, redija a peça processual cabível para assegurar imediatamente o direito líquido e certo de Joana.',
    checklist: [
      { criterion: 'Endereçamento ao Juízo Cível / Fazenda Pública da Comarca competente', legalBasis: 'Art. 319, I, CPC', points: 1.0 },
      { criterion: 'Identificação correta da peça: Mandado de Segurança com Pedido Liminar', legalBasis: 'Art. 5º, LXIX, CF/88 e Lei 12.016/09', points: 1.5 },
      { criterion: 'Indicação correta da Autoridade Coatora (Secretário Estadual de Saúde) e Pessoa Jurídica (Estado)', legalBasis: 'Art. 6º, caput, Lei 12.016/09', points: 1.5 },
      { criterion: 'Fundamentação do Direito à Saúde e Dignidade da Pessoa Humana + Tema 106/STJ e Tema 500/STF', legalBasis: 'Art. 6º e Art. 196, CF/88', points: 2.5 },
      { criterion: 'Requerimento de Medida Liminar (Fumus Boni Iuris e Periculum in Mora)', legalBasis: 'Art. 7º, III, Lei 12.016/09', points: 2.0 },
      { criterion: 'Pedidos finais: notificação da autoridade, ciência ao órgão de representação judicial, oitiva do MP e concessão definitiva da segurança', legalBasis: 'Art. 7º, I e II, e Art. 12, Lei 12.016/09', points: 1.5 }
    ],
    modelSkeleton: {
      enderecamento: 'EXCELENTÍSSIMO(A) SENHOR(A) DOUTOR(A) JUIZ(A) DE DIREITO DA ___ VARA DA FAZENDA PÚBLICA DA COMARCA DE ...',
      qualificacao: 'JOANA, nacionalidade, estado civil, aposentada, portadora do RG nº ... e CPF nº ..., residente e domiciliada em ..., vem, respeitosamente, à presença de Vossa Excelência, por meio de seu advogado infra-assinado (procuração anexa), impetrar o presente MANDADO DE SEGURANÇA COM PEDIDO DE MEDIDA LIMINAR, com fulcro no art. 5º, inciso LXIX, da Constituição Federal e na Lei nº 12.016/2009, contra ato ilegal praticado pelo SECRETÁRIO DE ESTADO DA SAÚDE, autoridade coatora vinculada ao ESTADO DE ...',
      fatos: 'A Impetrante, idosa de 68 anos e hipossuficiente, foi diagnosticada com grave enfermidade, recebendo prescrição médica fundamentada para uso contínuo de medicamento registrado na ANVISA. Contudo, o pedido administrativo foi indeferido há 10 dias pela autoridade coatora sob alegação genérica de reserva do possível.',
      direito: 'O direito à saúde é direito fundamental social (art. 6º e art. 196 da CF/88), constituindo dever solidário dos entes federativos. A prova pré-constituída demonstra a imprescindibilidade do fármaco, o registro na ANVISA e a incapacidade financeira da Impetrante, preenchendo os requisitos consolidados pelos Tribunais Superiores. Presentes o fumus boni iuris e o periculum in mora para concessão da liminar (art. 7º, III, Lei 12.016/09).',
      pedidos: 'Diante do exposto, requer: a) concessão da gratuidade da justiça; b) deferimento da medida liminar inaudita altera parte para determinar o fornecimento imediato do medicamento; c) notificação da autoridade coatora para prestar informações em 10 dias; d) ciência ao órgão de representação judicial do Estado; e) intimação do Ministério Público; f) ao final, a concessão definitiva da segurança.',
      fechamento: 'Dá-se à causa o valor de R$ 1.000,00.\nTermos em que, pede deferimento.\nLocal, data.\nAdvogado(a) - OAB/UF nº ...'
    }
  },
  {
    id: 'peca-penal',
    area: 'Direito Penal',
    exam: 'OAB 2ª Fase - Exame 41º',
    pieceName: 'Resposta à Acusação',
    title: 'Atipicidade Material (Princípio da Insignificância) e Nulidade de Prova Ilícita',
    statement:
      'Pedro, primário e de bons antecedentes, foi denunciado pelo Ministério Público pela prática de furto simples (art. 155, caput, CP) após subtrair de um supermercado dois pacotes de macarrão avaliados em R$ 12,00, integralmente restituídos ao estabelecimento. A denúncia foi recebida pelo Juízo da 2ª Vara Criminal e Pedro foi citado pessoalmente há 5 dias, constituindo você como advogado(a). Redija a peça processual privativa de advogado cabível neste momento processual.',
    checklist: [
      { criterion: 'Endereçamento ao Juízo da 2ª Vara Criminal da Comarca competente', legalBasis: 'Art. 396 do CPP', points: 1.0 },
      { criterion: 'Identificação correta da peça: Resposta à Acusação (prazo de 10 dias)', legalBasis: 'Art. 396 e Art. 396-A do CPP', points: 2.0 },
      { criterion: 'Tese de mérito: Absolvição Sumária por atipicidade material da conduta (Princípio da Insignificância)', legalBasis: 'Art. 397, inciso III, do CPP', points: 3.5 },
      { criterion: 'Demonstração dos 4 vetores objetivos do STF (mínima ofensividade, nenhuma periculosidade social, reduzidíssimo grau de reprovabilidade, inexpressividade da lesão)', legalBasis: 'Jurisprudência STF/STJ', points: 2.0 },
      { criterion: 'Pedidos: Absolvição sumária (art. 397, III, CPP) e, subsidiariamente, produção de provas e arrolamento de testemunhas', legalBasis: 'Art. 396-A e Art. 397, CPP', points: 1.5 }
    ],
    modelSkeleton: {
      enderecamento: 'EXCELENTÍSSIMO(A) SENHOR(A) DOUTOR(A) JUIZ(A) DE DIREITO DA 2ª VARA CRIMINAL DA COMARCA DE ...',
      qualificacao: 'PEDRO, já qualificado nos autos do processo-crime nº ..., vem, respeitosamente, à presença de Vossa Excelência, por seu advogado infra-assinado, apresentar RESPOSTA À ACUSAÇÃO, tempestivamente, com fundamento nos artigos 396 e 396-A do Código de Processo Penal.',
      fatos: 'O Acusado foi denunciado pela suposta prática do delito previsto no art. 155, caput, do Código Penal, em razão da subtração de bens alimentícios avaliados em apenas R$ 12,00, os quais foram integralmente restituídos, sendo o Réu primário e portador de bons antecedentes.',
      direito: 'Impõe-se a absolvição sumária do Acusado nos termos do art. 397, inciso III, do CPP, uma vez que o fato narrado evidentemente não constitui crime por ausência de tipicidade material. Incide plenamente o Princípio da Insignificância, presentes todos os vetores estabelecidos pelo STF: mínima ofensividade da conduta, ausência de periculosidade social, reduzidíssimo grau de reprovabilidade e inexpressividade da lesão jurídica.',
      pedidos: 'Ante o exposto, requer: a) a absolvição sumária de Pedro, com fulcro no art. 397, inciso III, do CPP; b) subsidiariamente, caso não seja este o entendimento, a produção de todas as provas em direito admitidas, especialmente a oitiva das testemunhas abaixo arroladas.',
      fechamento: 'Termos em que, pede deferimento.\nLocal, data.\nAdvogado(a) - OAB/UF nº ...'
    }
  }
];

// ============================================================================
// BIBLIOTECA DE MANUAIS & APOSTILAS ESQUEMATIZADAS
// ============================================================================

const STUDY_GUIDES: StudyGuide[] = [
  {
    id: 'guide-const',
    discipline: 'Direito Constitucional',
    title: 'Manual Esquematizado: Controle de Constitucionalidade no Brasil',
    pages: 18,
    readTime: '12 min de leitura',
    tag: 'Alta Incidência FGV',
    summary:
      'Guia definitivo sobre controle difuso e concentrado (ADI, ADC, ADPF e ADO), legitimados universais vs. especiais e modulação de efeitos.',
    keyArticles: [
      { article: 'Art. 97, CF/88', description: 'Cláusula de Reserva de Plenário (Full Bench) nos Tribunais.' },
      { article: 'Art. 102, I, "a", CF/88', description: 'Competência originária do STF para processar e julgar ADI e ADC.' },
      { article: 'Art. 103, I a IX, CF/88', description: 'Rol taxativo dos legitimados ativos para o controle concentrado.' }
    ],
    bindingPrecedents: [
      'Súmula Vinculante 10: Viola a cláusula de reserva de plenário a decisão de órgão fracionário que, embora não declare expressamente a inconstitucionalidade, afasta sua incidência no todo ou em parte.'
    ],
    contentSections: [
      {
        heading: '1. Controle Difuso (Concreto) vs. Concentrado (Abstrato)',
        body: 'No controle difuso, qualquer juiz ou tribunal pode reconhecer a inconstitucionalidade incidentalmente no caso concreto, produzindo efeitos inter partes e ex tunc. Já no controle concentrado perante o STF (ADI, ADC, ADPF, ADO), o objeto principal é a própria validade da norma em tese, gerando efeitos erga omnes e vinculantes.'
      },
      {
        heading: '2. Legitimados Universais x Legitimados Especiais (Art. 103, CF)',
        body: 'Legitimados Universais (não precisam demonstrar pertinência temática): Presidente da República, Mesas do Senado e da Câmara, Procurador-Geral da República, Conselho Federal da OAB e Partido Político com representação no Congresso. Legitimados Especiais (exigem pertinência temática): Governadores, Mesas de Assembleias Legislativas/CLDF e Confederações Sindicais ou Entidades de Classe de âmbito nacional.'
      }
    ]
  },
  {
    id: 'guide-etica',
    discipline: 'Ética Profissional',
    title: 'Apostila Estratégica: Prerrogativas, Incompatibilidades e Infrações OAB',
    pages: 22,
    readTime: '15 min de leitura',
    tag: '8 Questões na OAB',
    summary:
      'Síntese objetiva dos temas campeões de cobrança pela FGV em Ética Profissional, garantindo pontuação máxima na 1ª Fase.',
    keyArticles: [
      { article: 'Art. 7º, Lei 8.906/94', description: 'Direitos e prerrogativas fundamentais do advogado no exercício profissional.' },
      { article: 'Art. 28, Lei 8.906/94', description: 'Hipóteses de incompatibilidade (proibição total para advogar).' },
      { article: 'Art. 30, Lei 8.906/94', description: 'Hipóteses de impedimento (proibição parcial para advogar).' }
    ],
    bindingPrecedents: [
      'Súmula Vinculante 14: É direito do defensor, no interesse do representado, ter acesso amplo aos elementos de prova que, já documentados em procedimento investigatório, digam respeito ao exercício do direito de defesa.'
    ],
    contentSections: [
      {
        heading: '1. Incompatibilidade (Art. 28) vs. Impedimento (Art. 30)',
        body: 'A incompatibilidade gera proibição total para a advocacia (ex: Chefes do Executivo, membros do Poder Judiciário e MP, policiais de qualquer natureza, gerentes de instituições financeiras). O impedimento gera proibição parcial (ex: servidores da administração direta/indireta contra a Fazenda Pública que os remunera; membros do Poder Legislativo contra ou a favor de pessoas jurídicas de direito público).'
      },
      {
        heading: '2. Sanções Disciplinares (Censura, Suspensão e Exclusão)',
        body: 'Censura aplica-se às infrações mais leves (ex: violação ao Código de Ética, captação indevida de clientela). Suspensão (30 dias a 12 meses) ocorre em infrações médias ou reincidência (ex: reter abusivamente autos, recusar-se a prestar contas). Exclusão exige manifestação favorável de 2/3 dos membros do Conselho Seccional competente (ex: fazer falsa prova de requisitos para inscrição, crime infamante).'
      }
    ]
  },
  {
    id: 'guide-penal',
    discipline: 'Direito Penal',
    title: 'Manual de Teoria do Crime: Fato Típico, Ilicitude e Culpabilidade',
    pages: 16,
    readTime: '10 min de leitura',
    tag: 'Base Essencial',
    summary:
      'Estrutura analítica tripartite do crime, causas excludentes de ilicitude (art. 23 CP) e dirimentes da culpabilidade.',
    keyArticles: [
      { article: 'Art. 14, CP', description: 'Crime consumado e crime tentado (redução de 1/3 a 2/3).' },
      { article: 'Art. 23, CP', description: 'Excludentes de ilicitude: estado de necessidade, legítima defesa, estrito cumprimento de dever legal e exercício regular de direito.' },
      { article: 'Art. 26, CP', description: 'Inimputabilidade penal por doença mental ou desenvolvimento mental incompleto.' }
    ],
    bindingPrecedents: [
      'Súmula 174/STJ (Cancelada) & Súmula 443/STJ: O aumento na terceira fase de aplicação da pena no crime de roubo circunstanciado exige fundamentação concreta.'
    ],
    contentSections: [
      {
        heading: '1. Conceito Analítico Tripartite de Crime',
        body: 'Sob o prisma analítico, crime é fato típico, ilícito (antijurídico) e culpável. O fato típico compõe-se de conduta dolosa ou culposa, resultado, nexo causal e tipicidade (formal e material).'
      },
      {
        heading: '2. Diferença entre Legítima Defesa e Estado de Necessidade',
        body: 'Na legítima defesa (art. 25, CP), o agente repele injusta agressão humana, atual ou iminente, usando moderadamente dos meios necessários. No estado de necessidade (art. 24, CP), há conflito entre bens jurídicos lícitos diante de perigo atual não provocado voluntariamente pelo agente.'
      }
    ]
  }
];

// ============================================================================
// TRILHA OAB: 20 DISCIPLINAS OFICIAIS COM PESO NA PROVA FGV
// ============================================================================

const OAB_20_DISCIPLINES = [
  { name: 'Ética Profissional', questions: 8, group: 'Grupo A (Peso Máximo)', progress: 92 },
  { name: 'Direito Constitucional', questions: 6, group: 'Grupo A (Peso Máximo)', progress: 85 },
  { name: 'Direito Civil', questions: 6, group: 'Grupo A (Peso Máximo)', progress: 74 },
  { name: 'Processo Civil', questions: 6, group: 'Grupo A (Peso Máximo)', progress: 80 },
  { name: 'Direito Penal', questions: 6, group: 'Grupo A (Peso Máximo)', progress: 78 },
  { name: 'Processo Penal', questions: 6, group: 'Grupo A (Peso Máximo)', progress: 72 },
  { name: 'Direito Administrativo', questions: 5, group: 'Grupo A (Peso Máximo)', progress: 70 },
  { name: 'Direito do Trabalho', questions: 5, group: 'Grupo A (Peso Máximo)', progress: 82 },
  { name: 'Processo do Trabalho', questions: 5, group: 'Grupo A (Peso Máximo)', progress: 76 },
  { name: 'Direito Tributário', questions: 5, group: 'Grupo A (Peso Máximo)', progress: 68 },
  { name: 'Direito Empresarial', questions: 4, group: 'Grupo B (Estratégico)', progress: 65 },
  { name: 'Direitos Humanos', questions: 2, group: 'Grupo B (Estratégico)', progress: 88 },
  { name: 'Direito Internacional', questions: 2, group: 'Grupo B (Estratégico)', progress: 60 },
  { name: 'Direito Ambiental', questions: 2, group: 'Grupo B (Estratégico)', progress: 75 },
  { name: 'Estatuto da Criança e do Adolescente (ECA)', questions: 2, group: 'Grupo B (Estratégico)', progress: 84 },
  { name: 'Direito do Consumidor (CDC)', questions: 2, group: 'Grupo B (Estratégico)', progress: 90 },
  { name: 'Filosofia do Direito', questions: 2, group: 'Grupo C (Complementar)', progress: 70 },
  { name: 'Direito Eleitoral', questions: 2, group: 'Grupo C (Complementar)', progress: 66 },
  { name: 'Direito Previdenciário', questions: 2, group: 'Grupo C (Complementar)', progress: 71 },
  { name: 'Direito Financeiro', questions: 2, group: 'Grupo C (Complementar)', progress: 64 }
];

// ============================================================================
// CARREIRAS JURÍDICAS PARA ABA CONCURSOS
// ============================================================================

const LEGAL_CAREERS = [
  {
    id: 'magistratura',
    title: 'Magistratura Estadual & Federal',
    organ: 'ENAM / Tribunais de Justiça e TRFs',
    remuneration: 'R$ 33.689,11',
    mainSubjects: ['Constitucional', 'Civil', 'Processo Civil', 'Penal', 'Administrativo', 'Humanística'],
    questionsCount: 1450,
    badge: 'Carreira de Estado'
  },
  {
    id: 'mp',
    title: 'Ministério Público (Promotor de Justiça)',
    organ: 'MPEs e MPF',
    remuneration: 'R$ 33.689,11',
    mainSubjects: ['Penal', 'Processo Penal', 'Tutela Coletiva', 'Constitucional', 'Infância e Juventude'],
    questionsCount: 1280,
    badge: 'Alta Concorrência'
  },
  {
    id: 'defensoria',
    title: 'Defensoria Pública (Defensor Público)',
    organ: 'DPEs e DPU',
    remuneration: 'R$ 29.850,00',
    mainSubjects: ['Direitos Humanos', 'Penal', 'Execução Penal', 'Civil', 'Processo Civil', 'Consumidor'],
    questionsCount: 980,
    badge: 'Foco Direitos Humanos'
  },
  {
    id: 'delegado',
    title: 'Delegado de Polícia Civil e Federal',
    organ: 'PF e PCs Estaduais',
    remuneration: 'R$ 26.300,00',
    mainSubjects: ['Penal', 'Processo Penal', 'Constitucional', 'Administrativo', 'Legislação Penal Especial'],
    questionsCount: 1120,
    badge: 'Carreira Policial Jurídica'
  },
  {
    id: 'procuradorias',
    title: 'Procuradorias (PGE, PGM e AGU)',
    organ: 'Advocacia Pública',
    remuneration: 'R$ 28.400,00',
    mainSubjects: ['Administrativo', 'Tributário', 'Financeiro', 'Processo Civil', 'Constitucional'],
    questionsCount: 890,
    badge: 'Advocacia Pública'
  },
  {
    id: 'tribunais',
    title: 'Analista Judiciário - Área Judiciária',
    organ: 'TRFs, TRTs, TREs e STJ',
    remuneration: 'R$ 15.387,88',
    mainSubjects: ['Constitucional', 'Administrativo', 'Processo Civil', 'Processo Penal', 'Trabalho'],
    questionsCount: 1640,
    badge: 'Nível Superior Direito'
  }
];

// ============================================================================
// RANKING INICIAL SIMULADO (LEADERBOARD)
// ============================================================================

const INITIAL_LEADERBOARD: LeaderboardEntry[] = [
  {
    id: 'u1',
    name: 'Dra. Camila Nogueira',
    avatarInitials: 'CN',
    points: 2940,
    examsCompleted: 15,
    accuracy: 89,
    streak: 21,
    targetExam: 'OAB 1ª & 2ª Fase'
  },
  {
    id: 'u2',
    name: 'Rafael Mendes',
    avatarInitials: 'RM',
    points: 2610,
    examsCompleted: 13,
    accuracy: 85,
    streak: 14,
    targetExam: 'Analista Judiciário TRF'
  },
  {
    id: 'u3',
    name: 'Beatriz Alencar',
    avatarInitials: 'BA',
    points: 2290,
    examsCompleted: 11,
    accuracy: 82,
    streak: 10,
    targetExam: 'OAB Oficial FGV'
  },
  {
    id: 'current-user',
    name: 'Diovani Bezerra',
    avatarInitials: 'DB',
    points: 1980,
    examsCompleted: 9,
    accuracy: 81,
    streak: 8,
    isCurrentUser: true,
    targetExam: 'OAB & Carreiras Jurídicas'
  },
  {
    id: 'u4',
    name: 'Lucas Vasconcelos',
    avatarInitials: 'LV',
    points: 1850,
    examsCompleted: 9,
    accuracy: 76,
    streak: 6,
    targetExam: 'Magistratura Estadual'
  },
  {
    id: 'u5',
    name: 'Mariana Costa',
    avatarInitials: 'MC',
    points: 1520,
    examsCompleted: 7,
    accuracy: 74,
    streak: 5,
    targetExam: 'OAB Oficial FGV'
  }
];

// ============================================================================
// CHAMADA À API DO GEMINI (PROFESSOR IA CONTEXTUALIZADO)
// ============================================================================

async function callGeminiProfessorAI(
  aiContext: AIContextPayload,
  userMessage: string,
  chatHistory: ChatMessage[]
): Promise<string> {
  const apiKey = ''; // Fornecido automaticamente pelo ambiente em tempo de execução
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

  const systemInstruction = `Você é o Professor IA da plataforma "APROVA DIREITO - OAB & Concursos Jurídicos", um jurista de elite e mentor especialista nas bancas FGV, CESPE/CEBRASPE, FCC e VUNESP.
Seu papel é orientar o estudante Diovani Bezerra com rigor técnico, didática impecável, citação exata de artigos do Vade Mecum (CF/88, CP, CPP, CC, CPC, CLT, CTN, Estatuto da OAB) e súmulas do STF/STJ.

CONTEXTO ATUAL DA SESSÃO DE ESTUDO:
- Tipo de Atividade: ${
    aiContext.type === 'question'
      ? 'Resolução de Questão Objetiva'
      : aiContext.type === 'piece'
      ? 'Correção de Peça Processual de 2ª Fase OAB'
      : 'Estudo de Apostila / Manual Jurídico'
  }
- Título: ${aiContext.title}
- Subtítulo: ${aiContext.subtitle}
- Detalhes Completos:
${aiContext.contextText}

INSTRUÇÕES DE RESPOSTA:
1. Responda sempre em Português do Brasil elegante, direto e estruturado (utilize **negrito** para artigos de lei, súmulas e conceitos-chave).
2. Se for uma QUESTÃO: explique o fundamento da alternativa correta, cite o dispositivo legal exato e aponte objetivamente o erro de cada alternativa incorreta.
3. Se for uma PEÇA PROCESSUAL: avalie a peça redigida pelo aluno segundo os critérios do espelho oficial da FGV (endereçamento, qualificação, fatos, teses jurídicas, pedidos e fechamento), atribua uma nota estimada de 0,0 a 10,0 e sugira melhorias práticas.
4. Se for uma APOSTILA: esclareça dúvidas doutrinárias, dê exemplos práticos de prova e crie macetes de memorização.`;

  const contents = [
    ...chatHistory.map((msg) => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.content }]
    })),
    {
      role: 'user',
      parts: [{ text: userMessage }]
    }
  ];

  const payload = {
    contents,
    systemInstruction: {
      parts: [{ text: systemInstruction }]
    }
  };

  let delay = 1000;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text) return text;
      throw new Error('Resposta vazia');
    } catch {
      if (attempt === 2) {
        if (aiContext.questionObj) {
          const letters = ['A', 'B', 'C', 'D'];
          const q = aiContext.questionObj;
          return `**Parecer do Professor Aprova Direito:**\n\nCom fundamento na **${q.legalBasis}**, o gabarito oficial é a alternativa **${letters[q.correctIndex]}**.\n\n**Análise Jurídica:** ${q.explanation}\n\n**Dica de Prova (${q.board}):** Atenção às palavras restritivas nas alternativas incorretas que contrariam a literalidade da lei ou a jurisprudência consolidada dos Tribunais Superiores.`;
        }
        return `**Orientação do Professor Aprova Direito:**\n\nAnalisei o conteúdo de **${aiContext.title}**. Certifique-se de estruturar sua fundamentação com base nos dispositivos constitucionais e legais aplicáveis, observando a jurisprudência dominante do STF e STJ.\n\n*(Modo offline ativo: conecte uma chave válida da API Gemini para análises dinâmicas personalizadas).*`;
      }
      await new Promise((r) => setTimeout(r, delay));
      delay *= 2;
    }
  }

  return 'Não foi possível processar a resposta no momento.';
}

// ============================================================================
// FORMATADOR SIMPLES DE MARKDOWN PARA RESPOSTAS DA IA
// ============================================================================

function FormattedAIText({ text }: { text: string }) {
  const lines = text.split('\n');
  return (
    <div className="space-y-2 text-sm leading-relaxed text-slate-200">
      {lines.map((line, i) => {
        if (!line.trim()) return <div key={i} className="h-1" />;
        const parts = line.split(/(\*\*.*?\*\*)/g);
        return (
          <p key={i}>
            {parts.map((part, j) => {
              if (part.startsWith('**') && part.endsWith('**')) {
                return (
                  <strong key={j} className="font-bold text-[#E5C158]">
                    {part.slice(2, -2)}
                  </strong>
                );
              }
              return <span key={j}>{part}</span>;
            })}
          </p>
        );
      })}
    </div>
  );
}

// ============================================================================
// APLICAÇÃO PRINCIPAL: APROVA DIREITO | OAB & CONCURSOS JURÍDICOS
// ============================================================================

export default function App() {
  // Navegação principal fiel à barra superior
  const [activeTab, setActiveTab] = useState<NavTab>('inicio');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Modais & Notificações
  const [premiumModalOpen, setPremiumModalOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [isPremiumMember, setIsPremiumMember] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Estado Global de Questões, Pontuação e Ranking
  const [answeredMap, setAnsweredMap] = useState<Record<string, { selected: number; correct: boolean }>>({
    q1: { selected: 1, correct: true },
    q2: { selected: 1, correct: true },
    q3: { selected: 2, correct: true }
  });
  const [tempSelections, setTempSelections] = useState<Record<string, number>>({});
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(INITIAL_LEADERBOARD);
  const [streakDays, setStreakDays] = useState<number>(8);

  // Filtros do Banco de Questões
  const [selectedTrack, setSelectedTrack] = useState<TrackType>('Todas');
  const [selectedDiscipline, setSelectedDiscipline] = useState<Discipline>('Todas');
  const [selectedBoard, setSelectedBoard] = useState<ExamBoard>('Todas');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Estado da Aba OAB (1ª Fase vs 2ª Fase)
  const [oabSubTab, setOabSubTab] = useState<'fase1' | 'fase2'>('fase1');

  // Estado do Simulador Cronometrado
  const [examStage, setExamStage] = useState<'setup' | 'running' | 'finished'>('setup');
  const [examPresetName, setExamPresetName] = useState<string>('Simulador Oficial FGV');
  const [examConfigCount, setExamConfigCount] = useState<number>(10);
  const [examConfigMinutes, setExamConfigMinutes] = useState<number>(30);
  const [examConfigDiscipline, setExamConfigDiscipline] = useState<Discipline>('Todas');
  const [examQuestions, setExamQuestions] = useState<Question[]>([]);
  const [examCurrentIdx, setExamCurrentIdx] = useState<number>(0);
  const [examAnswers, setExamAnswers] = useState<Record<string, number>>({});
  const [examFlagged, setExamFlagged] = useState<Record<string, boolean>>({});
  const [examSecondsLeft, setExamSecondsLeft] = useState<number>(0);
  const [examInitialSeconds, setExamInitialSeconds] = useState<number>(0);
  const [lastExamResult, setLastExamResult] = useState<ExamResult | null>(null);

  // Estado do Laboratório de Peças Processuais
  const [selectedCase, setSelectedCase] = useState<PracticalCase>(PRACTICAL_CASES[0]);
  const [pieceDraft, setPieceDraft] = useState({
    enderecamento: '',
    qualificacao: '',
    fatos: '',
    direito: '',
    pedidos: '',
    fechamento: ''
  });
  const [showOfficialMirror, setShowOfficialMirror] = useState<boolean>(false);

  // Estado da Biblioteca de Apostilas
  const [selectedGuide, setSelectedGuide] = useState<StudyGuide>(STUDY_GUIDES[0]);

  // Estado do Plano de Estudos
  const [dailyHours, setDailyHours] = useState<number>(3);
  const [studyFocus, setStudyFocus] = useState<'OAB 1ª Fase' | 'OAB 2ª Fase' | 'Concursos'>('OAB 1ª Fase');
  const [completedTasks, setCompletedTasks] = useState<Record<string, boolean>>({
    'Seg-0': true,
    'Seg-1': true,
    'Ter-0': true
  });

  // Estado do Suporte (FAQ & Formulário)
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [supportSubject, setSupportSubject] = useState('');
  const [supportMessage, setSupportMessage] = useState('');

  // Estado do Painel Lateral Professor IA (Gemini)
  const [aiDrawerOpen, setAiDrawerOpen] = useState<boolean>(false);
  const [activeAiContext, setActiveAiContext] = useState<AIContextPayload | null>(null);
  const [aiChats, setAiChats] = useState<Record<string, ChatMessage[]>>({});
  const [aiInput, setAiInput] = useState<string>('');
  const [aiLoading, setAiLoading] = useState<boolean>(false);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4500);
  };

  // Ranking ordenado
  const sortedLeaderboard = useMemo(() => {
    return [...leaderboard].sort((a, b) => b.points - a.points);
  }, [leaderboard]);

  const currentUserRank = useMemo(() => {
    const idx = sortedLeaderboard.findIndex((u) => u.isCurrentUser);
    return idx >= 0 ? idx + 1 : 4;
  }, [sortedLeaderboard]);

  const currentUserData = useMemo(() => {
    return sortedLeaderboard.find((u) => u.isCurrentUser) || INITIAL_LEADERBOARD[3];
  }, [sortedLeaderboard]);

  // Estatísticas globais
  const userStats = useMemo(() => {
    const entries = Object.values(answeredMap);
    const totalAnswered = entries.length + 142;
    const correctSession = entries.filter((e) => e.correct).length;
    const totalCorrect = correctSession + 114;
    const accuracy = Math.round((totalCorrect / totalAnswered) * 100);
    return {
      totalAnswered,
      totalCorrect,
      accuracy,
      points: currentUserData.points,
      rank: currentUserRank
    };
  }, [answeredMap, currentUserData, currentUserRank]);

  // Questões filtradas
  const filteredQuestions = useMemo(() => {
    return LEGAL_QUESTIONS.filter((q) => {
      const matchTrack = selectedTrack === 'Todas' || q.track === selectedTrack;
      const matchDisc = selectedDiscipline === 'Todas' || q.discipline === selectedDiscipline;
      const matchBoard = selectedBoard === 'Todas' || q.board === selectedBoard;
      const matchSearch =
        searchQuery.trim() === '' ||
        q.statement.toLowerCase().includes(searchQuery.toLowerCase()) ||
        q.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        q.legalBasis.toLowerCase().includes(searchQuery.toLowerCase());
      return matchTrack && matchDisc && matchBoard && matchSearch;
    });
  }, [selectedTrack, selectedDiscipline, selectedBoard, searchQuery]);

  // Scroll do chat IA
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [aiChats, aiLoading, aiDrawerOpen]);

  // Cronômetro do Simulado
  useEffect(() => {
    if (examStage !== 'running') return;
    if (examSecondsLeft <= 0) {
      finishExam();
      return;
    }
    const timer = setInterval(() => {
      setExamSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [examStage, examSecondsLeft]);

  // Abrir Professor IA com qualquer contexto (Questão, Peça ou Apostila)
  const openProfessorAI = async (
    contextKey: string,
    payload: AIContextPayload,
    initialPrompt?: string
  ) => {
    setActiveAiContext(payload);
    setAiDrawerOpen(true);

    const existing = aiChats[contextKey] || [];
    if (existing.length === 0 && initialPrompt) {
      await sendMessageToAI(contextKey, payload, initialPrompt, []);
    } else if (initialPrompt && existing.length > 0) {
      await sendMessageToAI(contextKey, payload, initialPrompt, existing);
    }
  };

  const sendMessageToAI = async (
    contextKey: string,
    payload: AIContextPayload,
    text: string,
    historyOverride?: ChatMessage[]
  ) => {
    if (!text.trim() || aiLoading) return;

    const currentHistory = historyOverride ?? (aiChats[contextKey] || []);
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
    };

    const nextHistory = [...currentHistory, userMsg];
    setAiChats((prev) => ({ ...prev, [contextKey]: nextHistory }));
    setAiInput('');
    setAiLoading(true);

    const reply = await callGeminiProfessorAI(payload, text, currentHistory);

    const assistantMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: reply,
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
    };

    setAiChats((prev) => ({
      ...prev,
      [contextKey]: [...nextHistory, assistantMsg]
    }));
    setAiLoading(false);
  };

  // Confirmar resposta no banco de questões
  const handleConfirmAnswer = (question: Question) => {
    const selected = tempSelections[question.id];
    if (selected === undefined) return;
    const isCorrect = selected === question.correctIndex;

    setAnsweredMap((prev) => ({
      ...prev,
      [question.id]: { selected, correct: isCorrect }
    }));

    if (isCorrect) {
      setLeaderboard((prev) =>
        prev.map((u) => (u.isCurrentUser ? { ...u, points: u.points + 30 } : u))
      );
      showToast('Resposta correta! +30 pontos adicionados ao ranking de Diovani Bezerra.');
    }
  };

  // Iniciar Simulado
  const startExam = (customCount?: number, customMinutes?: number, presetTitle?: string) => {
    const count = customCount ?? examConfigCount;
    const minutes = customMinutes ?? examConfigMinutes;
    if (presetTitle) setExamPresetName(presetTitle);

    let pool = [...LEGAL_QUESTIONS];
    if (examConfigDiscipline !== 'Todas') {
      const filtered = pool.filter((q) => q.discipline === examConfigDiscipline);
      if (filtered.length > 0) pool = filtered;
    }

    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }

    // Se pedir mais questões que o pool base, duplica rotacionando IDs para simular prova longa
    const selected: Question[] = [];
    for (let i = 0; i < count; i++) {
      const base = pool[i % pool.length];
      selected.push({
        ...base,
        id: `${base.id}_sim_${i}`
      });
    }

    const totalSecs = minutes * 60;
    setExamQuestions(selected);
    setExamCurrentIdx(0);
    setExamAnswers({});
    setExamFlagged({});
    setExamInitialSeconds(totalSecs);
    setExamSecondsLeft(totalSecs);
    setExamStage('running');
  };

  // Finalizar Simulado
  const finishExam = () => {
    const timeSpent = Math.max(1, examInitialSeconds - examSecondsLeft);
    let correctCount = 0;
    const byDiscipline: Record<string, { correct: number; total: number }> = {};

    examQuestions.forEach((q) => {
      if (!byDiscipline[q.discipline]) {
        byDiscipline[q.discipline] = { correct: 0, total: 0 };
      }
      byDiscipline[q.discipline].total += 1;
      if (examAnswers[q.id] === q.correctIndex) {
        correctCount += 1;
        byDiscipline[q.discipline].correct += 1;
      }
    });

    const totalQuestions = examQuestions.length;
    const score = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
    const speedBonus = correctCount >= Math.ceil(totalQuestions / 2) ? 120 : 0;
    const pointsEarned = correctCount * 100 + speedBonus;

    setLastExamResult({
      score,
      totalQuestions,
      correctCount,
      timeSpentSeconds: timeSpent,
      pointsEarned,
      byDiscipline,
      answers: { ...examAnswers },
      questions: [...examQuestions]
    });
    setExamStage('finished');

    setLeaderboard((prev) =>
      prev.map((u) => {
        if (!u.isCurrentUser) return u;
        const newExams = u.examsCompleted + 1;
        const newAcc = Math.round((u.accuracy * u.examsCompleted + score) / newExams);
        return {
          ...u,
          points: u.points + pointsEarned,
          examsCompleted: newExams,
          accuracy: newAcc,
          streak: u.streak + 1
        };
      })
    );
    setStreakDays((s) => s + 1);
    showToast(`Simulado concluído! Diovani Bezerra ganhou +${pointsEarned} pontos no Ranking.`);
  };

  const formatTime = (secs: number) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    if (h > 0) {
      return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // Menu superior exatamente conforme captura de tela
  const navItems: { id: NavTab; label: string }[] = [
    { id: 'inicio', label: 'Início' },
    { id: 'oab', label: 'OAB' },
    { id: 'concursos', label: 'Concursos' },
    { id: 'questoes', label: 'Questões' },
    { id: 'simulados', label: 'Simulados' },
    { id: 'pecas', label: 'Peças' },
    { id: 'apostilas', label: 'Apostilas' },
    { id: 'desempenho', label: 'Desempenho' },
    { id: 'plano', label: 'Plano de Estudos' },
    { id: 'suporte', label: 'Suporte' }
  ];

  const disciplinesList: Discipline[] = [
    'Todas',
    'Ética Profissional',
    'Direito Constitucional',
    'Direito Civil',
    'Processo Civil',
    'Direito Penal',
    'Processo Penal',
    'Direito Administrativo',
    'Direito do Trabalho',
    'Direito Tributário',
    'Direito Empresarial'
  ];

  return (
    <div className="min-h-screen bg-[#0A111F] text-slate-100 flex flex-col font-sans selection:bg-[#E5C158] selection:text-[#0A111F]">
      {/* NOTIFICAÇÃO TOAST DOURADA */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#0D1627] text-white border border-[#E5C158]/50 px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#E5C158]/15 flex items-center justify-center text-[#E5C158]">
            <Trophy className="w-4 h-4" />
          </div>
          <p className="text-xs sm:text-sm font-medium">{toastMessage}</p>
        </div>
      )}

      {/* ====================================================================
          BARRA DE NAVEGAÇÃO SUPERIOR (FIEL À CAPTURA DE TELA)
          ==================================================================== */}
      <header className="sticky top-0 z-30 bg-[#0A111F]/95 backdrop-blur-md border-b border-slate-800/80">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2">
          {/* Logo Esquerda */}
          <div
            onClick={() => setActiveTab('inicio')}
            className="flex items-center gap-2.5 cursor-pointer shrink-0 group"
          >
            <div className="w-9 h-9 rounded-lg border border-[#E5C158]/60 bg-[#E5C158]/10 flex items-center justify-center text-[#E5C158] group-hover:bg-[#E5C158]/20 transition-colors">
              <Scale className="w-5 h-5" />
            </div>
            <div className="leading-tight">
              <div className="font-serif font-bold text-sm sm:text-base tracking-wide text-[#E5C158]">
                APROVA DIREITO
              </div>
              <div className="text-[9px] sm:text-[10px] tracking-[0.14em] text-slate-400 uppercase font-medium">
                OAB &amp; CONCURSOS JURÍDICOS
              </div>
            </div>
          </div>

          {/* Menu Central Desktop (Todas as 10 abas da imagem) */}
          <nav className="hidden xl:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-[#E5C158]/15 text-[#E5C158] border border-[#E5C158]/30 font-semibold'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Ações Direita: Assinar Premium + Perfil Diovani */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={() => setPremiumModalOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#E5C158] hover:bg-[#d4af37] text-[#0A111F] font-bold text-xs shadow-lg shadow-[#E5C158]/15 transition-all"
            >
              <Crown className="w-3.5 h-3.5" />
              {isPremiumMember ? 'Membro Elite' : 'Assinar Premium'}
            </button>

            <button
              onClick={() => setProfileModalOpen(true)}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#131E33] hover:bg-[#192742] border border-slate-700/80 text-slate-200 text-xs font-medium transition-colors"
            >
              <User className="w-3.5 h-3.5 text-[#E5C158]" />
              <span>Diovani</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-lg text-slate-300 hover:bg-slate-800"
              aria-label="Abrir Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Menu Responsivo Tablet/Mobile */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-[#0D1627] border-t border-slate-800 px-4 py-3 grid grid-cols-2 sm:grid-cols-3 gap-1.5">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`px-3 py-2.5 rounded-lg text-left text-xs font-medium ${
                  activeTab === item.id
                    ? 'bg-[#E5C158]/20 text-[#E5C158] border border-[#E5C158]/40 font-bold'
                    : 'text-slate-300 hover:bg-slate-800/70'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setPremiumModalOpen(true);
              }}
              className="col-span-2 sm:col-span-3 mt-1 py-2.5 rounded-lg bg-[#E5C158] text-[#0A111F] font-bold text-xs flex items-center justify-center gap-1.5"
            >
              <Crown className="w-3.5 h-3.5" />
              Assinar Premium
            </button>
          </div>
        )}
      </header>

      {/* ====================================================================
          ÁREA DE CONTEÚDO PRINCIPAL
          ==================================================================== */}
      <main className="flex-1">
        {/* ==================================================================
            1. ABA INÍCIO (HERO BANNER FIEL À CAPTURA + ATALHOS RÁPIDOS)
            ================================================================== */}
        {activeTab === 'inicio' && (
          <div>
            {/* HERO SECTION EXATAMENTE COMO NA IMAGEM */}
            <section className="relative overflow-hidden border-b border-slate-800/80 bg-gradient-to-br from-[#0A111F] via-[#0D172A] to-[#080E1A]">
              {/* Iluminação sutil de fundo */}
              <div className="absolute right-0 top-0 w-[560px] h-[560px] bg-[#E5C158]/[0.04] rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -left-24 bottom-0 w-[400px] h-[400px] bg-blue-500/[0.04] rounded-full blur-3xl pointer-events-none" />

              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24 relative z-10">
                <div className="max-w-3xl space-y-6">
                  {/* Badge Superior */}
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5C158]/10 border border-[#E5C158]/30 text-[#E5C158] text-[11px] font-bold tracking-wider uppercase">
                    <Scale className="w-3.5 h-3.5" />
                    PLATAFORMA OFICIAL DE ESTUDOS • OAB &amp; CONCURSOS
                  </div>

                  {/* Título Principal Serifado Dourado e Branco */}
                  <h1 className="font-serif text-3xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.12] text-white uppercase">
                    SUA APROVAÇÃO COMEÇA COM A{' '}
                    <span className="text-[#E5C158]">PREPARAÇÃO DE HOJE</span>
                  </h1>

                  {/* Subtítulo */}
                  <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl font-normal">
                    Domine as 20 disciplinas da 1ª Fase da OAB e carreiras jurídicas com questões
                    didáticas comentadas, simulados com cronômetro e laboratório prático de peças
                    processuais de 2ª Fase.
                  </p>

                  {/* Linha de Botões e Boas-Vindas */}
                  <div className="pt-2 flex flex-wrap items-center gap-3.5">
                    <button
                      onClick={() => setActiveTab('questoes')}
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#E5C158] hover:bg-[#d4af37] text-[#0A111F] font-bold text-sm shadow-xl shadow-[#E5C158]/15 transition-all"
                    >
                      Resolver Questões Agora
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => {
                        setActiveTab('simulados');
                        setExamStage('setup');
                      }}
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#131E33] hover:bg-[#192742] text-white border border-slate-700 font-semibold text-sm transition-all"
                    >
                      <Clock className="w-4 h-4 text-[#E5C158]" />
                      Iniciar Simulado
                    </button>

                    <div className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl bg-[#0D1627]/90 border border-slate-800 text-slate-300 text-xs sm:text-sm">
                      <GraduationCap className="w-4 h-4 text-[#E5C158]" />
                      <span>
                        Bem-vindo(a), <strong className="text-white">Diovani Bezerra</strong>
                      </span>
                    </div>
                  </div>

                  {/* 4 Métricas Inferiores Exatas da Imagem */}
                  <div className="pt-8 grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-slate-800/80">
                    <div>
                      <div className="font-serif text-2xl sm:text-3xl font-bold text-[#E5C158]">
                        6.300
                      </div>
                      <div className="text-xs text-slate-400 mt-1">Questões Comentadas</div>
                    </div>
                    <div>
                      <div className="font-serif text-2xl sm:text-3xl font-bold text-white">
                        50+ Págs
                      </div>
                      <div className="text-xs text-slate-400 mt-1">Manuais &amp; Apostilas</div>
                    </div>
                    <div>
                      <div className="font-serif text-2xl sm:text-3xl font-bold text-white">
                        40+
                      </div>
                      <div className="text-xs text-slate-400 mt-1">Simulados &amp; Concursos</div>
                    </div>
                    <div>
                      <div className="font-serif text-2xl sm:text-3xl font-bold text-[#E5C158]">
                        80Q / 5h
                      </div>
                      <div className="text-xs text-slate-400 mt-1">Simulador Oficial FGV</div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* SEÇÃO DE ACESSO RÁPIDO AOS MÓDULOS + MINI RANKING */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#E5C158]">
                    Ecossistema Jurídico Completo
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-1">
                    Ferramentas de Preparação de Elite
                  </h2>
                </div>
                <button
                  onClick={() => setActiveTab('desempenho')}
                  className="text-xs font-semibold text-[#E5C158] hover:underline inline-flex items-center gap-1"
                >
                  Ver Ranking Nacional &amp; Desempenho <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {[
                  {
                    tab: 'oab' as NavTab,
                    icon: Scale,
                    title: 'Trilha OAB 1ª e 2ª Fase',
                    desc: 'As 20 disciplinas oficiais organizadas por peso da FGV e áreas de concentração.',
                    badge: '20 Disciplinas'
                  },
                  {
                    tab: 'simulados' as NavTab,
                    icon: Clock,
                    title: 'Simulador Oficial FGV (80Q / 5h)',
                    desc: 'Provas cronometradas com bloqueio de gabarito, boletim por matéria e pontuação no ranking.',
                    badge: 'Modo Prova Real'
                  },
                  {
                    tab: 'pecas' as NavTab,
                    icon: PenTool,
                    title: 'Laboratório de Peças Processuais',
                    desc: 'Redija peças de 2ª Fase e receba correção instantânea do Professor IA conforme espelho FGV.',
                    badge: 'Correção com IA'
                  },
                  {
                    tab: 'apostilas' as NavTab,
                    icon: BookMarked,
                    title: 'Manuais & Apostilas Esquematizadas',
                    desc: 'Leitura objetiva com artigos-chave do Vade Mecum, súmulas vinculantes e tutor IA.',
                    badge: '50+ Páginas'
                  },
                  {
                    tab: 'desempenho' as NavTab,
                    icon: Trophy,
                    title: 'Desempenho & Ranking Nacional',
                    desc: `Você está atualmente em ${currentUserRank}º lugar com ${currentUserData.points} pts. Continue subindo!`,
                    badge: `#${currentUserRank} no Ranking`
                  },
                  {
                    tab: 'plano' as NavTab,
                    icon: Calendar,
                    title: 'Plano de Estudos Personalizado',
                    desc: 'Cronograma semanal adaptado à sua carga horária diária e foco de aprovação.',
                    badge: 'Meta Diária'
                  }
                ].map((card) => {
                  const Icon = card.icon;
                  return (
                    <div
                      key={card.tab}
                      onClick={() => setActiveTab(card.tab)}
                      className="group cursor-pointer bg-[#0D1627] hover:bg-[#121E36] border border-slate-800 hover:border-[#E5C158]/50 rounded-2xl p-6 transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <div className="w-11 h-11 rounded-xl bg-[#E5C158]/10 border border-[#E5C158]/30 flex items-center justify-center text-[#E5C158]">
                            <Icon className="w-5 h-5" />
                          </div>
                          <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-800/90 text-[#E5C158]">
                            {card.badge}
                          </span>
                        </div>
                        <h3 className="font-serif text-lg font-bold text-white group-hover:text-[#E5C158] transition-colors">
                          {card.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed">
                          {card.desc}
                        </p>
                      </div>
                      <div className="pt-5 mt-4 border-t border-slate-800/70 flex items-center justify-between text-xs font-semibold text-[#E5C158]">
                        <span>Acessar módulo</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* ==================================================================
            2. ABA OAB (20 DISCIPLINAS DA 1ª FASE + ÁREAS DA 2ª FASE)
            ================================================================== */}
        {activeTab === 'oab' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
            <div className="bg-[#0D1627] border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#E5C158]">
                  Exame de Ordem Unificado • Banca FGV
                </span>
                <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-1">
                  Trilha Estratégica OAB 1ª e 2ª Fase
                </h1>
                <p className="text-slate-400 text-sm mt-1">
                  Mapeamento completo das 20 disciplinas cobradas na prova objetiva e das 7 áreas
                  prático-profissionais.
                </p>
              </div>

              <div className="flex bg-[#0A111F] p-1 rounded-xl border border-slate-800 self-start">
                <button
                  onClick={() => setOabSubTab('fase1')}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                    oabSubTab === 'fase1'
                      ? 'bg-[#E5C158] text-[#0A111F]'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  1ª Fase (20 Disciplinas)
                </button>
                <button
                  onClick={() => setOabSubTab('fase2')}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                    oabSubTab === 'fase2'
                      ? 'bg-[#E5C158] text-[#0A111F]'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  2ª Fase (Prática Jurídica)
                </button>
              </div>
            </div>

            {oabSubTab === 'fase1' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {OAB_20_DISCIPLINES.map((disc, idx) => (
                  <div
                    key={disc.name}
                    className="bg-[#0D1627] border border-slate-800 hover:border-[#E5C158]/40 rounded-xl p-5 flex flex-col justify-between transition-all"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs mb-2">
                        <span className="text-slate-400 font-semibold">
                          #{String(idx + 1).padStart(2, '0')} • {disc.group}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-[#E5C158]/15 text-[#E5C158] font-bold">
                          {disc.questions} questões
                        </span>
                      </div>
                      <h3 className="font-bold text-white text-base">{disc.name}</h3>
                    </div>

                    <div className="mt-4 space-y-3">
                      <div>
                        <div className="flex justify-between text-xs text-slate-400 mb-1">
                          <span>Domínio do Edital</span>
                          <span className="text-white font-bold">{disc.progress}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#E5C158] rounded-full"
                            style={{ width: `${disc.progress}%` }}
                          />
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          setSelectedTrack('OAB');
                          const match = disciplinesList.find((d) => d === disc.name);
                          setSelectedDiscipline(match || 'Todas');
                          setActiveTab('questoes');
                        }}
                        className="w-full py-2 rounded-lg bg-[#131E33] hover:bg-[#E5C158] text-slate-200 hover:text-[#0A111F] text-xs font-bold transition-colors"
                      >
                        Treinar Questões FGV
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {[
                  {
                    area: 'Direito Constitucional',
                    pieces: 'Mandado de Segurança, ADI, ADC, ADPF, Reclamação Constitucional, Recurso Ordinário',
                    desc: 'Excelente escolha para quem busca estrutura objetiva de peças e controle concentrado.'
                  },
                  {
                    area: 'Direito Penal',
                    pieces: 'Resposta à Acusação, Memoriais, Apelação Criminal, Habeas Corpus, Queixa-Crime',
                    desc: 'Raciocínio linear focado em teses de nulidade, atipicidade, excludentes e dosimetria.'
                  },
                  {
                    area: 'Direito Civil',
                    pieces: 'Petição Inicial, Contestação, Apelação, Agravo de Instrumento, Embargos de Terceiro',
                    desc: 'Base sólida do CPC e Código Civil com ampla aplicação prática na advocacia.'
                  },
                  {
                    area: 'Direito do Trabalho',
                    pieces: 'Reclamação Trabalhista, Contestação, Recurso Ordinário, Agravo de Petição',
                    desc: 'Alta previsibilidade nas peças processuais e consulta direta à CLT e Súmulas do TST.'
                  },
                  {
                    area: 'Direito Administrativo',
                    pieces: 'Mandado de Segurança, Ação Popular, Ação Civil Pública, Apelação',
                    desc: 'Ideal para quem já estuda para concursos públicos e domina atos, licitações e servidores.'
                  },
                  {
                    area: 'Direito Tributário',
                    pieces: 'Mandado de Segurança Tributário, Ação Anulatória, Repetição de Indébito, Embargos à Execução',
                    desc: 'Peças bastante padronizadas com foco nos princípios constitucionais tributários e CTN.'
                  }
                ].map((item) => (
                  <div
                    key={item.area}
                    className="bg-[#0D1627] border border-slate-800 rounded-2xl p-6 flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#E5C158]">
                        2ª Fase Prático-Profissional
                      </span>
                      <h3 className="font-serif text-xl font-bold text-white">{item.area}</h3>
                      <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                      <div className="pt-2">
                        <p className="text-[11px] font-bold text-slate-300 mb-1">
                          Principais Peças Cobradas:
                        </p>
                        <p className="text-xs text-[#E5C158]/90 bg-[#0A111F] p-2.5 rounded-lg border border-slate-800">
                          {item.pieces}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => setActiveTab('pecas')}
                      className="w-full py-2.5 rounded-xl bg-[#E5C158] hover:bg-[#d4af37] text-[#0A111F] font-bold text-xs transition-colors"
                    >
                      Praticar Peça no Laboratório
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ==================================================================
            3. ABA CONCURSOS (CARREIRAS JURÍDICAS)
            ================================================================== */}
        {activeTab === 'concursos' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
            <div className="bg-[#0D1627] border border-slate-800 rounded-2xl p-6 sm:p-8">
              <span className="text-xs font-bold uppercase tracking-wider text-[#E5C158]">
                Carreiras Jurídicas &amp; Tribunais
              </span>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-1">
                Preparação Direcionada para Concursos Públicos
              </h1>
              <p className="text-slate-400 text-sm mt-1">
                Baterias de questões de CESPE/CEBRASPE, FCC, FGV e VUNESP organizadas por carreira
                jurídica.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {LEGAL_CAREERS.map((career) => (
                <div
                  key={career.id}
                  className="bg-[#0D1627] border border-slate-800 hover:border-[#E5C158]/50 rounded-2xl p-6 flex flex-col justify-between space-y-5 transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded-full bg-[#E5C158]/15 text-[#E5C158] text-[11px] font-bold">
                        {career.badge}
                      </span>
                      <span className="text-xs font-semibold text-slate-400">
                        {career.questionsCount} questões
                      </span>
                    </div>

                    <h3 className="font-serif text-lg font-bold text-white">{career.title}</h3>
                    <p className="text-xs text-slate-400">{career.organ}</p>

                    <div className="bg-[#0A111F] p-3 rounded-xl border border-slate-800/80 flex items-center justify-between">
                      <span className="text-xs text-slate-400">Subsídio Inicial</span>
                      <span className="text-sm font-bold text-emerald-400">
                        {career.remuneration}
                      </span>
                    </div>

                    <div>
                      <p className="text-[11px] font-semibold text-slate-400 mb-1.5">
                        Matérias Nucleares:
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {career.mainSubjects.map((subj) => (
                          <span
                            key={subj}
                            className="text-[11px] px-2 py-0.5 rounded bg-slate-800 text-slate-300"
                          >
                            {subj}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedTrack('Concursos');
                      setSelectedDiscipline('Todas');
                      setActiveTab('questoes');
                    }}
                    className="w-full py-2.5 rounded-xl bg-[#131E33] hover:bg-[#E5C158] text-white hover:text-[#0A111F] border border-slate-700 hover:border-[#E5C158] font-bold text-xs transition-all"
                  >
                    Resolver Questões da Carreira
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================================================================
            4. ABA QUESTÕES (COM FILTROS E PROFESSOR IA CONTEXTUALIZADO)
            ================================================================== */}
        {activeTab === 'questoes' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
            {/* Painel de Filtros */}
            <div className="bg-[#0D1627] border border-slate-800 rounded-2xl p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h1 className="font-serif text-2xl font-bold text-white">
                    Banco de Questões Comentadas
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-400">
                    Acervo de 6.300 questões comentadas com fundamentação legal e tutoria do
                    Professor IA
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E5C158]/15 border border-[#E5C158]/30 text-[#E5C158] text-xs font-bold self-start">
                  <Filter className="w-3.5 h-3.5" />
                  {filteredQuestions.length} exibidas
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar tema ou artigo..."
                    className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-[#0A111F] border border-slate-700 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#E5C158]"
                  />
                </div>

                <select
                  value={selectedTrack}
                  onChange={(e) => setSelectedTrack(e.target.value as TrackType)}
                  className="px-3.5 py-2.5 rounded-xl bg-[#0A111F] border border-slate-700 text-sm text-slate-200 focus:outline-none focus:border-[#E5C158]"
                >
                  <option value="Todas">Trilha: OAB &amp; Concursos</option>
                  <option value="OAB">Trilha: Exame da OAB</option>
                  <option value="Concursos">Trilha: Concursos Jurídicos</option>
                </select>

                <select
                  value={selectedDiscipline}
                  onChange={(e) => setSelectedDiscipline(e.target.value as Discipline)}
                  className="px-3.5 py-2.5 rounded-xl bg-[#0A111F] border border-slate-700 text-sm text-slate-200 focus:outline-none focus:border-[#E5C158]"
                >
                  {disciplinesList.map((disc) => (
                    <option key={disc} value={disc}>
                      Disciplina: {disc}
                    </option>
                  ))}
                </select>

                <select
                  value={selectedBoard}
                  onChange={(e) => setSelectedBoard(e.target.value as ExamBoard)}
                  className="px-3.5 py-2.5 rounded-xl bg-[#0A111F] border border-slate-700 text-sm text-slate-200 focus:outline-none focus:border-[#E5C158]"
                >
                  {(['Todas', 'FGV', 'CESPE/CEBRASPE', 'FCC', 'VUNESP'] as ExamBoard[]).map(
                    (b) => (
                      <option key={b} value={b}>
                        Banca: {b}
                      </option>
                    )
                  )}
                </select>
              </div>
            </div>

            {/* Lista de Questões */}
            <div className="space-y-5">
              {filteredQuestions.map((q, idx) => {
                const answered = answeredMap[q.id];
                const isAnswered = answered !== undefined;
                const tempChoice = tempSelections[q.id];
                const letters = ['A', 'B', 'C', 'D'];

                return (
                  <div
                    key={q.id}
                    className="bg-[#0D1627] border border-slate-800 rounded-2xl overflow-hidden"
                  >
                    {/* Header da Questão */}
                    <div className="bg-[#121D33] px-5 py-3.5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded bg-[#E5C158] text-[#0A111F] text-xs font-extrabold">
                          Q{idx + 1}
                        </span>
                        <span className="px-2.5 py-0.5 rounded bg-slate-800 text-[#E5C158] text-xs font-semibold">
                          {q.discipline}
                        </span>
                        <span className="text-xs text-slate-400">• {q.subject}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-[#0A111F] text-slate-300 border border-slate-700">
                          {q.track} • {q.board} ({q.year})
                        </span>
                        {isAnswered && (
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-xs font-bold ${
                              answered.correct
                                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                                : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                            }`}
                          >
                            {answered.correct ? (
                              <>
                                <CheckCircle2 className="w-3.5 h-3.5" /> Acertou
                              </>
                            ) : (
                              <>
                                <XCircle className="w-3.5 h-3.5" /> Errou
                              </>
                            )}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Enunciado e Alternativas */}
                    <div className="p-5 sm:p-6 space-y-5">
                      <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                        {q.statement}
                      </p>

                      <div className="space-y-2.5">
                        {q.options.map((opt, oIdx) => {
                          const isTemp = !isAnswered && tempChoice === oIdx;
                          const isUserFinal = isAnswered && answered.selected === oIdx;
                          const isCorrect = isAnswered && q.correctIndex === oIdx;

                          let style =
                            'bg-[#0A111F] border-slate-800 hover:border-[#E5C158]/50 text-slate-300';
                          if (isAnswered) {
                            if (isCorrect) {
                              style =
                                'bg-emerald-950/50 border-emerald-500 text-emerald-100 font-medium';
                            } else if (isUserFinal && !isCorrect) {
                              style = 'bg-rose-950/50 border-rose-500 text-rose-100';
                            } else {
                              style = 'bg-[#0A111F]/60 border-slate-800/60 opacity-60 text-slate-400';
                            }
                          } else if (isTemp) {
                            style = 'bg-[#E5C158]/10 border-[#E5C158] text-white font-medium';
                          }

                          return (
                            <button
                              key={oIdx}
                              disabled={isAnswered}
                              onClick={() =>
                                setTempSelections((prev) => ({ ...prev, [q.id]: oIdx }))
                              }
                              className={`w-full text-left p-3.5 sm:p-4 rounded-xl border transition-all flex items-start gap-3.5 ${style}`}
                            >
                              <span
                                className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
                                  isAnswered && isCorrect
                                    ? 'bg-emerald-500 text-[#0A111F]'
                                    : isAnswered && isUserFinal && !isCorrect
                                    ? 'bg-rose-500 text-white'
                                    : isTemp
                                    ? 'bg-[#E5C158] text-[#0A111F]'
                                    : 'bg-slate-800 text-slate-300'
                                }`}
                              >
                                {letters[oIdx]}
                              </span>
                              <span className="text-sm leading-relaxed flex-1">{opt}</span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Ações */}
                      <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800">
                        <div>
                          {!isAnswered ? (
                            <button
                              onClick={() => handleConfirmAnswer(q)}
                              disabled={tempChoice === undefined}
                              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                                tempChoice !== undefined
                                  ? 'bg-[#E5C158] hover:bg-[#d4af37] text-[#0A111F]'
                                  : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                              }`}
                            >
                              Responder Questão
                            </button>
                          ) : (
                            <button
                              onClick={() => {
                                setAnsweredMap((prev) => {
                                  const copy = { ...prev };
                                  delete copy[q.id];
                                  return copy;
                                });
                                setTempSelections((prev) => {
                                  const copy = { ...prev };
                                  delete copy[q.id];
                                  return copy;
                                });
                              }}
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-700 hover:bg-slate-800 text-xs font-semibold text-slate-300"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                              Refazer Questão
                            </button>
                          )}
                        </div>

                        <button
                          onClick={() => {
                            const lettersArr = ['A', 'B', 'C', 'D'];
                            const prompt = isAnswered
                              ? `Professor, explique detalhadamente o gabarito desta questão (${lettersArr[q.correctIndex]}), a base legal (${q.legalBasis}) e por que as outras alternativas estão erradas.`
                              : 'Professor, me dê uma orientação jurídica didática sobre o tema cobrado nesta questão e analise cada alternativa.';
                            openProfessorAI(
                              `q_${q.id}`,
                              {
                                type: 'question',
                                title: `${q.discipline} (${q.board} - ${q.year})`,
                                subtitle: q.legalBasis,
                                contextText: `Enunciado: ${q.statement}\nAlternativas:\n${q.options
                                  .map((o, i) => `${lettersArr[i]}) ${o}`)
                                  .join('\n')}\nGabarito Oficial: ${
                                  lettersArr[q.correctIndex]
                                }\nFundamentação: ${q.legalBasis} - ${q.explanation}`,
                                questionObj: q
                              },
                              prompt
                            );
                          }}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#131E33] hover:bg-[#192742] border border-[#E5C158]/40 text-[#E5C158] font-bold text-xs sm:text-sm transition-all"
                        >
                          <Sparkles className="w-4 h-4" />
                          Perguntar ao Professor IA
                        </button>
                      </div>

                      {/* Gabarito Comentado */}
                      {isAnswered && (
                        <div className="bg-[#0A111F] border border-[#E5C158]/30 rounded-xl p-4 sm:p-5 space-y-2">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-bold uppercase tracking-wider text-[#E5C158] flex items-center gap-1.5">
                              <Scale className="w-4 h-4" />
                              Fundamentação Legal Oficial
                            </span>
                            <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-[#E5C158]/15 text-[#E5C158]">
                              {q.legalBasis}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                            {q.explanation}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ==================================================================
            5. ABA SIMULADOS (INCLUINDO SIMULADOR OFICIAL FGV 80Q / 5H + RANKING)
            ================================================================== */}
        {activeTab === 'simulados' && (
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {examStage === 'setup' && (
              <div className="space-y-6">
                {/* Card Destaque: Simulador Oficial FGV 80Q / 5h */}
                <div className="bg-gradient-to-r from-[#0D1627] via-[#131F36] to-[#0D1627] border border-[#E5C158]/40 rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xl">
                  <div className="space-y-2 max-w-2xl">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E5C158]/15 text-[#E5C158] text-xs font-bold">
                      <Award className="w-3.5 h-3.5" />
                      Modo Exame Real • 80 Questões / 5 Horas
                    </span>
                    <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                      Simulador Oficial FGV (1ª Fase OAB)
                    </h1>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      Experimente a mesma estrutura e tempo oficial do Exame de Ordem (80
                      questões e cronômetro de 5h00m). Sua nota é registrada automaticamente no{' '}
                      <strong className="text-[#E5C158]">Ranking Nacional</strong>.
                    </p>
                  </div>

                  <button
                    onClick={() => startExam(80, 300, 'Simulador Oficial FGV (80Q / 5h)')}
                    className="px-6 py-4 rounded-xl bg-[#E5C158] hover:bg-[#d4af37] text-[#0A111F] font-extrabold text-sm inline-flex items-center justify-center gap-2 shrink-0 shadow-lg shadow-[#E5C158]/20 transition-all"
                  >
                    <Play className="w-4 h-4 fill-[#0A111F]" />
                    Iniciar Prova Oficial 80Q / 5h
                  </button>
                </div>

                {/* Configurador de Simulados Rápidos */}
                <div className="bg-[#0D1627] border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
                  <div>
                    <h2 className="font-serif text-xl font-bold text-white">
                      Configurar Simulado Personalizado
                    </h2>
                    <p className="text-xs text-slate-400 mt-1">
                      Monte baterias rápidas por quantidade de questões, tempo e disciplina
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-400 mb-2">
                        Número de Questões
                      </label>
                      <select
                        value={examConfigCount}
                        onChange={(e) => setExamConfigCount(Number(e.target.value))}
                        className="w-full p-3 rounded-xl bg-[#0A111F] border border-slate-700 text-sm text-white focus:outline-none focus:border-[#E5C158]"
                      >
                        <option value={10}>10 Questões (Simulado Express)</option>
                        <option value={20}>20 Questões (Bateria Média)</option>
                        <option value={40}>40 Questões (Meio Exame OAB)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-400 mb-2">
                        Tempo Limite
                      </label>
                      <select
                        value={examConfigMinutes}
                        onChange={(e) => setExamConfigMinutes(Number(e.target.value))}
                        className="w-full p-3 rounded-xl bg-[#0A111F] border border-slate-700 text-sm text-white focus:outline-none focus:border-[#E5C158]"
                      >
                        <option value={20}>20 Minutos</option>
                        <option value={45}>45 Minutos</option>
                        <option value={90}>1 Hora e 30 Minutos</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-400 mb-2">
                        Disciplina
                      </label>
                      <select
                        value={examConfigDiscipline}
                        onChange={(e) => setExamConfigDiscipline(e.target.value as Discipline)}
                        className="w-full p-3 rounded-xl bg-[#0A111F] border border-slate-700 text-sm text-white focus:outline-none focus:border-[#E5C158]"
                      >
                        <option value="Todas">Todas as Disciplinas (Geral)</option>
                        {disciplinesList
                          .filter((d) => d !== 'Todas')
                          .map((d) => (
                            <option key={d} value={d}>
                              {d}
                            </option>
                          ))}
                      </select>
                    </div>
                  </div>

                  <button
                    onClick={() =>
                      startExam(
                        examConfigCount,
                        examConfigMinutes,
                        `Simulado Personalizado (${examConfigCount}Q)`
                      )
                    }
                    className="w-full py-3.5 rounded-xl bg-[#131E33] hover:bg-[#192742] border border-[#E5C158]/40 text-[#E5C158] font-bold text-sm flex items-center justify-center gap-2 transition-all"
                  >
                    <Play className="w-4 h-4" />
                    Começar Simulado Personalizado
                  </button>
                </div>
              </div>
            )}

            {/* PROVA EM ANDAMENTO */}
            {examStage === 'running' && examQuestions.length > 0 && (
              <div className="space-y-5">
                <div className="bg-[#0D1627] border border-slate-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-[#E5C158]">{examPresetName}</span>
                    <span className="px-3 py-1 rounded-lg bg-[#E5C158] text-[#0A111F] font-extrabold text-xs">
                      Questão {examCurrentIdx + 1} / {examQuestions.length}
                    </span>
                  </div>

                  <div
                    className={`flex items-center gap-2 px-4 py-1.5 rounded-xl font-mono font-bold text-base border ${
                      examSecondsLeft < 120
                        ? 'bg-rose-500/20 border-rose-500 text-rose-400 animate-pulse'
                        : 'bg-[#0A111F] border-slate-700 text-[#E5C158]'
                    }`}
                  >
                    <Clock className="w-4 h-4" />
                    {formatTime(examSecondsLeft)}
                  </div>

                  <button
                    onClick={finishExam}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs"
                  >
                    Entregar Prova
                  </button>
                </div>

                {/* Grade de Questões */}
                <div className="bg-[#0D1627] border border-slate-800 rounded-2xl p-4 flex flex-wrap gap-1.5 max-h-36 overflow-y-auto">
                  {examQuestions.map((q, idx) => {
                    const answered = examAnswers[q.id] !== undefined;
                    const flagged = examFlagged[q.id];
                    const current = idx === examCurrentIdx;
                    return (
                      <button
                        key={q.id}
                        onClick={() => setExamCurrentIdx(idx)}
                        className={`w-8 h-8 rounded-lg text-xs font-bold relative ${
                          current
                            ? 'bg-[#E5C158] text-[#0A111F]'
                            : answered
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                            : 'bg-[#0A111F] text-slate-400 border border-slate-800'
                        }`}
                      >
                        {idx + 1}
                        {flagged && (
                          <span className="w-2 h-2 rounded-full bg-amber-400 absolute -top-0.5 -right-0.5" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Questão Atual */}
                {(() => {
                  const q = examQuestions[examCurrentIdx];
                  const selected = examAnswers[q.id];
                  const letters = ['A', 'B', 'C', 'D'];
                  return (
                    <div className="bg-[#0D1627] border border-slate-800 rounded-2xl p-6 space-y-5">
                      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                        <span className="text-xs font-bold text-[#E5C158]">
                          {q.discipline} • {q.board} ({q.year})
                        </span>
                        <button
                          onClick={() =>
                            setExamFlagged((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                          }
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold border ${
                            examFlagged[q.id]
                              ? 'bg-[#E5C158]/20 border-[#E5C158] text-[#E5C158]'
                              : 'bg-[#0A111F] border-slate-700 text-slate-400'
                          }`}
                        >
                          <Flag className="w-3.5 h-3.5" />
                          {examFlagged[q.id] ? 'Marcada' : 'Revisar depois'}
                        </button>
                      </div>

                      <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                        {q.statement}
                      </p>

                      <div className="space-y-2.5">
                        {q.options.map((opt, idx) => (
                          <button
                            key={idx}
                            onClick={() => setExamAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                            className={`w-full text-left p-4 rounded-xl border flex items-start gap-3 transition-all ${
                              selected === idx
                                ? 'bg-[#E5C158]/15 border-[#E5C158] text-white font-medium'
                                : 'bg-[#0A111F] border-slate-800 hover:border-slate-700 text-slate-300'
                            }`}
                          >
                            <span
                              className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
                                selected === idx
                                  ? 'bg-[#E5C158] text-[#0A111F]'
                                  : 'bg-slate-800 text-slate-300'
                              }`}
                            >
                              {letters[idx]}
                            </span>
                            <span className="text-sm">{opt}</span>
                          </button>
                        ))}
                      </div>

                      <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                        <button
                          disabled={examCurrentIdx === 0}
                          onClick={() => setExamCurrentIdx((i) => Math.max(0, i - 1))}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-700 text-xs font-semibold text-slate-300 disabled:opacity-40"
                        >
                          <ChevronLeft className="w-4 h-4" /> Anterior
                        </button>

                        {examCurrentIdx < examQuestions.length - 1 ? (
                          <button
                            onClick={() => setExamCurrentIdx((i) => i + 1)}
                            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#E5C158] text-[#0A111F] text-xs font-bold"
                          >
                            Próxima <ChevronRight className="w-4 h-4" />
                          </button>
                        ) : (
                          <button
                            onClick={finishExam}
                            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold"
                          >
                            <Check className="w-4 h-4" /> Finalizar Simulado
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}

            {/* RESULTADO DO SIMULADO */}
            {examStage === 'finished' && lastExamResult && (
              <div className="space-y-6">
                <div className="bg-[#0D1627] border border-[#E5C158]/40 rounded-2xl p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <span className="text-xs font-bold uppercase text-emerald-400">
                        Pontuação Registrada no Ranking
                      </span>
                      <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-1">
                        Resultado Oficial do Simulado
                      </h2>
                      <p className="text-sm text-slate-300 mt-1">
                        Diovani Bezerra está em{' '}
                        <strong className="text-[#E5C158]">{currentUserRank}º lugar</strong> no
                        Ranking Nacional!
                      </p>
                    </div>
                    <div className="bg-[#0A111F] border border-[#E5C158]/30 rounded-xl p-4 text-center">
                      <span className="text-xs text-slate-400">Pontos Conquistados</span>
                      <p className="font-serif text-3xl font-bold text-[#E5C158]">
                        +{lastExamResult.pointsEarned}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-slate-800">
                    <div>
                      <p className="text-xs text-slate-400">Aproveitamento</p>
                      <p className="text-2xl font-bold text-white">{lastExamResult.score}%</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">Acertos</p>
                      <p className="text-2xl font-bold text-emerald-400">
                        {lastExamResult.correctCount}/{lastExamResult.totalQuestions}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">Tempo Gasto</p>
                      <p className="text-2xl font-bold text-[#E5C158]">
                        {formatTime(lastExamResult.timeSpentSeconds)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      onClick={() => setActiveTab('desempenho')}
                      className="px-5 py-2.5 rounded-xl bg-[#E5C158] text-[#0A111F] font-bold text-xs"
                    >
                      Ver Ranking Completo
                    </button>
                    <button
                      onClick={() => setExamStage('setup')}
                      className="px-5 py-2.5 rounded-xl bg-[#131E33] text-white border border-slate-700 font-semibold text-xs"
                    >
                      Fazer Novo Simulado
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================================================================
            6. ABA PEÇAS (LABORATÓRIO PRÁTICO DE PEÇAS PROCESSUAIS 2ª FASE)
            ================================================================== */}
        {activeTab === 'pecas' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
            <div className="bg-[#0D1627] border border-slate-800 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#E5C158]">
                  Laboratório Prático 2ª Fase OAB
                </span>
                <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-1">
                  Oficina de Peças Processuais com Correção IA
                </h1>
                <p className="text-slate-400 text-sm mt-1">
                  Redija sua peça estruturada, confira o espelho oficial da FGV e solicite a
                  correção comentada do Professor IA.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {PRACTICAL_CASES.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => {
                      setSelectedCase(c);
                      setShowOfficialMirror(false);
                    }}
                    className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                      selectedCase.id === c.id
                        ? 'bg-[#E5C158] text-[#0A111F] border-[#E5C158]'
                        : 'bg-[#0A111F] text-slate-300 border-slate-700 hover:border-[#E5C158]/50'
                    }`}
                  >
                    {c.area}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Coluna Esquerda: Enunciado do Caso + Espelho FGV */}
              <div className="lg:col-span-5 space-y-5">
                <div className="bg-[#0D1627] border border-slate-800 rounded-2xl p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded bg-[#E5C158]/15 text-[#E5C158] text-xs font-bold">
                      {selectedCase.exam}
                    </span>
                    <span className="text-xs text-slate-400">{selectedCase.area}</span>
                  </div>
                  <h2 className="font-serif text-lg font-bold text-white">{selectedCase.title}</h2>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-[#0A111F] p-4 rounded-xl border border-slate-800">
                    {selectedCase.statement}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-2">
                    <button
                      onClick={() => setPieceDraft(selectedCase.modelSkeleton)}
                      className="px-3.5 py-2 rounded-xl bg-[#131E33] hover:bg-[#192742] border border-slate-700 text-xs font-semibold text-slate-200"
                    >
                      Preencher Estrutura Modelo
                    </button>
                    <button
                      onClick={() => setShowOfficialMirror(!showOfficialMirror)}
                      className="px-3.5 py-2 rounded-xl bg-[#131E33] hover:bg-[#192742] border border-[#E5C158]/40 text-xs font-bold text-[#E5C158]"
                    >
                      {showOfficialMirror ? 'Ocultar Espelho FGV' : 'Ver Espelho Oficial FGV'}
                    </button>
                  </div>
                </div>

                {showOfficialMirror && (
                  <div className="bg-[#0D1627] border border-[#E5C158]/40 rounded-2xl p-5 space-y-3">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#E5C158]">
                      Critérios de Pontuação • Espelho FGV
                    </h3>
                    <div className="space-y-2">
                      {selectedCase.checklist.map((item, i) => (
                        <div
                          key={i}
                          className="p-3 rounded-xl bg-[#0A111F] border border-slate-800 flex items-start justify-between gap-3"
                        >
                          <div>
                            <p className="text-xs text-slate-200 font-medium">{item.criterion}</p>
                            <p className="text-[11px] text-[#E5C158] mt-0.5">{item.legalBasis}</p>
                          </div>
                          <span className="text-xs font-extrabold text-emerald-400 shrink-0">
                            +{item.points.toFixed(1)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Coluna Direita: Editor Estruturado da Peça */}
              <div className="lg:col-span-7 bg-[#0D1627] border border-slate-800 rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <h3 className="font-serif text-lg font-bold text-white">
                    Minuta da Peça Processual
                  </h3>
                  <button
                    onClick={() => {
                      const fullDraft = `ENDEREÇAMENTO:\n${pieceDraft.enderecamento || '(Em branco)'}\n\nQUALIFICAÇÃO E NOME DA PEÇA:\n${pieceDraft.qualificacao || '(Em branco)'}\n\nDOS FATOS:\n${pieceDraft.fatos || '(Em branco)'}\n\nDO DIREITO:\n${pieceDraft.direito || '(Em branco)'}\n\nDOS PEDIDOS:\n${pieceDraft.pedidos || '(Em branco)'}\n\nFECHAMENTO:\n${pieceDraft.fechamento || '(Em branco)'}`;
                      openProfessorAI(
                        `piece_${selectedCase.id}`,
                        {
                          type: 'piece',
                          title: selectedCase.pieceName,
                          subtitle: selectedCase.exam,
                          contextText: `Enunciado do Caso:\n${selectedCase.statement}\n\nEspelho Oficial FGV:\n${selectedCase.checklist
                            .map((c) => `- ${c.criterion} (${c.legalBasis}) [${c.points} pts]`)
                            .join('\n')}\n\nPeça Redigida pelo Aluno:\n${fullDraft}`
                        },
                        'Professor, corrija a minha peça processual de acordo com o espelho oficial da FGV, apontando acertos, omissões e a nota estimada.'
                      );
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#E5C158] hover:bg-[#d4af37] text-[#0A111F] font-extrabold text-xs shadow-lg shadow-[#E5C158]/15"
                  >
                    <Sparkles className="w-4 h-4" />
                    Corrigir Peça com Professor IA
                  </button>
                </div>

                {[
                  { key: 'enderecamento', label: '1. Endereçamento (Competência)', rows: 2 },
                  { key: 'qualificacao', label: '2. Qualificação das Partes e Nome da Peça', rows: 3 },
                  { key: 'fatos', label: '3. Síntese dos Fatos', rows: 3 },
                  { key: 'direito', label: '4. Fundamentação Jurídica e Teses', rows: 5 },
                  { key: 'pedidos', label: '5. Requerimentos e Pedidos Finais', rows: 4 },
                  { key: 'fechamento', label: '6. Valor da Causa / Fechamento / OAB', rows: 2 }
                ].map((field) => (
                  <div key={field.key}>
                    <label className="block text-xs font-bold text-[#E5C158] mb-1.5">
                      {field.label}
                    </label>
                    <textarea
                      rows={field.rows}
                      value={pieceDraft[field.key as keyof typeof pieceDraft]}
                      onChange={(e) =>
                        setPieceDraft((prev) => ({ ...prev, [field.key]: e.target.value }))
                      }
                      placeholder={`Redija aqui o tópico: ${field.label}...`}
                      className="w-full p-3 rounded-xl bg-[#0A111F] border border-slate-800 text-xs sm:text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-[#E5C158]"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ==================================================================
            7. ABA APOSTILAS (MANUAIS & APOSTILAS ESQUEMATIZADAS)
            ================================================================== */}
        {activeTab === 'apostilas' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
            <div className="bg-[#0D1627] border border-slate-800 rounded-2xl p-6">
              <span className="text-xs font-bold uppercase tracking-wider text-[#E5C158]">
                Acervo Didático • 50+ Páginas Esquematizadas
              </span>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-1">
                Manuais &amp; Apostilas Direcionadas
              </h1>
              <p className="text-slate-400 text-sm mt-1">
                Material enxuto focado na letra da lei, súmulas vinculantes e incidência em prova.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Lista Lateral de Apostilas */}
              <div className="lg:col-span-4 space-y-3">
                {STUDY_GUIDES.map((guide) => {
                  const active = selectedGuide.id === guide.id;
                  return (
                    <div
                      key={guide.id}
                      onClick={() => setSelectedGuide(guide)}
                      className={`cursor-pointer p-5 rounded-2xl border transition-all ${
                        active
                          ? 'bg-[#131E33] border-[#E5C158] shadow-lg'
                          : 'bg-[#0D1627] border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs mb-2">
                        <span className="font-bold text-[#E5C158]">{guide.discipline}</span>
                        <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                          {guide.pages} págs
                        </span>
                      </div>
                      <h3 className="font-bold text-white text-sm">{guide.title}</h3>
                      <p className="text-xs text-slate-400 mt-1.5">{guide.readTime}</p>
                    </div>
                  );
                })}
              </div>

              {/* Leitor da Apostila Selecionada */}
              <div className="lg:col-span-8 bg-[#0D1627] border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-5">
                  <div>
                    <span className="px-2.5 py-1 rounded bg-[#E5C158]/15 text-[#E5C158] text-xs font-bold">
                      {selectedGuide.tag}
                    </span>
                    <h2 className="font-serif text-xl sm:text-2xl font-bold text-white mt-2">
                      {selectedGuide.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-400 mt-1">
                      {selectedGuide.summary}
                    </p>
                  </div>

                  <button
                    onClick={() =>
                      openProfessorAI(
                        `guide_${selectedGuide.id}`,
                        {
                          type: 'guide',
                          title: selectedGuide.title,
                          subtitle: selectedGuide.discipline,
                          contextText: `${selectedGuide.summary}\n\nConteúdo:\n${selectedGuide.contentSections
                            .map((s) => `${s.heading}: ${s.body}`)
                            .join('\n\n')}`
                        },
                        'Professor, faça um resumo em tópicos práticos deste material e me dê um macete para não errar na prova.'
                      )
                    }
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#E5C158] text-[#0A111F] font-bold text-xs shrink-0"
                  >
                    <Sparkles className="w-4 h-4" />
                    Resumir com Professor IA
                  </button>
                </div>

                {/* Seções de Leitura */}
                <div className="space-y-5">
                  {selectedGuide.contentSections.map((sec, i) => (
                    <div key={i} className="space-y-2">
                      <h3 className="font-serif text-base sm:text-lg font-bold text-[#E5C158]">
                        {sec.heading}
                      </h3>
                      <p className="text-sm text-slate-300 leading-relaxed">{sec.body}</p>
                    </div>
                  ))}
                </div>

                {/* Artigos-Chave do Vade Mecum */}
                <div className="bg-[#0A111F] border border-slate-800 rounded-xl p-5 space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#E5C158]">
                    Artigos-Chave do Vade Mecum
                  </h4>
                  <div className="space-y-2">
                    {selectedGuide.keyArticles.map((art, i) => (
                      <div key={i} className="text-xs sm:text-sm text-slate-300">
                        <strong className="text-white">{art.article}:</strong> {art.description}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Súmulas Vinculantes */}
                <div className="bg-[#E5C158]/5 border border-[#E5C158]/30 rounded-xl p-5 space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#E5C158]">
                    Súmulas de Leitura Obrigatória
                  </h4>
                  {selectedGuide.bindingPrecedents.map((sum, i) => (
                    <p key={i} className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {sum}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================================================================
            8. ABA DESEMPENHO & RANKING NACIONAL DE SIMULADOS
            ================================================================== */}
        {activeTab === 'desempenho' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
            {/* Cards Superiores de Métricas do Aluno */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-[#0D1627] border border-slate-800 rounded-2xl p-5">
                <span className="text-xs text-slate-400 uppercase font-bold">
                  Questões Resolvidas
                </span>
                <div className="font-serif text-3xl font-bold text-white mt-2">
                  {userStats.totalAnswered}
                </div>
                <p className="text-xs text-emerald-400 mt-1">+12 questões nesta semana</p>
              </div>

              <div className="bg-[#0D1627] border border-slate-800 rounded-2xl p-5">
                <span className="text-xs text-slate-400 uppercase font-bold">
                  Aproveitamento Geral
                </span>
                <div className="font-serif text-3xl font-bold text-[#E5C158] mt-2">
                  {userStats.accuracy}%
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  Acima da nota de corte OAB (50%)
                </p>
              </div>

              <div className="bg-[#0D1627] border border-slate-800 rounded-2xl p-5">
                <span className="text-xs text-slate-400 uppercase font-bold">Ofensiva Ativa</span>
                <div className="font-serif text-3xl font-bold text-white mt-2 flex items-center gap-2">
                  {streakDays} dias
                  <Flame className="w-6 h-6 text-[#E5C158] fill-[#E5C158]" />
                </div>
                <p className="text-xs text-slate-400 mt-1">Ritmo consistente de aprovação</p>
              </div>

              <div className="bg-[#0D1627] border border-[#E5C158]/40 rounded-2xl p-5">
                <span className="text-xs text-[#E5C158] uppercase font-bold">
                  Posição no Ranking
                </span>
                <div className="font-serif text-3xl font-bold text-white mt-2">
                  {userStats.rank}º Lugar
                </div>
                <p className="text-xs text-[#E5C158] mt-1 font-semibold">
                  {userStats.points.toLocaleString('pt-BR')} pontos acumulados
                </p>
              </div>
            </div>

            {/* RANKING NACIONAL DE SIMULADOS */}
            <div className="bg-[#0D1627] border border-slate-800 rounded-2xl overflow-hidden">
              <div className="p-6 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#E5C158]">
                    Classificação em Tempo Real
                  </span>
                  <h2 className="font-serif text-2xl font-bold text-white mt-1">
                    Ranking Nacional de Simulados
                  </h2>
                </div>

                <button
                  onClick={() => {
                    setActiveTab('simulados');
                    setExamStage('setup');
                  }}
                  className="px-4 py-2.5 rounded-xl bg-[#E5C158] hover:bg-[#d4af37] text-[#0A111F] font-bold text-xs inline-flex items-center gap-2 self-start"
                >
                  <Play className="w-3.5 h-3.5 fill-[#0A111F]" />
                  Fazer Simulado para Subir
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#0A111F] border-b border-slate-800 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      <th className="py-3.5 px-6">Posição</th>
                      <th className="py-3.5 px-6">Estudante</th>
                      <th className="py-3.5 px-6 text-center">Simulados</th>
                      <th className="py-3.5 px-6 text-center">Taxa de Acerto</th>
                      <th className="py-3.5 px-6 text-center">Ofensiva</th>
                      <th className="py-3.5 px-6 text-right">Pontuação</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80 text-sm">
                    {sortedLeaderboard.map((student, idx) => {
                      const pos = idx + 1;
                      return (
                        <tr
                          key={student.id}
                          className={
                            student.isCurrentUser
                              ? 'bg-[#E5C158]/10 font-semibold'
                              : 'hover:bg-white/[0.02]'
                          }
                        >
                          <td className="py-4 px-6">
                            <span
                              className={`inline-flex items-center justify-center w-7 h-7 rounded-lg text-xs font-extrabold ${
                                pos === 1
                                  ? 'bg-[#E5C158] text-[#0A111F]'
                                  : pos === 2
                                  ? 'bg-slate-300 text-[#0A111F]'
                                  : pos === 3
                                  ? 'bg-amber-700 text-white'
                                  : 'bg-slate-800 text-slate-300'
                              }`}
                            >
                              {pos}º
                            </span>
                          </td>
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-3">
                              <div
                                className={`w-9 h-9 rounded-lg flex items-center justify-center text-xs font-bold ${
                                  student.isCurrentUser
                                    ? 'bg-[#E5C158] text-[#0A111F]'
                                    : 'bg-slate-800 text-white'
                                }`}
                              >
                                {student.avatarInitials}
                              </div>
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="text-white font-bold">{student.name}</span>
                                  {student.isCurrentUser && (
                                    <span className="text-[10px] px-2 py-0.5 rounded bg-[#E5C158] text-[#0A111F] font-extrabold">
                                      VOCÊ
                                    </span>
                                  )}
                                </div>
                                <span className="text-xs text-slate-400">{student.targetExam}</span>
                              </div>
                            </div>
                          </td>
                          <td className="py-4 px-6 text-center text-slate-300">
                            {student.examsCompleted}
                          </td>
                          <td className="py-4 px-6 text-center">
                            <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-400">
                              {student.accuracy}%
                            </span>
                          </td>
                          <td className="py-4 px-6 text-center text-xs font-bold text-[#E5C158]">
                            {student.streak}d
                          </td>
                          <td className="py-4 px-6 text-right font-extrabold text-[#E5C158]">
                            {student.points.toLocaleString('pt-BR')} pts
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==================================================================
            9. ABA PLANO DE ESTUDOS
            ================================================================== */}
        {activeTab === 'plano' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
            <div className="bg-[#0D1627] border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#E5C158]">
                  Organização Semanal Inteligente
                </span>
                <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-1">
                  Plano de Estudos Personalizado
                </h1>
                <p className="text-slate-400 text-sm mt-1">
                  Ajuste suas horas diárias e acompanhe suas metas de lei seca, apostilas e
                  questões.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <select
                  value={studyFocus}
                  onChange={(e) => setStudyFocus(e.target.value as any)}
                  className="px-3.5 py-2.5 rounded-xl bg-[#0A111F] border border-slate-700 text-xs font-semibold text-white"
                >
                  <option value="OAB 1ª Fase">Foco: OAB 1ª Fase</option>
                  <option value="OAB 2ª Fase">Foco: OAB 2ª Fase</option>
                  <option value="Concursos">Foco: Concursos Jurídicos</option>
                </select>

                <select
                  value={dailyHours}
                  onChange={(e) => setDailyHours(Number(e.target.value))}
                  className="px-3.5 py-2.5 rounded-xl bg-[#0A111F] border border-slate-700 text-xs font-semibold text-[#E5C158]"
                >
                  <option value={2}>2 horas / dia</option>
                  <option value={3}>3 horas / dia</option>
                  <option value={5}>5 horas / dia</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                {
                  day: 'Segunda-feira',
                  short: 'Seg',
                  tasks: [
                    `Ética Profissional: Estatuto da OAB (${Math.ceil(dailyHours * 0.5)}h)`,
                    'Resolver 15 questões FGV comentadas'
                  ]
                },
                {
                  day: 'Terça-feira',
                  short: 'Ter',
                  tasks: [
                    `Direito Constitucional: Controle de Constitucionalidade (${Math.ceil(dailyHours * 0.5)}h)`,
                    'Leitura da Apostila Esquematizada + Súmulas'
                  ]
                },
                {
                  day: 'Quarta-feira',
                  short: 'Qua',
                  tasks: [
                    `Direito Civil & Processo Civil: Tutelas e Prescrição (${Math.ceil(dailyHours * 0.5)}h)`,
                    'Bateria de 20 questões mistas'
                  ]
                },
                {
                  day: 'Quinta-feira',
                  short: 'Qui',
                  tasks: [
                    `Direito Penal & Processo Penal: Prisões e Teoria do Crime (${Math.ceil(dailyHours * 0.5)}h)`,
                    'Revisão de erros com Professor IA'
                  ]
                },
                {
                  day: 'Sexta-feira',
                  short: 'Sex',
                  tasks: [
                    `Administrativo & Trabalho (${Math.ceil(dailyHours * 0.5)}h)`,
                    studyFocus === 'OAB 2ª Fase'
                      ? 'Redigir 1 Peça Processual completa'
                      : 'Resolver 20 questões de fixação'
                  ]
                },
                {
                  day: 'Sábado',
                  short: 'Sáb',
                  tasks: [
                    'Simulado Cronometrado Oficial (Subir no Ranking)',
                    'Revisão Geral do Caderno de Erros'
                  ]
                }
              ].map((item) => (
                <div
                  key={item.day}
                  className="bg-[#0D1627] border border-slate-800 rounded-2xl p-5 space-y-3"
                >
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                    <h3 className="font-serif font-bold text-white text-base">{item.day}</h3>
                    <span className="text-xs font-bold text-[#E5C158]">{dailyHours}h meta</span>
                  </div>

                  <div className="space-y-2.5">
                    {item.tasks.map((task, idx) => {
                      const taskKey = `${item.short}-${idx}`;
                      const checked = !!completedTasks[taskKey];
                      return (
                        <button
                          key={taskKey}
                          onClick={() =>
                            setCompletedTasks((prev) => ({ ...prev, [taskKey]: !checked }))
                          }
                          className={`w-full text-left p-3 rounded-xl border flex items-start gap-2.5 transition-all ${
                            checked
                              ? 'bg-emerald-950/30 border-emerald-500/40 text-slate-300 line-through'
                              : 'bg-[#0A111F] border-slate-800 text-slate-200 hover:border-slate-700'
                          }`}
                        >
                          {checked ? (
                            <CheckSquare className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          ) : (
                            <Square className="w-4 h-4 text-[#E5C158] shrink-0 mt-0.5" />
                          )}
                          <span className="text-xs leading-relaxed">{task}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================================================================
            10. ABA SUPORTE (CENTRAL DE AJUDA & ATENDIMENTO)
            ================================================================== */}
        {activeTab === 'suporte' && (
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
            <div className="bg-[#0D1627] border border-slate-800 rounded-2xl p-6 sm:p-8">
              <span className="text-xs font-bold uppercase tracking-wider text-[#E5C158]">
                Central de Atendimento ao Aluno
              </span>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-1">
                Suporte &amp; Perguntas Frequentes
              </h1>
              <p className="text-slate-400 text-sm mt-1">
                Tire dúvidas sobre o funcionamento da plataforma Aprova Direito, simulados e
                tutoria IA.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* FAQ */}
              <div className="lg:col-span-7 space-y-3">
                {[
                  {
                    q: 'Como funciona o Simulador Oficial FGV (80Q / 5h)?',
                    a: 'Ele reproduz exatamente o tempo e a distribuição das 20 disciplinas da 1ª Fase da OAB. Ao finalizar, sua nota é convertida em pontos e atualiza automaticamente sua posição no Ranking Nacional.'
                  },
                  {
                    q: 'Como o Professor IA corrige minhas peças processuais?',
                    a: 'Na aba Peças, você redige sua minuta por tópicos (endereçamento, qualificação, fatos, direito e pedidos) e clica em "Corrigir Peça com Professor IA". A IA avalia cada item com base no espelho oficial da FGV.'
                  },
                  {
                    q: 'As questões são atualizadas com a legislação recente?',
                    a: 'Sim! Todo o acervo de 6.300 questões comentadas é revisado conforme as alterações legislativas vigentes, Reforma Trabalhista, Pacote Anticrime, Nova Lei de Improbidade e súmulas do STF/STJ.'
                  }
                ].map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div
                      key={idx}
                      className="bg-[#0D1627] border border-slate-800 rounded-xl overflow-hidden"
                    >
                      <button
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        className="w-full p-4 text-left flex items-center justify-between gap-3 font-bold text-sm text-white"
                      >
                        <span>{faq.q}</span>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-[#E5C158] shrink-0" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                        )}
                      </button>
                      {isOpen && (
                        <div className="px-4 pb-4 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/70 pt-3">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Formulário de Contato */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!supportSubject.trim() || !supportMessage.trim()) return;
                  setSupportSubject('');
                  setSupportMessage('');
                  showToast('Solicitação enviada! Nossa equipe responderá em breve para Diovani.');
                }}
                className="lg:col-span-5 bg-[#0D1627] border border-slate-800 rounded-2xl p-6 space-y-4"
              >
                <h3 className="font-serif text-lg font-bold text-white">Enviar Mensagem</h3>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Assunto</label>
                  <input
                    type="text"
                    value={supportSubject}
                    onChange={(e) => setSupportSubject(e.target.value)}
                    placeholder="Ex: Dúvida sobre simulado ou assinatura"
                    className="w-full p-3 rounded-xl bg-[#0A111F] border border-slate-700 text-sm text-white focus:outline-none focus:border-[#E5C158]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">
                    Mensagem
                  </label>
                  <textarea
                    rows={4}
                    value={supportMessage}
                    onChange={(e) => setSupportMessage(e.target.value)}
                    placeholder="Descreva como podemos ajudar..."
                    className="w-full p-3 rounded-xl bg-[#0A111F] border border-slate-700 text-sm text-white focus:outline-none focus:border-[#E5C158]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#E5C158] hover:bg-[#d4af37] text-[#0A111F] font-bold text-xs"
                >
                  Enviar Solicitação
                </button>
              </form>
            </div>
          </div>
        )}
      </main>

      {/* ====================================================================
          PAINEL LATERAL: PROFESSOR IA (GEMINI INTEGRATION)
          ==================================================================== */}
      {aiDrawerOpen && activeAiContext && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs">
          <div className="w-full max-w-lg bg-[#0D1627] h-full shadow-2xl flex flex-col border-l border-slate-800">
            {/* Cabeçalho */}
            <div className="bg-[#0A111F] p-4 sm:p-5 flex items-center justify-between border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#E5C158]/15 border border-[#E5C158]/40 flex items-center justify-center text-[#E5C158]">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-serif font-bold text-base text-white">
                      Professor Aprova Direito IA
                    </h3>
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  </div>
                  <p className="text-xs text-slate-400">
                    Tutoria Jurídica OAB &amp; Concursos • Contexto Conectado
                  </p>
                </div>
              </div>

              <button
                onClick={() => setAiDrawerOpen(false)}
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Contexto Ativo */}
            <div className="bg-[#E5C158]/10 border-b border-[#E5C158]/25 px-4 py-3 text-xs">
              <div className="flex items-center justify-between font-bold text-[#E5C158]">
                <span>{activeAiContext.title}</span>
                <span>{activeAiContext.subtitle}</span>
              </div>
            </div>

            {/* Histórico de Chat */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 bg-[#0A111F]">
              {(() => {
                const key = `${activeAiContext.type}_${activeAiContext.title}`;
                const altKey = Object.keys(aiChats).find((k) =>
                  activeAiContext.questionObj
                    ? k === `q_${activeAiContext.questionObj.id}`
                    : k.includes(activeAiContext.type)
                );
                const activeKey = altKey || key;
                const messages = aiChats[activeKey] || [];

                return messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.role === 'user' ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div
                      className={`max-w-[90%] rounded-2xl px-4 py-3 ${
                        msg.role === 'user'
                          ? 'bg-[#E5C158] text-[#0A111F] font-medium rounded-br-sm text-sm'
                          : 'bg-[#0D1627] border border-slate-800 text-slate-200 rounded-bl-sm'
                      }`}
                    >
                      {msg.role === 'user' ? (
                        <p className="leading-relaxed">{msg.content}</p>
                      ) : (
                        <FormattedAIText text={msg.content} />
                      )}
                    </div>
                    <span className="text-[10px] text-slate-500 mt-1 px-1">
                      {msg.role === 'user' ? 'Diovani' : 'Professor IA'} • {msg.timestamp}
                    </span>
                  </div>
                ));
              })()}

              {aiLoading && (
                <div className="bg-[#0D1627] border border-slate-800 rounded-2xl px-4 py-3 inline-flex items-center gap-2 text-xs text-[#E5C158]">
                  <Sparkles className="w-4 h-4 animate-spin" />
                  Consultando legislação e jurisprudência...
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const activeKey = activeAiContext.questionObj
                  ? `q_${activeAiContext.questionObj.id}`
                  : `${activeAiContext.type}_${activeAiContext.title}`;
                sendMessageToAI(activeKey, activeAiContext, aiInput);
              }}
              className="p-4 bg-[#0D1627] border-t border-slate-800 flex items-center gap-2"
            >
              <input
                type="text"
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                placeholder="Faça uma pergunta ao Professor IA..."
                className="flex-1 px-4 py-2.5 rounded-xl bg-[#0A111F] border border-slate-700 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#E5C158]"
              />
              <button
                type="submit"
                disabled={!aiInput.trim() || aiLoading}
                className="p-2.5 rounded-xl bg-[#E5C158] hover:bg-[#d4af37] disabled:bg-slate-800 text-[#0A111F] disabled:text-slate-500"
              >
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ====================================================================
          MODAL: ASSINAR PREMIUM
          ==================================================================== */}
      {premiumModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs">
          <div className="bg-[#0D1627] border border-[#E5C158]/40 rounded-2xl max-w-lg w-full p-6 sm:p-8 space-y-6 relative shadow-2xl">
            <button
              onClick={() => setPremiumModalOpen(false)}
              className="absolute right-4 top-4 p-2 rounded-lg text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E5C158]/15 text-[#E5C158] text-xs font-bold">
                <Crown className="w-3.5 h-3.5" />
                Aprova Direito Elite
              </span>
              <h2 className="font-serif text-2xl font-bold text-white">
                Desbloqueie Acesso Ilimitado
              </h2>
              <p className="text-xs sm:text-sm text-slate-300">
                Prepare-se com todos os recursos da plataforma até a sua aprovação na OAB ou
                Concurso Jurídico.
              </p>
            </div>

            <div className="space-y-2.5 bg-[#0A111F] p-4 rounded-xl border border-slate-800 text-xs sm:text-sm">
              {[
                'Acesso completo às 6.300 questões comentadas (OAB & Concursos)',
                'Correções ilimitadas de Peças Processuais com o Professor IA',
                'Simulador Oficial FGV (80Q / 5h) com diagnóstico por disciplina',
                'Download de todas as apostilas e manuais esquematizados'
              ].map((benefit, i) => (
                <div key={i} className="flex items-center gap-2.5 text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-[#E5C158] shrink-0" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between bg-[#131E33] p-4 rounded-xl border border-[#E5C158]/30">
              <div>
                <p className="text-xs text-slate-400">Plano Anual Completo</p>
                <p className="font-serif text-2xl font-bold text-[#E5C158]">
                  R$ 39,90 <span className="text-xs font-sans text-slate-400">/mês</span>
                </p>
              </div>
              <button
                onClick={() => {
                  setIsPremiumMember(true);
                  setPremiumModalOpen(false);
                  showToast('Assinatura Aprova Direito Elite ativada para Diovani Bezerra!');
                }}
                className="px-5 py-3 rounded-xl bg-[#E5C158] hover:bg-[#d4af37] text-[#0A111F] font-extrabold text-xs"
              >
                {isPremiumMember ? 'Plano Ativo ✓' : 'Ativar Acesso Elite'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          MODAL: PERFIL DO ESTUDANTE (DIOVANI BEZERRA)
          ==================================================================== */}
      {profileModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs">
          <div className="bg-[#0D1627] border border-slate-800 rounded-2xl max-w-md w-full p-6 space-y-5 relative shadow-2xl">
            <button
              onClick={() => setProfileModalOpen(false)}
              className="absolute right-4 top-4 p-2 rounded-lg text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3.5">
              <div className="w-14 h-14 rounded-2xl bg-[#E5C158] text-[#0A111F] font-serif font-bold text-xl flex items-center justify-center">
                DB
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-white">Diovani Bezerra</h3>
                <p className="text-xs text-[#E5C158] font-semibold">
                  {isPremiumMember ? 'Assinante Aprova Direito Elite' : 'Estudante OAB & Concursos'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 bg-[#0A111F] p-4 rounded-xl border border-slate-800 text-center">
              <div>
                <p className="text-[11px] text-slate-400">Ranking</p>
                <p className="text-lg font-bold text-[#E5C158]">{currentUserRank}º</p>
              </div>
              <div>
                <p className="text-[11px] text-slate-400">Pontos</p>
                <p className="text-lg font-bold text-white">{currentUserData.points}</p>
              </div>
              <div>
                <p className="text-[11px] text-slate-400">Ofensiva</p>
                <p className="text-lg font-bold text-emerald-400">{streakDays} dias</p>
              </div>
            </div>

            <button
              onClick={() => {
                setProfileModalOpen(false);
                setActiveTab('desempenho');
              }}
              className="w-full py-3 rounded-xl bg-[#E5C158] text-[#0A111F] font-bold text-xs"
            >
              Ver Painel Completo de Desempenho
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
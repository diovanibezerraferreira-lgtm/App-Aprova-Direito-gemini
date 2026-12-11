export type TipoApostila = 'Manual Extensivo' | 'Resumo por Disciplina';
export type GrupoAreaApostila =
  | 'Fundamentais'
  | 'Direito Material'
  | 'Direito Processual'
  | 'Especializadas';

export interface CapituloApostila {
  numero: number;
  titulo: string;
  gratuito: boolean;
  conteudo: string;
}

export interface ApostilaJuridica {
  id: string;
  disciplina: string;
  titulo: string;
  autores: string;
  tipo: TipoApostila;
  grupoArea: GrupoAreaApostila;
  badgeTempoOuPaginas: string;
  descricao: string;
  totalModulos: number;
  cap1Gratuito: boolean;
  capitulos: CapituloApostila[];
}

interface ApostilaSeed {
  disciplina: string;
  titulo: string;
  autores: string;
  tipo: TipoApostila;
  grupoArea: GrupoAreaApostila;
  badgeTempoOuPaginas: string;
  descricao: string;
  totalModulos: number;
  cap1Gratuito?: boolean;
  topicosSumario: string[];
  textoCap1Custom?: string;
}

const SEEDS_APOSTILAS: ApostilaSeed[] = [
  // ==================== 11 MANUAIS EXTENSIVOS (50+ PÁGINAS) ====================
  {
    disciplina: 'ÉTICA PROFISSIONAL',
    titulo: 'TRATADO EXTENSIVO DE ÉTICA PROFISSIONAL E ESTATUTO DA ADVOCACIA',
    autores: 'Prof. Dr. Lucas Mendes & Comitê Deontológico da OAB',
    tipo: 'Manual Extensivo',
    grupoArea: 'Fundamentais',
    badgeTempoOuPaginas: '54 Págs',
    descricao:
      'Manual exaustivo com mais de 50 páginas de conteúdo detalhado, analisando todos os artigos do Estatuto (Lei 8.906/94), Código de Ética e Disciplina (CED), Regulamento Geral e Provimentos do CFOAB.',
    totalModulos: 10,
    cap1Gratuito: true,
    topicosSumario: [
      'Capítulo 1 — Atividade de Advocacia, Atos Privativos e Procuração (Arts. 1º a 5º EAOAB)',
      'Capítulo 2 — Direitos e Prerrogativas do Advogado (Arts. 6º a 7º-B EAOAB)',
      'Capítulo 3 — Inscrição nos Quadros da OAB, Estagiário e Transferência (Arts. 8º a 14)',
      'Capítulo 4 — Sociedade de Advogados e Sociedade Unipessoal (Arts. 15 a 17)',
      'Capítulo 5 — Advogado Empregado e Jornada de Trabalho (Arts. 18 a 21)',
      'Capítulo 6 — Honorários Advocatícios Contratuais, Sucumbenciais e Arbitrados (Arts. 22 a 26)',
      'Capítulo 7 — Incompatibilidades e Impedimentos (Arts. 27 a 30)',
      'Capítulo 8 — Deveres Éticos, Sigilo Profissional e Publicidade (Provimento 205/2021)',
      'Capítulo 9 — Infrações e Sanções Disciplinares (Arts. 34 a 43)',
      'Capítulo 10 — Órgãos da OAB, Eleições e Processo Disciplinar',
    ],
    textoCap1Custom: `CAPÍTULO 1 — ATIVIDADE DE ADVOCACIA, ATOS PRIVATIVOS E PROCURAÇÃO (ARTS. 1º A 5º DO EAOAB)

1. NATUREZA CONSTITUCIONAL DA ADVOCACIA (ART. 133 DA CF/88)
Nos termos do art. 133 da Constituição Federal, o advogado é indispensável à administração da justiça, sendo inviolável por seus atos e manifestações no exercício da profissão, nos limites da lei. No seu ministério privado, o advogado presta serviço público e exerce função social (art. 2º, § 1º, Lei 8.906/94).

2. ATOS PRIVATIVOS DE ADVOCACIA (ART. 1º DO EAOAB)
São atividades privativas de advocacia:
a) A postulação a qualquer órgão do Poder Judiciário e aos juizados especiais;
b) As atividades de consultoria, assessoria e direção jurídicas.

ATENÇÃO ÀS EXCEÇÕES COBRADAS PELA FGV:
• Impetração de Habeas Corpus em qualquer instância ou tribunal NÃO exige capacidade postulatória de advogado (art. 1º, § 1º, EAOAB).
• Juizados Especiais Cíveis Estaduais (Lei 9.099/95): causas de até 20 salários mínimos dispensam advogado em 1º grau; acima de 20 até 40 salários mínimos, a assistência por advogado é obrigatória. Em sede recursal (Turma Recursal), o advogado é sempre obrigatório.
• Juizados Especiais Federais (Lei 10.259/01) e da Fazenda Pública (Lei 12.153/09): dispensam advogado em 1º grau até o teto de 60 salários mínimos.
• Justiça do Trabalho (art. 791 CLT — jus postulandi): empregado e empregador podem postular pessoalmente nas Varas do Trabalho e nos TRTs, mas NÃO podem interpor recursos ao TST, nem ajuizar Ação Rescisória, Ação Cautelar ou Mandado de Segurança sem advogado (Súmula 425 TST).

3. NULIDADE DOS ATOS PRIVATIVOS PRATICADOS POR NÃO INSCRITO (ART. 4º EAOAB)
São nulos os atos privativos de advogado praticados por pessoa não inscrita na OAB, sem prejuízo das sanções civis, penais e administrativas. São igualmente nulos os atos praticados por advogado impedido (no âmbito do impedimento), suspenso, licenciado ou que passar a exercer atividade incompatível.

4. PROCURAÇÃO AD JUDICIA E URGÊNCIA (ART. 5º EAOAB)
O advogado postula, em juízo ou fora dele, fazendo prova do mandato. Afirmando urgência, pode atuar sem procuração, obrigando-se a apresentá-la no prazo de 15 (quinze) dias, prorrogável por igual período.`,
  },
  {
    disciplina: 'DIREITO CONSTITUCIONAL',
    titulo: 'CURSO EXTENSIVO DE DIREITO CONSTITUCIONAL POSITIVO E CONTROLE',
    autores: 'Dra. Beatriz Albuquerque - Mestre e Doutora em Direito do Estado',
    tipo: 'Manual Extensivo',
    grupoArea: 'Fundamentais',
    badgeTempoOuPaginas: '56 Págs',
    descricao:
      'Tratado de Direito Constitucional de mais de 50 páginas cobrindo Teoria da Constituição, Teoria dos Direitos Fundamentais, Controle de Constitucionalidade e Organização do Estado.',
    totalModulos: 10,
    cap1Gratuito: true,
    topicosSumario: [
      'Capítulo 1 — Teoria da Constituição, Classificação e Poder Constituinte',
      'Capítulo 2 — Hermenêutica Constitucional e Eficácia das Normas Constitucionais',
      'Capítulo 3 — Direitos e Garantias Fundamentais (Art. 5º CF) e Remédios Constitucionais',
      'Capítulo 4 — Direitos Sociais, Nacionalidade e Direitos Políticos (Arts. 6º a 17 CF)',
      'Capítulo 5 — Organização Político-Administrativa e Repartição de Competências',
      'Capítulo 6 — Poder Legislativo e Processo Legislativo (Emendas e Medidas Provisórias)',
      'Capítulo 7 — Poder Executivo, Crimes de Responsabilidade e Imunidades Presidenciais',
      'Capítulo 8 — Poder Judiciário, Súmula Vinculante e Conselho Nacional de Justiça',
      'Capítulo 9 — Controle Difuso e Concentrado de Constitucionalidade (ADI, ADC, ADPF, ADO)',
      'Capítulo 10 — Defesa do Estado, Ordem Econômica e Ordem Social',
    ],
    textoCap1Custom: `CAPÍTULO 1 — TEORIA DA CONSTITUIÇÃO, CLASSIFICAÇÃO E PODER CONSTITUINTE

1. CLASSIFICAÇÃO DA CONSTITUIÇÃO FEDERAL DE 1988
A CF/88 classifica-se doutrinariamente como:
• Quanto à origem: Promulgada (democrática ou popular), fruto de Assembleia Nacional Constituinte eleita pelo povo.
• Quanto à forma: Escrita (codificada em um único texto sistematizado).
• Quanto ao modo de elaboração: Dogmática (elaborada em determinado momento histórico segundo dogmas políticos e jurídicos).
• Quanto à estabilidade/mutabilidade: Rígida (exige procedimento solene e mais dificultoso para alteração — art. 60 CF: 2 turnos em cada Casa do Congresso Nacional, aprovação por 3/5 dos votos). Obs.: Alexandre de Moraes a denomina "super-rígida" em razão das cláusulas pétreas (art. 60, § 4º).
• Quanto à extensão: Analítica (prolixa).

2. PODER CONSTITUINTE ORIGINÁRIO (PCO) VS. DERIVADO (PCD)
• Poder Constituinte Originário: Instaura uma nova ordem jurídica, rompendo com a anterior. Características clássicas: Inicial, Ilimitado juridicamente (segundo a corrente positivista), Incondicionado e Permanente.
• Poder Constituinte Derivado Reformador: Manifesta-se por meio das Emendas Constitucionais (art. 60 CF) e está sujeito a limitações:
  a) Formais/Procedimentais: iniciativa restrita (1/3 da Câmara, 1/3 do Senado, Presidente da República ou mais da metade das Assembleias Legislativas), quórum qualificado de 3/5 em dois turnos e promulgação pelas Mesas da Câmara e do Senado (sem sanção ou veto presidencial).
  b) Circunstanciais: proibição de emenda na vigência de intervenção federal, estado de defesa ou estado de sítio (art. 60, § 1º).
  c) Materiais (Cláusulas Pétreas — art. 60, § 4º): Forma federativa de Estado; Voto direto, secreto, universal e periódico; Separação dos Poderes; Direitos e garantias individuais.

3. RECEPÇÃO, REPRISTINAÇÃO E DESCONSTITUCIONALIZAÇÃO
• Recepção: Normas infraconstitucionais anteriores materialmente compatíveis com a nova Constituição são recepcionadas com nova roupagem (ex.: CTN de 1966 e Código Penal de 1940).
• Repristinação: No ordenamento brasileiro, não existe repristinação tácita (art. 2º, § 3º, da LINDB), exigindo previsão expressa.`,
  },
  {
    disciplina: 'DIREITO PENAL',
    titulo: 'TRATADO DE DIREITO PENAL: TEORIA DO CRIME, PENAS E PARTE ESPECIAL',
    autores: 'Dra. Gabriela Vasconcelos & Prof. Dr. Nelson Hungria Filho',
    tipo: 'Manual Extensivo',
    grupoArea: 'Direito Material',
    badgeTempoOuPaginas: '52 Págs',
    descricao:
      'Manual de mais de 50 páginas integrando Teoria Analítica do Crime (fato típico, ilicitude, culpabilidade), concurso de pessoas, dosimetria da pena, causas de extinção da punibilidade e crimes em espécie.',
    totalModulos: 10,
    topicosSumario: [
      'Capítulo 1 — Princípios Constitucionais Penais e Aplicação da Lei Penal no Tempo e Espaço',
      'Capítulo 2 — Fato Típico: Conduta, Nexo Causal, Resultado e Tipicidade (Dolo e Culpa)',
      'Capítulo 3 — Iter Criminis: Tentativa, Desistência Voluntária e Arrependimento Posterior',
      'Capítulo 4 — Ilicitude e Excludentes (Legítima Defesa, Estado de Necessidade e Estrito Cumprimento)',
      'Capítulo 5 — Culpabilidade: Imputabilidade, Potencial Consciência da Ilicitude e Exigibilidade',
      'Capítulo 6 — Concurso de Pessoas (Coautoria, Participação e Comunicabilidade de Circunstâncias)',
      'Capítulo 7 — Teoria da Pena, Sistema Trifásico (Art. 68 CP) e Regimes de Cumprimento',
      'Capítulo 8 — Concurso de Crimes, Suspensão Condicional e Livramento Condicional',
      'Capítulo 9 — Extinção da Punibilidade e Prescrição Penal (Arts. 107 a 119 CP)',
      'Capítulo 10 — Crimes contra a Pessoa, Patrimônio, Dignidade Sexual e Administração Pública',
    ],
  },
  {
    disciplina: 'PROCESSO CIVIL',
    titulo: 'MANUAL COMPLETO DE PROCESSO CIVIL E RECURSOS NO CPC/2015',
    autores: 'Prof. Rodrigo Tavares & Dra. Lilian Vasconcelos',
    tipo: 'Manual Extensivo',
    grupoArea: 'Direito Processual',
    badgeTempoOuPaginas: '55 Págs',
    descricao:
      'Manual de mais de 50 páginas com análise sistêmica do CPC/15: princípios processuais, tutelas provisórias, competência, petição inicial e defesas, fase probatória, precedentes obrigatórios e teoria geral recursal.',
    totalModulos: 10,
    topicosSumario: [
      'Capítulo 1 — Normas Fundamentais do Processo Civil e Negócios Jurídicos Processuais',
      'Capítulo 2 — Jurisdição, Competência Interna e Cooperação Nacional',
      'Capítulo 3 — Partes, Procuradores, Litisconsórcio e Intervenção de Terceiros',
      'Capítulo 4 — Tutelas Provisórias de Urgência e de Evidência (Arts. 294 a 311 CPC)',
      'Capítulo 5 — Petição Inicial, Improcedência Liminar e Audiência de Conciliação',
      'Capítulo 6 — Contestação, Reconvenção, Revelia e Saneamento do Processo',
      'Capítulo 7 — Teoria Geral das Provas, Ônus Dinâmico e Sentença (Art. 489 CPC)',
      'Capítulo 8 — Cumprimento de Sentença e Processo de Execução de Título Extrajudicial',
      'Capítulo 9 — Sistema de Precedentes Obrigatórios (Art. 927 CPC) e IRDR',
      'Capítulo 10 — Recursos em Espécie: Apelação, Agravo de Instrumento, Resp e RE',
    ],
  },
  {
    disciplina: 'DIREITO DO TRABALHO',
    titulo: 'CURSO EXTENSIVO DE DIREITO MATERIAL E PROCESSUAL DO TRABALHO',
    autores: 'Dra. Camila Vasconcellos & Prof. Felipe Rocha',
    tipo: 'Manual Extensivo',
    grupoArea: 'Direito Material',
    badgeTempoOuPaginas: '50 Págs',
    descricao:
      'Tratado exaustivo de 50 páginas integrando Direito Individual e Coletivo do Trabalho pós-Reforma (Lei 13.467/17), jornada, rescisão contratual, estabilidades, rito sumaríssimo, recursos trabalhistas e execução.',
    totalModulos: 10,
    topicosSumario: [
      'Capítulo 1 — Relação de Trabalho vs. Relação de Emprego e Sujeitos do Contrato',
      'Capítulo 2 — Grupo Econômico, Sucessão Trabalhista e Terceirização',
      'Capítulo 3 — Duração do Trabalho, Horas Extras, Banco de Horas e Teletrabalho',
      'Capítulo 4 — Remuneração, Salário, Equiparação Salarial e Adicionais',
      'Capítulo 5 — Alteração, Suspensão e Interrupção do Contrato de Trabalho',
      'Capítulo 6 — Extinção do Contrato: Justa Causa, Rescisão Indireta e Verbas Rescisórias',
      'Capítulo 7 — Estabilidades Provisórias e Fundo de Garantia (FGTS)',
      'Capítulo 8 — Direito Coletivo: Sindicatos, Negociação Coletiva (Art. 611-A CLT) e Greve',
      'Capítulo 9 — Processo do Trabalho: Competência, Ritos e Audiência Trabalhista',
      'Capítulo 10 — Recursos Trabalhistas (RO, RR, Agravo de Petição) e Execução na CLT',
    ],
  },
  {
    disciplina: 'DIREITO ADMINISTRATIVO',
    titulo: 'MANUAL COMPLETO DE DIREITO ADMINISTRATIVO E NOVA LEI DE LICITAÇÕES',
    autores: 'Dra. Marina Silveira & Prof. Dr. Celso Antônio',
    tipo: 'Manual Extensivo',
    grupoArea: 'Direito Material',
    badgeTempoOuPaginas: '52 Págs',
    descricao:
      'Tratado exaustivo de 52 páginas cobrindo Regime Jurídico Administrativo, Atos Administrativos, Poderes da Administração, Nova Lei de Licitações 14.133/21, Improbidade Administrativa e Responsabilidade Civil do Estado.',
    totalModulos: 10,
    topicosSumario: [
      'Capítulo 1 — Regime Jurídico Administrativo e Princípios Expressos e Implícitos (LIMPE)',
      'Capítulo 2 — Organização Administrativa: Descentralização, Autarquias, EP e SEM',
      'Capítulo 3 — Poderes Administrativos: Hierárquico, Disciplinar, Regulamentar e de Polícia',
      'Capítulo 4 — Atos Administrativos: Requisitos, Atributos e Extinção (Anulação e Revogação)',
      'Capítulo 5 — Nova Lei de Licitações e Contratos Administrativos (Lei nº 14.133/2021)',
      'Capítulo 6 — Serviços Públicos, Concessões e Permissões (Lei nº 8.987/95 e PPPs)',
      'Capítulo 7 — Agentes Públicos e Regime Constitucional dos Servidores',
      'Capítulo 8 — Improbidade Administrativa após a Lei nº 14.230/2021 (Exigência de Dolo)',
      'Capítulo 9 — Intervenção do Estado na Propriedade (Desapropriação e Tombamento)',
      'Capítulo 10 — Responsabilidade Civil do Estado (Art. 37, § 6º, CF) e Controle',
    ],
  },
  {
    disciplina: 'DIREITO TRIBUTÁRIO',
    titulo: 'COMPÊNDIO EXTENSIVO DE DIREITO TRIBUTÁRIO E SISTEMA TRIBUTÁRIO NACIONAL',
    autores: 'Prof. Dr. Alexandre Nogueira & Dra. Vanessa Castilho',
    tipo: 'Manual Extensivo',
    grupoArea: 'Direito Material',
    badgeTempoOuPaginas: '50 Págs',
    descricao:
      'Manual de 50 páginas sobre o Sistema Tributário Constitucional, princípios e limitações ao poder de tributar, imunidades tributárias, espécies de tributos, obrigação, crédito, decadência e prescrição no CTN.',
    totalModulos: 10,
    topicosSumario: [
      'Capítulo 1 — Conceito de Tributo (Art. 3º CTN) e Espécies Tributárias (Teoria Pentapartite)',
      'Capítulo 2 — Competência Tributária e Repartição Constitucional de Receitas',
      'Capítulo 3 — Limitações Constitucionais ao Poder de Tributar (Princípios Tributários)',
      'Capítulo 4 — Imunidades Tributárias Constitucionais (Art. 150, VI, CF)',
      'Capítulo 5 — Legislação Tributária, Vigência, Aplicação e Interpretação no CTN',
      'Capítulo 6 — Obrigação Tributária, Fato Gerador, Sujeição Passiva e Responsabilidade',
      'Capítulo 7 — Crédito Tributário e Modalidades de Lançamento (Ofício, Declaração e Homologação)',
      'Capítulo 8 — Suspensão, Extinção e Exclusão do Crédito Tributário (Arts. 151, 156 e 175 CTN)',
      'Capítulo 9 — Decadência e Prescrição Tributária (Arts. 150, § 4º, 173 e 174 CTN)',
      'Capítulo 10 — Garantias do Crédito, Administração Tributária e Processo Judicial Tributário',
    ],
  },
  {
    disciplina: 'DIREITOS HUMANOS',
    titulo: 'TRATADO INTEGRADO DE DISCIPLINAS TRANSVERSAIS E DIREITOS HUMANOS',
    autores: 'Dra. Carolina Freitas & Prof. Thiago Meirelles',
    tipo: 'Manual Extensivo',
    grupoArea: 'Especializadas',
    badgeTempoOuPaginas: '58 Págs',
    descricao:
      'Manual integrado de 58 páginas reunindo com alta densidade analítica as matérias estratégicas da 1ª Fase: Direitos Humanos, Direito Ambiental, Direito do Consumidor, ECA, Filosofia e Direito Internacional.',
    totalModulos: 10,
    topicosSumario: [
      'Capítulo 1 — Teoria Geral dos Direitos Humanos e Gerações/Dimensões de Direitos',
      'Capítulo 2 — Sistema Global da ONU e Declaração Universal de 1948',
      'Capítulo 3 — Sistema Interamericano (Pacto de San José, Comissão e Corte IDH)',
      'Capítulo 4 — Incorporação de Tratados no Brasil (EC 45/2004 e Supralegalidade)',
      'Capítulo 5 — Direito Ambiental Constitucional (Art. 225 CF) e Sisnama',
      'Capítulo 6 — Direito do Consumidor: Relação de Consumo e Responsabilidade Civil',
      'Capítulo 7 — Estatuto da Criança e do Adolescente: Ato Infracional e Adoção',
      'Capítulo 8 — Direito Internacional Público e Privado (LINDB e Lei de Migração)',
      'Capítulo 9 — Filosofia do Direito: Jusnaturalismo, Positivismo e Pós-Positivismo',
      'Capítulo 10 — Direito Eleitoral e Direito Financeiro Essenciais para a OAB',
    ],
  },
  {
    disciplina: 'LEI DE EXECUÇÃO PENAL (LEP)',
    titulo: 'TRATADO COMPLETO DE EXECUÇÃO PENAL (LEP - LEI 7.210/84) E ALTERAÇÕES DA LEI 14.843/24',
    autores: 'Prof. Dr. Rafael Prado & Núcleo de Execução Penal',
    tipo: 'Manual Extensivo',
    grupoArea: 'Direito Processual',
    badgeTempoOuPaginas: '52 Págs',
    descricao:
      'Manual completo e verticalizado com mais de 50 páginas didáticas examinando a Lei de Execução Penal (Lei 7.210/84): o regime de progressão após o Pacote Anticrime, saídas temporárias (Lei 14.843/24), remição e RDD.',
    totalModulos: 6,
    topicosSumario: [
      'Capítulo 1 — Natureza Jurisdicional da Execução Penal e Competência do Juízo da VEP',
      'Capítulo 2 — Direitos, Deveres e Disciplina do Preso (Faltas Graves e RDD)',
      'Capítulo 3 — Progressão de Regime e Percentuais do Art. 112 da LEP (Pacote Anticrime)',
      'Capítulo 4 — Saídas Temporárias e Permissões de Saída após a Lei nº 14.843/2024',
      'Capítulo 5 — Remição da Pena pelo Trabalho, Estudo e Leitura (Art. 126 LEP)',
      'Capítulo 6 — Livramento Condicional, Monitoração Eletrônica e Agravo em Execução (Art. 197)',
    ],
  },
  {
    disciplina: 'DIREITO CIVIL',
    titulo: 'TRATADO EXTENSIVO DE DIREITO CIVIL: DA LINDB ÀS SUCESSÕES',
    autores: 'Corpo Docente de Direito Civil - Aprova Direito',
    tipo: 'Manual Extensivo',
    grupoArea: 'Direito Material',
    badgeTempoOuPaginas: '54 Págs',
    descricao:
      'Manual exaustivo com mais de 50 páginas didáticas abrangendo todos os livros do Código Civil de 2002 e a LINDB. Aborda Parte Geral, Teoria Geral das Obrigações, Contratos, Responsabilidade Civil, Reais, Família e Sucessões.',
    totalModulos: 10,
    cap1Gratuito: true,
    topicosSumario: [
      'Capítulo 1 — LINDB, Personalidade Jurídica, Direitos da Personalidade e Pessoa Jurídica',
      'Capítulo 2 — Bens Jurídicos e Fatos, Atos e Negócios Jurídicos (Validade e Defeitos)',
      'Capítulo 3 — Prescrição e Decadência no Código Civil (Arts. 189 a 211 CC)',
      'Capítulo 4 — Teoria Geral das Obrigações, Adimplemento e Inadimplemento',
      'Capítulo 5 — Teoria Geral dos Contratos e Contratos em Espécie',
      'Capítulo 6 — Responsabilidade Civil Subjetiva, Objetiva e Quantificação do Dano',
      'Capítulo 7 — Direito das Coisas: Posse, Propriedade, Usucapião e Direitos Reais',
      'Capítulo 8 — Direito de Família: Casamento, União Estável, Regimes de Bens e Alimentos',
      'Capítulo 9 — Direito das Sucessões: Sucessão Legítima, Ordem de Vocação e Testamento',
      'Capítulo 10 — Súmulas e Precedentes Vinculantes do STJ em Direito Privado',
    ],
    textoCap1Custom: `CAPÍTULO 1 — LINDB, PERSONALIDADE JURÍDICA, DIREITOS DA PERSONALIDADE E PESSOA JURÍDICA

1. LEI DE INTRODUÇÃO ÀS NORMAS DO DIREITO BRASILEIRO (DECRETO-LEI 4.657/42)
• Vacatio Legis (art. 1º LINDB): Salvo disposição contrária, a lei começa a vigorar em todo o país 45 (quarenta e cinco) dias depois de oficialmente publicada. Nos Estados estrangeiros, a obrigatoriedade da lei brasileira, quando admitida, inicia-se 3 (três) meses depois de oficialmente publicada.
• Princípio da Continuidade das Leis (art. 2º LINDB): Não se destinando à vigência temporária, a lei terá vigor até que outra a modifique ou revogue.

2. PERSONALIDADE CIVIL E CAPACIDADE (ARTS. 1º A 6º DO CÓDIGO CIVIL)
A personalidade civil da pessoa começa do nascimento com vida; mas a lei põe a salvo, desde a concepção, os direitos do nascituro (art. 2º CC).
• Absolutamente Incapazes (art. 3º CC — redação dada pelo Estatuto da Pessoa com Deficiência, Lei 13.146/2015): APENAS os menores de 16 (dezesseis) anos.
• Relativamente Incapazes (art. 4º CC):
  I — os maiores de dezesseis e menores de dezoito anos;
  II — os ébrios habituais e os viciados em tóxico;
  III — aqueles que, por causa transitória ou permanente, não puderem exprimir sua vontade;
  IV — os pródigos.

3. EMANCIPAÇÃO (ART. 5º, PARÁGRAFO ÚNICO, CC)
A menoridade cessa aos 18 anos completos. Antecipa-se a capacidade plena pela emancipação:
a) Voluntária: concessão dos pais, ou de um deles na falta do outro, mediante instrumento público, independentemente de homologação judicial, se o menor tiver 16 anos completos;
b) Judicial: por sentença do juiz, ouvido o tutor, se o menor tiver 16 anos completos;
c) Legal: pelo casamento; pelo exercício de emprego público efetivo; pela colação de grau em curso de ensino superior; pelo estabelecimento civil ou comercial, ou pela existência de relação de emprego, desde que, em função deles, o menor com 16 anos completos tenha economia própria.

4. DESCONSIDERAÇÃO DA PERSONALIDADE JURÍDICA (ART. 50 CC)
Em caso de abuso da personalidade jurídica, caracterizado pelo desvio de finalidade ou pela confusão patrimonial, pode o juiz, a requerimento da parte, ou do Ministério Público quando lhe couber intervir no processo, desconsiderá-la para que os efeitos de certas e determinadas relações de obrigações sejam estendidos aos bens particulares de administradores ou de sócios da pessoa jurídica beneficiados direta ou indiretamente pelo abuso.`,
  },
  {
    disciplina: 'DIREITO EMPRESARIAL',
    titulo: 'TRATADO EXTENSIVO DE DIREITO EMPRESARIAL: TEORIA DA EMPRESA, SOCIEDADES E FALÊNCIA',
    autores: 'Coordenação Acadêmica de Direito Empresarial - Aprova Direito',
    tipo: 'Manual Extensivo',
    grupoArea: 'Direito Material',
    badgeTempoOuPaginas: '54 Págs',
    descricao:
      'Manual abrangente com mais de 50 páginas sobre o Direito Empresarial moderno. Analisa Teoria da Empresa, Estabelecimento Empresarial, Direito Societário (Limitada e S/A), Títulos de Crédito e Recuperação Judicial.',
    totalModulos: 10,
    topicosSumario: [
      'Capítulo 1 — Teoria da Empresa (Art. 966 CC), Empresário Individual e Registro Público',
      'Capítulo 2 — Estabelecimento Empresarial, Trespasse e Proteção ao Ponto Comercial',
      'Capítulo 3 — Direito Societário: Sociedades Personificadas e Não Personificadas',
      'Capítulo 4 — Sociedade Limitada: Quotas, Administração, Deliberações e Dissolução Parcial',
      'Capítulo 5 — Sociedade Anônima (Lei 6.404/76): Ações, Debêntures e Órgãos Sociais',
      'Capítulo 6 — Propriedade Industrial (Lei 9.279/96): Patentes, Marcas e Desenho Industrial',
      'Capítulo 7 — Teoria Geral dos Títulos de Crédito e Princípios Cambiários',
      'Capítulo 8 — Letra de Câmbio, Nota Promissória, Cheque e Duplicata Mercantil',
      'Capítulo 9 — Recuperação Judicial e Extrajudicial (Lei 11.101/05 atualizada)',
      'Capítulo 10 — Processo Falimentar, Classificação dos Créditos e Ação Revocatória',
    ],
  },

  // ==================== 20 RESUMOS POR DISCIPLINA ====================
  {
    disciplina: 'ÉTICA PROFISSIONAL',
    titulo: 'MANUAL DE PRERROGATIVAS E ÉTICA NA ADVOCACIA (LEI 8.906/94)',
    autores: 'Prof. Lucas Mendes - Especialista OAB FGV',
    tipo: 'Resumo por Disciplina',
    grupoArea: 'Fundamentais',
    badgeTempoOuPaginas: '15 min de leitura',
    descricao:
      'Resumo completo e sistematizado dos arts. 6º a 26 do Estatuto da OAB: prerrogativas, incompatibilidades e honorários.',
    totalModulos: 3,
    topicosSumario: [
      'Módulo 1 — Prerrogativas Profissionais e Desagravo Público',
      'Módulo 2 — Incompatibilidades vs. Impedimentos',
      'Módulo 3 — Tabela Esquematizada de Honorários e Infrações',
    ],
  },
  {
    disciplina: 'DIREITO CONSTITUCIONAL',
    titulo: 'GUIA DO CONTROLE DE CONSTITUCIONALIDADE E DIREITOS FUNDAMENTAIS',
    autores: 'Dra. Beatriz Albuquerque - Mestre em Direito Constitucional',
    tipo: 'Resumo por Disciplina',
    grupoArea: 'Fundamentais',
    badgeTempoOuPaginas: '18 min de leitura',
    descricao:
      'Quadro comparativo entre controle difuso e concentrado (ADI, ADC, ADO, ADPF) e teoria dos direitos fundamentais.',
    totalModulos: 2,
    topicosSumario: [
      'Módulo 1 — Quadro Sinótico das Ações do Controle Concentrado',
      'Módulo 2 — Remédios Constitucionais e Legitimidade Ativa',
    ],
  },
  {
    disciplina: 'DIREITO CIVIL',
    titulo: 'COMPÊNDIO DE DIREITO CIVIL: NEGÓCIO JURÍDICO E RESPONSABILIDADE',
    autores: 'Prof. Felipe Guimarães - Advogado e Docente de Direito Civil',
    tipo: 'Resumo por Disciplina',
    grupoArea: 'Direito Material',
    badgeTempoOuPaginas: '20 min de leitura',
    descricao:
      'Invalidade do negócio jurídico, vícios do consentimento, prescrição versus decadência e responsabilidade civil aquiliana.',
    totalModulos: 2,
    topicosSumario: [
      'Módulo 1 — Escada Ponteana e Defeitos do Negócio Jurídico',
      'Módulo 2 — Prazos Prescricionais (Art. 206 CC) e Responsabilidade Civil',
    ],
  },
  {
    disciplina: 'PROCESSO CIVIL',
    titulo: 'MANUAL PRÁTICO DE RECURSOS NO CPC/2015',
    autores: 'Prof. Rodrigo Tavares - Mestre em Processo Civil',
    tipo: 'Resumo por Disciplina',
    grupoArea: 'Direito Processual',
    badgeTempoOuPaginas: '18 min de leitura',
    descricao:
      'Prazos unificados de 15 dias, hipóteses de cabimento do agravo de instrumento e teoria geral recursal.',
    totalModulos: 2,
    topicosSumario: [
      'Módulo 1 — Juízo de Admissibilidade, Efeitos e Preparo Recursal',
      'Módulo 2 — Mapa Mental: Apelação, Agravo de Instrumento e Embargos',
    ],
  },
  {
    disciplina: 'DIREITO PENAL',
    titulo: 'TEORIA GERAL DO CRIME E PENAS NO CÓDIGO PENAL',
    autores: 'Dra. Gabriela Vasconcelos - Especialista em Ciências Criminais',
    tipo: 'Resumo por Disciplina',
    grupoArea: 'Direito Material',
    badgeTempoOuPaginas: '20 min de leitura',
    descricao:
      'Estrutura analítica do crime (fato típico, ilícito e culpável), excludentes de ilicitude, concurso de pessoas e dosimetria da pena.',
    totalModulos: 2,
    topicosSumario: [
      'Módulo 1 — Conceito Analítico de Crime e Excludentes',
      'Módulo 2 — Sistema Trifásico de Dosimetria e Prescrição Penal',
    ],
  },
  {
    disciplina: 'PROCESSO PENAL',
    titulo: 'GUIA DE PROCESSO PENAL: INVESTIGAÇÃO, PRISÕES CAUTELARES E RECURSOS',
    autores: 'Prof. Henrique Martins - Delegado de Polícia e Professor',
    tipo: 'Resumo por Disciplina',
    grupoArea: 'Direito Processual',
    badgeTempoOuPaginas: '22 min de leitura',
    descricao:
      'Inquérito policial, flagrante, prisão preventiva, medidas cautelares diversas da prisão e recursos criminais (RESE e Apelação).',
    totalModulos: 2,
    topicosSumario: [
      'Módulo 1 — Prisões Cautelares (Flagrante, Preventiva e Temporária)',
      'Módulo 2 — Procedimento Comum, Tribunal do Júri e Recursos Penais',
    ],
  },
  {
    disciplina: 'DIREITO DO TRABALHO',
    titulo: 'GUIA PRÁTICO DE DIREITO INDIVIDUAL E COLETIVO DO TRABALHO',
    autores: 'Dra. Camila Vasconcellos - Juíza do Trabalho Aposentada',
    tipo: 'Resumo por Disciplina',
    grupoArea: 'Direito Material',
    badgeTempoOuPaginas: '18 min de leitura',
    descricao:
      'Contrato de trabalho, jornada, equiparação salarial, verbas rescisórias e estabilidades provisórias pós-reforma.',
    totalModulos: 2,
    topicosSumario: [
      'Módulo 1 — Verbas Rescisórias por Modalidade de Extinção',
      'Módulo 2 — Estabilidades Provisórias e Negociação Coletiva',
    ],
  },
  {
    disciplina: 'PROCESSO DO TRABALHO',
    titulo: 'MANUAL DE PROCESSO DO TRABALHO: RITOS, AUDIÊNCIA E RECURSOS',
    autores: 'Prof. Felipe Rocha - Advogado Trabalhista e Professor',
    tipo: 'Resumo por Disciplina',
    grupoArea: 'Direito Processual',
    badgeTempoOuPaginas: '17 min de leitura',
    descricao:
      'Ritos ordinário e sumaríssimo, revelia trabalhista, depósito recursal e Recursos no TST.',
    totalModulos: 2,
    topicosSumario: [
      'Módulo 1 — Rito Sumaríssimo, Audiência e Ônus da Prova',
      'Módulo 2 — Recursos Trabalhistas e Depósito Recursal (Art. 899 CLT)',
    ],
  },
  {
    disciplina: 'DIREITO ADMINISTRATIVO',
    titulo: 'DIREITO ADMINISTRATIVO: ATOS, CONTRATOS E A NOVA LEI DE LICITAÇÕES (14.133/21)',
    autores: 'Dra. Marina Silveira - Procuradora do Estado',
    tipo: 'Resumo por Disciplina',
    grupoArea: 'Direito Material',
    badgeTempoOuPaginas: '20 min de leitura',
    descricao:
      'Nova Lei 14.133/21, atributos do ato administrativo, responsabilidade civil objetiva do Estado e nova Lei de Improbidade.',
    totalModulos: 2,
    topicosSumario: [
      'Módulo 1 — Modalidades e Critérios de Julgamento na Lei 14.133/21',
      'Módulo 2 — Atos Administrativos, Poderes e Improbidade Dolosa',
    ],
  },
  {
    disciplina: 'DIREITO TRIBUTÁRIO',
    titulo: 'GUIA ESSENCIAL DE DIREITO TRIBUTÁRIO: PRINCÍPIOS, IMUNIDADES E CRÉDITO',
    autores: 'Prof. Alexandre Nogueira - Juiz Federal e Especialista em Tributário',
    tipo: 'Resumo por Disciplina',
    grupoArea: 'Direito Material',
    badgeTempoOuPaginas: '19 min de leitura',
    descricao:
      'Princípios da anterioridade, imunidades recíproca e religiosa, causas de suspensão e extinção do crédito tributário no CTN.',
    totalModulos: 2,
    topicosSumario: [
      'Módulo 1 — Quadro de Anterioridade Anual e Nonagesimal por Tributo',
      'Módulo 2 — Suspensão, Extinção e Exclusão do Crédito Tributário',
    ],
  },
  {
    disciplina: 'DIREITO EMPRESARIAL',
    titulo: 'MANUAL DE DIREITO EMPRESARIAL: SOCIEDADES, TÍTULOS E FALÊNCIA',
    autores: 'Dra. Vanessa Castilho - Advogada Empresarialista',
    tipo: 'Resumo por Disciplina',
    grupoArea: 'Direito Material',
    badgeTempoOuPaginas: '17 min de leitura',
    descricao:
      'Teoria da empresa (art. 966 CC), sociedade limitada, títulos de crédito e processo de recuperação judicial e falência.',
    totalModulos: 2,
    topicosSumario: [
      'Módulo 1 — Sociedade Limitada e Títulos de Crédito',
      'Módulo 2 — Recuperação Judicial e Ordem de Classificação na Falência',
    ],
  },
  {
    disciplina: 'DIREITO AMBIENTAL',
    titulo: 'GUIA DE DIREITO AMBIENTAL: PRINCÍPIOS, LICENCIAMENTO E RESPONSABILIDADE',
    autores: 'Prof. Renato Silveira - Mestre em Direito Socioambiental',
    tipo: 'Resumo por Disciplina',
    grupoArea: 'Especializadas',
    badgeTempoOuPaginas: '15 min de leitura',
    descricao:
      'Princípios da precaução e poluidor-pagador, tríplice responsabilidade ecológica e regime do Código Florestal.',
    totalModulos: 2,
    topicosSumario: [
      'Módulo 1 — Licenciamento Ambiental (LP, LI, LO) e Competência (LC 140/11)',
      'Módulo 2 — Unidades de Conservação (SNUC) e Código Florestal (APP e RL)',
    ],
  },
  {
    disciplina: 'DIREITO INTERNACIONAL',
    titulo: 'MANUAL DE DIREITO INTERNACIONAL: TRATADOS, NACIONALIDADE E ESTRANGEIROS',
    autores: 'Dra. Carolina Freitas - Doutora em Direito Internacional',
    tipo: 'Resumo por Disciplina',
    grupoArea: 'Especializadas',
    badgeTempoOuPaginas: '16 min de leitura',
    descricao:
      'Processo de internalização de tratados, status dos tratados de Direitos Humanos, perda de nacionalidade e Lei de Migração.',
    totalModulos: 2,
    topicosSumario: [
      'Módulo 1 — Internalização de Tratados e Hierarquia Normativa',
      'Módulo 2 — Lei de Migração (Extradição, Expulsão e Deportação)',
    ],
  },
  {
    disciplina: 'DIREITOS HUMANOS',
    titulo: 'GUIA DE DIREITOS HUMANOS E SISTEMA INTERAMERICANO',
    autores: 'Prof. Thiago Meirelles - Especialista em Direitos Fundamentais',
    tipo: 'Resumo por Disciplina',
    grupoArea: 'Fundamentais',
    badgeTempoOuPaginas: '15 min de leitura',
    descricao:
      'Pacto de San José da Costa Rica (CADH), controle de convencionalidade e atuação da Comissão e Corte IDH.',
    totalModulos: 2,
    topicosSumario: [
      'Módulo 1 — Convenção Americana e Controle de Convencionalidade',
      'Módulo 2 — Petições Individuais na Comissão e Corte Interamericana',
    ],
  },
  {
    disciplina: 'DIREITO DO CONSUMIDOR',
    titulo: 'MANUAL DE DIREITO DO CONSUMIDOR: VÍCIO, FATO DO PRODUTO E CONTRATOS',
    autores: 'Dra. Tatiane Moreira - Especialista em Relações de Consumo',
    tipo: 'Resumo por Disciplina',
    grupoArea: 'Especializadas',
    badgeTempoOuPaginas: '16 min de leitura',
    descricao:
      'Código de Defesa do Consumidor (Lei 8.078/90), vício versus defeito, decadência e direito de arrependimento.',
    totalModulos: 2,
    topicosSumario: [
      'Módulo 1 — Responsabilidade pelo Fato (Acidente) vs. Vício do Produto',
      'Módulo 2 — Práticas Abusivas, Desconsideração (Art. 28 CDC) e Prescrição',
    ],
  },
  {
    disciplina: 'DIREITO DA CRIANÇA E DO ADOLESCENTE',
    titulo: 'GUIA DO ESTATUTO DA CRIANÇA E DO ADOLESCENTE (LEI 8.069/90)',
    autores: 'Prof. Marcelo Brandão - Promotor da Infância e Juventude',
    tipo: 'Resumo por Disciplina',
    grupoArea: 'Especializadas',
    badgeTempoOuPaginas: '15 min de leitura',
    descricao:
      'Ato infracional, medidas socioeducativas, internação, convivência familiar, guarda, tutela e adoção.',
    totalModulos: 2,
    topicosSumario: [
      'Módulo 1 — Adoção, Guarda e Autorização para Viagem',
      'Módulo 2 — Ato Infracional e Medidas Socioeducativas (Internação)',
    ],
  },
  {
    disciplina: 'DIREITO PREVIDENCIÁRIO',
    titulo: 'MANUAL DE DIREITO PREVIDENCIÁRIO: BENEFÍCIOS, SEGURADOS E REFORMA',
    autores: 'Dra. Cristiane Fontes - Especialista em Seguridade Social',
    tipo: 'Resumo por Disciplina',
    grupoArea: 'Especializadas',
    badgeTempoOuPaginas: '17 min de leitura',
    descricao:
      'Segurados do RGPS, carência, benefício por incapacidade temporária, pensão por morte e novidades da EC 103/19.',
    totalModulos: 2,
    topicosSumario: [
      'Módulo 1 — Segurados Obrigatórios, Facultativos e Período de Graça',
      'Módulo 2 — Benefícios do RGPS e Regras Pós-Reforma (EC 103/2019)',
    ],
  },
  {
    disciplina: 'DIREITO FINANCEIRO',
    titulo: 'COMPÊNDIO DE DIREITO FINANCEIRO: ORÇAMENTO E RESPONSABILIDADE FISCAL',
    autores: 'Prof. Leonardo Arantes - Auditor de Controle Externo',
    tipo: 'Resumo por Disciplina',
    grupoArea: 'Especializadas',
    badgeTempoOuPaginas: '15 min de leitura',
    descricao:
      'Leis orçamentárias (PPA, LDO e LOA), princípios orçamentários e limites de despesa com pessoal da LRF.',
    totalModulos: 2,
    topicosSumario: [
      'Módulo 1 — Ciclo Orçamentário (PPA, LDO, LOA) e Princípios Orçamentários',
      'Módulo 2 — Lei de Responsabilidade Fiscal (LC 101/00) e Precatórios',
    ],
  },
  {
    disciplina: 'DIREITO ELEITORAL',
    titulo: 'GUIA DE DIREITO ELEITORAL: ELEGIBILIDADE, INELEGIBILIDADES E AÇÕES',
    autores: 'Dra. Patrícia Dantas - Advogada Eleitoralista',
    tipo: 'Resumo por Disciplina',
    grupoArea: 'Especializadas',
    badgeTempoOuPaginas: '16 min de leitura',
    descricao:
      'Condições de elegibilidade, causas de inelegibilidade, Lei da Ficha Limpa (LC 135/10) e ações eleitorais essenciais.',
    totalModulos: 2,
    topicosSumario: [
      'Módulo 1 — Condições de Elegibilidade e Inelegibilidades Constitucionais',
      'Módulo 2 — Lei da Ficha Limpa e Ações Eleitorais (AIJE, AIME e RCED)',
    ],
  },
  {
    disciplina: 'FILOSOFIA DO DIREITO',
    titulo: 'MANUAL DE FILOSOFIA DO DIREITO: DAS LEIS NATURAIS AO PÓS-POSITIVISMO',
    autores: 'Prof. Dr. Eduardo Sampaio - Doutor em Filosofia Jurídica',
    tipo: 'Resumo por Disciplina',
    grupoArea: 'Fundamentais',
    badgeTempoOuPaginas: '16 min de leitura',
    descricao:
      'Jusnaturalismo clássico e moderno, Positivismo Jurídico (Kelsen e Hart) e teoria dos princípios de Dworkin e Alexy.',
    totalModulos: 2,
    topicosSumario: [
      'Módulo 1 — Jusnaturalismo (Aristóteles, Tomás de Aquino) e Positivismo (Kelsen/Hart)',
      'Módulo 2 — Pós-Positivismo: Dworkin, Robert Alexy e Teoria da Argumentação',
    ],
  },
];

export const APOSTILAS_JURIDICAS: ApostilaJuridica[] = SEEDS_APOSTILAS.map((seed, idx) => {
  const capitulos: CapituloApostila[] = seed.topicosSumario.map((topico, cIdx) => {
    const isCap1 = cIdx === 0;
    const gratuito = Boolean(seed.cap1Gratuito && isCap1);
    const conteudo =
      isCap1 && seed.textoCap1Custom
        ? seed.textoCap1Custom
        : `${topico.toUpperCase()}

1. PANORAMA DOUTRINÁRIO E LEGISLATIVO
Este módulo integra a obra "${seed.titulo}", elaborada por ${seed.autores}, estruturada especificamente para a preparação de alta performance no Exame de Ordem (FGV) e concursos jurídicos.

2. PONTOS DE ATENÇÃO NA PROVA DA FGV
• Leitura atenta dos dispositivos legais correlatos e das súmulas vinculantes e dos Tribunais Superiores (STF, STJ e TST).
• Distinção entre regra geral e exceções legais expressas, principal foco das questões de caso concreto da banca examinadora.
• Revisão ativa através da resolução imediata das questões comentadas da disciplina no banco de questões da plataforma.

3. SÍNTESE ESQUEMATIZADA PARA REVISÃO RÁPIDA
• Identifique os sujeitos da relação jurídica, os prazos legais aplicáveis e os requisitos formais exigidos pela legislação vigente.
• Em questões práticas, verifique sempre a existência de preliminares, causas impeditivas, modificativas ou extintivas do direito.`;

    return {
      numero: cIdx + 1,
      titulo: topico,
      gratuito,
      conteudo,
    };
  });

  return {
    id: `apostila-${idx + 1}`,
    disciplina: seed.disciplina,
    titulo: seed.titulo,
    autores: seed.autores,
    tipo: seed.tipo,
    grupoArea: seed.grupoArea,
    badgeTempoOuPaginas: seed.badgeTempoOuPaginas,
    descricao: seed.descricao,
    totalModulos: seed.totalModulos,
    cap1Gratuito: Boolean(seed.cap1Gratuito),
    capitulos,
  };
});

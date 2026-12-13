export interface PecaCarreira {
  id: string;
  titulo: string;
  fase: string;
  fundamentoLegal: string;
  estruturaTopicos: string[];
  dicaBanca: string;
}

export interface DisciplinaTrilha {
  nome: string;
  peso: 'Alta Incidência' | 'Média Incidência' | 'Complementar';
  percentualProva: number;
  legislacaoBase: string[];
  topicosEdital: string[];
}

export interface TrilhaCarreira {
  id: string;
  nome: string;
  sigla: string;
  subtitulo: string;
  bancas: string[];
  requisitos: string;
  etapasConcurso: string[];
  qtdQuestoesSimulado: number;
  tempoSimuladoMinutos: number;
  instrucaoTutorIA: string;
  disciplinas: DisciplinaTrilha[];
  pecasExclusivas: PecaCarreira[];
  roteiroSemanal: { dia: string; foco: string; meta: string }[];
}

export const TRILHAS_CARREIRA: TrilhaCarreira[] = [
  {
    id: 'oab',
    nome: 'Exame da OAB',
    sigla: 'OAB / FGV',
    subtitulo: '1ª Fase Objetiva (80 questões) e 2ª Fase Prático-Profissional',
    bancas: ['FGV'],
    requisitos: 'Bacharelado em Direito ou matrícula nos 2 últimos semestres (9º/10º)',
    etapasConcurso: ['1ª Fase: Prova Objetiva (80 questões — mínimo 40 acertos)', '2ª Fase: Peça Prático-Profissional + 4 Questões Discursivas'],
    qtdQuestoesSimulado: 80,
    tempoSimuladoMinutos: 300,
    instrucaoTutorIA:
      'Atue como professor preparatório especialista na banca FGV para o Exame da OAB. Destaque sempre a letra seca da lei, o Estatuto da OAB (Lei 8.906/94), súmulas do STF/STJ/TST e as pegadinhas clássicas da FGV.',
    disciplinas: [
      {
        nome: 'Ética Profissional',
        peso: 'Alta Incidência',
        percentualProva: 10,
        legislacaoBase: ['Lei 8.906/94 (Estatuto da OAB)', 'Código de Ética e Disciplina', 'Regulamento Geral'],
        topicosEdital: ['Direitos e prerrogativas do advogado', 'Incompatibilidades e impedimentos', 'Honorários advocatícios', 'Infrações e sanções disciplinares', 'Sociedade de advogados'],
      },
      {
        nome: 'Constitucional',
        peso: 'Alta Incidência',
        percentualProva: 12,
        legislacaoBase: ['Constituição Federal/88', 'Lei 9.868/99 (ADI/ADC)', 'Lei 12.016/09 (Mandado de Segurança)'],
        topicosEdital: ['Direitos e garantias fundamentais', 'Remédios constitucionais', 'Controle de constitucionalidade', 'Organização dos Poderes e Processo Legislativo', 'Repartição de competências'],
      },
      {
        nome: 'Civil',
        peso: 'Alta Incidência',
        percentualProva: 12,
        legislacaoBase: ['Código Civil (Lei 10.406/02)', 'LINDB'],
        topicosEdital: ['Parte Geral: prescrição, decadência e negócio jurídico', 'Obrigações e Responsabilidade Civil', 'Contratos em espécie', 'Direito das Coisas e Posse', 'Direito de Família e Sucessões'],
      },
      {
        nome: 'Proc. Civil',
        peso: 'Alta Incidência',
        percentualProva: 12,
        legislacaoBase: ['CPC/2015 (Lei 13.105/15)', 'Lei 9.099/95 (Juizados Especiais)'],
        topicosEdital: ['Tutelas provisórias', 'Petição inicial, audiência e contestação', 'Recursos (Apelação, Agravo de Instrumento, REsp e RE)', 'Cumprimento de sentença e Execução', 'Procedimentos especiais'],
      },
      {
        nome: 'Penal',
        peso: 'Alta Incidência',
        percentualProva: 11,
        legislacaoBase: ['Código Penal', 'Lei 11.343/06 (Drogas)', 'Lei 11.340/06 (Maria da Penha)'],
        topicosEdital: ['Teoria do crime, ilicitude e culpabilidade', 'Concurso de pessoas e concurso de crimes', 'Dosimetria da pena e prescrição penal', 'Crimes contra a pessoa e contra o patrimônio', 'Crimes contra a Administração Pública'],
      },
      {
        nome: 'Proc. Penal',
        peso: 'Alta Incidência',
        percentualProva: 11,
        legislacaoBase: ['Código de Processo Penal', 'Lei 7.960/89 (Prisão Temporária)'],
        topicosEdital: ['Inquérito policial e ANPP', 'Ação penal e competência', 'Prisões cautelares e liberdade provisória', 'Provas e nulidades', 'Procedimento do Júri e Recursos (RESE e Apelação)'],
      },
      {
        nome: 'Trabalho',
        peso: 'Média Incidência',
        percentualProva: 10,
        legislacaoBase: ['CLT', 'CF/88 art. 7º', 'Súmulas e OJs do TST'],
        topicosEdital: ['Relação de emprego e contrato de trabalho', 'Jornada de trabalho, horas extras e intervalos', 'Férias, 13º salário e FGTS', 'Rescisão do contrato e aviso prévio', 'Estabilidades provisórias'],
      },
      {
        nome: 'Proc. Trabalho',
        peso: 'Média Incidência',
        percentualProva: 8,
        legislacaoBase: ['CLT (arts. 763 a 910)', 'Lei 5.584/70'],
        topicosEdital: ['Competência da Justiça do Trabalho', 'Audiência trabalhista e revelia', 'Provas e ônus da prova', 'Recursos trabalhistas (RO, RR, Agravo de Petição)', 'Execução trabalhista'],
      },
      {
        nome: 'Consumidor',
        peso: 'Complementar',
        percentualProva: 7,
        legislacaoBase: ['CDC (Lei 8.078/90)'],
        topicosEdital: ['Relação de consumo e inversão do ônus da prova', 'Responsabilidade pelo fato e pelo vício', 'Práticas abusivas e cláusulas abusivas', 'Prescrição e decadência no CDC'],
      },
      {
        nome: 'ECA',
        peso: 'Complementar',
        percentualProva: 7,
        legislacaoBase: ['ECA (Lei 8.069/90)'],
        topicosEdital: ['Direito à convivência familiar, guarda, tutela e adoção', 'Autorização para viajar', 'Ato infracional e medidas socioeducativas', 'Conselho Tutelar'],
      },
    ],
    pecasExclusivas: [
      {
        id: 'oab-apelacao',
        titulo: 'Apelação Cível / Criminal (2ª Fase)',
        fase: '2ª Fase OAB',
        fundamentoLegal: 'Art. 1.009 do CPC / Art. 593 do CPP',
        estruturaTopicos: ['Folha de Rosto (Juízo de Origem)', 'Tempestividade e Preparo', 'Razões Recursais (Tribunal)', 'Preliminares e Mérito', 'Pedido de Reforma/Anulação'],
        dicaBanca: 'Sempre separe a folha de interposição (endereçada ao juiz de 1º grau) das razões recursais (endereçadas ao Tribunal).',
      },
      {
        id: 'oab-reclamacao',
        titulo: 'Reclamação Trabalhista',
        fase: '2ª Fase Trabalho',
        fundamentoLegal: 'Art. 840, § 1º, da CLT',
        estruturaTopicos: ['Endereçamento (Vara do Trabalho)', 'Qualificação completa', 'Preliminares / Tutela de Urgência', 'Mérito com pedidos liquidados', 'Requerimentos Finais e Valor da Causa'],
        dicaBanca: 'Indique expressamente o valor estimado de cada pedido na reclamação trabalhista (exigência do art. 840, § 1º, CLT).',
      },
      {
        id: 'oab-memoriais',
        titulo: 'Alegações Finais por Memoriais',
        fase: '2ª Fase Penal',
        fundamentoLegal: 'Art. 403, § 3º, ou Art. 404, parágrafo único, do CPP',
        estruturaTopicos: ['Endereçamento ao Juízo Criminal', 'Síntese Processual', 'Preliminares de Nulidade / Extinção da Punibilidade', 'Mérito (Absolvição — art. 386 CPP)', 'Pedidos Subsidiários (Desclassificação, Regime, Sursis)'],
        dicaBanca: 'Na peça penal defensiva, nunca esqueça os pedidos subsidiários de dosimetria caso a tese principal de absolvição não seja acolhida.',
      },
    ],
    roteiroSemanal: [
      { dia: 'Segunda', foco: 'Ética + Constitucional', meta: '30 questões + leitura de 15 artigos do Estatuto OAB' },
      { dia: 'Terça', foco: 'Civil + Proc. Civil', meta: '30 questões + revisão de prazos recursais' },
      { dia: 'Quarta', foco: 'Penal + Proc. Penal', meta: '30 questões + revisão de prisões e nulidades' },
      { dia: 'Quinta', foco: 'Trabalho + Proc. Trabalho', meta: '25 questões + súmulas do TST' },
      { dia: 'Sexta', foco: 'Consumidor + ECA + LEP', meta: '25 questões + lei seca comentada' },
      { dia: 'Sábado', foco: 'Simulado Cronometrado', meta: 'Simulado de 80 questões + revisão dos erros com Tutor IA' },
    ],
  },
  {
    id: 'magistratura-mp',
    nome: 'Magistratura & Ministério Público',
    sigla: 'JUIZ / PROMOTOR',
    subtitulo: 'ENAM, Tribunais de Justiça, TRFs, MPE e MPF',
    bancas: ['FGV (ENAM)', 'Cebraspe', 'Vunesp', 'Bancas Próprias'],
    requisitos: 'Bacharelado em Direito + 3 anos de atividade jurídica comprovada',
    etapasConcurso: ['1ª Etapa: Prova Objetiva (80 a 100 questões)', '2ª Etapa: Provas Discursivas + Sentenças (Cível/Criminal) ou Peças do MP', '3ª Etapa: Inscrição Definitiva, Sindicância e Exames', '4ª Etapa: Prova Oral e Avaliação de Títulos'],
    qtdQuestoesSimulado: 80,
    tempoSimuladoMinutos: 300,
    instrucaoTutorIA:
      'Atue como examinador de Magistratura (ENAM/FGV) e Ministério Público. Aprofunde a análise com jurisprudência vinculante do STF (Repercussão Geral, Súmulas Vinculantes) e do STJ (Recursos Repetitivos, Informativos), doutrina majoritária e distinções técnicas.',
    disciplinas: [
      {
        nome: 'Constitucional',
        peso: 'Alta Incidência',
        percentualProva: 16,
        legislacaoBase: ['CF/88', 'Leis de Controle Concentrado (9.868/99 e 9.882/99)', 'Súmulas Vinculantes STF'],
        topicosEdital: ['Hermenêutica constitucional e mutação constitucional', 'Controle concentrado e difuso de constitucionalidade', 'Direitos fundamentais, colisão e proporcionalidade', 'Organização do Estado, Federalismo e Intervenção', 'Funções essenciais à Justiça e garantias da Magistratura/MP'],
      },
      {
        nome: 'Penal',
        peso: 'Alta Incidência',
        percentualProva: 15,
        legislacaoBase: ['Código Penal', 'Leis Penais Especiais (Drogas, Org. Criminosa, Lavagem, Hediondos)'],
        topicosEdital: ['Teoria do delito (imputação objetiva, erro de tipo e proibição)', 'Aplicação da pena, regime inicial e substituição', 'Crimes contra a Administração Pública e contra a Ordem Tributária', 'Jurisprudência criminal do STF e STJ'],
      },
      {
        nome: 'Proc. Penal',
        peso: 'Alta Incidência',
        percentualProva: 15,
        legislacaoBase: ['CPP', 'Pacote Anticrime (Lei 13.964/19)', 'Lei 9.296/96 (Interceptação Telefônica)'],
        topicosEdital: ['Juiz das garantias, arquivamento e ANPP', 'Provas ilícitas, cadeia de custódia e reconhecimento pessoal (art. 226 CPP)', 'Prisões cautelares e medidas alternativas', 'Tribunal do Júri e Recursos nos Tribunais Superiores'],
      },
      {
        nome: 'Civil',
        peso: 'Alta Incidência',
        percentualProva: 15,
        legislacaoBase: ['Código Civil', 'LINDB', 'Enunciados das Jornadas de Direito Civil'],
        topicosEdital: ['Teoria das nulidades e defeitos do negócio jurídico', 'Responsabilidade civil objetiva e subjetiva', 'Contratos, boa-fé objetiva e revisão contratual', 'Direitos reais, usucapião e registro imobiliário', 'Família e Sucessões (união estável, filiação socioafetiva)'],
      },
      {
        nome: 'Proc. Civil',
        peso: 'Alta Incidência',
        percentualProva: 15,
        legislacaoBase: ['CPC/2015', 'Lei da Ação Civil Pública (7.347/85)', 'Lei da Improbidade (8.429/92)'],
        topicosEdital: ['Sistema de precedentes obrigatórios (art. 927 CPC) e IRDR', 'Processo coletivo e tutela de direitos difusos e coletivos', 'Ação de improbidade administrativa (alterações da Lei 14.230/21)', 'Execução, cumprimento de sentença e Fazenda Pública em juízo'],
      },
      {
        nome: 'ECA',
        peso: 'Média Incidência',
        percentualProva: 12,
        legislacaoBase: ['ECA (Lei 8.069/90)', 'SINASE (Lei 12.594/12)'],
        topicosEdital: ['Destituição do poder familiar e colocação em família substituta', 'Apuração de ato infracional e atuação do MP/Juiz', 'Depoimento especial (Lei 13.431/17)'],
      },
      {
        nome: 'LEP',
        peso: 'Média Incidência',
        percentualProva: 12,
        legislacaoBase: ['Lei de Execução Penal (7.210/84)', 'Súmulas do STJ sobre Execução Penal'],
        topicosEdital: ['Progressão de regime (art. 112 LEP) e remição de pena', 'Faltas graves e incidentes da execução', 'Competência do Juízo da Execução e fiscalização pelo MP'],
      },
    ],
    pecasExclusivas: [
      {
        id: 'mag-sentenca-criminal',
        titulo: 'Sentença Criminal Condenatória / Absolutória',
        fase: '2ª Fase Magistratura',
        fundamentoLegal: 'Art. 381 do CPP e Art. 68 do CP (Critério Trifásico)',
        estruturaTopicos: ['Relatório (síntese da denúncia, defesa e instrução)', 'Fundamentação (materialidade, autoria, tipicidade, ilicitude, culpabilidade)', 'Dosimetria Trifásica (Pena-base, Agravantes/Atenuantes, Causas de Aumento/Diminuição)', 'Regime inicial, detração, substituição (art. 44 CP) e custas', 'Dispositivo e P.R.I.C.'],
        dicaBanca: 'Nunca omita nenhuma das 3 fases da dosimetria nem a análise de detração (art. 387, § 2º, CPP) e reparação mínima dos danos.',
      },
      {
        id: 'mag-sentenca-civel',
        titulo: 'Sentença Cível com Preliminares e Mérito',
        fase: '2ª Fase Magistratura',
        fundamentoLegal: 'Art. 489 do CPC',
        estruturaTopicos: ['Relatório completo', 'Fundamentação: análise das preliminares e prejudiciais (prescrição/decadência)', 'Mérito: enfrentamento de todos os argumentos capazes de infirmar a conclusão (art. 489, § 1º)', 'Dispositivo (art. 487 CPC), sucumbência, honorários e juros/correção'],
        dicaBanca: 'Enfrente expressamente todas as preliminares antes de adentrar o mérito e fixe os marcos iniciais de juros e correção monetária.',
      },
      {
        id: 'mp-acp',
        titulo: 'Ação Civil Pública / Denúncia Ministerial',
        fase: '2ª Fase Ministério Público',
        fundamentoLegal: 'Art. 129, III, CF/88 e Lei 7.347/85 / Art. 41 CPP',
        estruturaTopicos: ['Legitimidade ativa do Ministério Público', 'Exposição fática e inquérito civil/policial', 'Fundamentação jurídica e tutela de urgência', 'Pedidos cominatórios, indenizatórios (Fundo de Direitos Difusos) e condenação'],
        dicaBanca: 'No MP, demonstre o interesse social/difuso indisponível para firmar a legitimidade ativa.',
      },
    ],
    roteiroSemanal: [
      { dia: 'Segunda', foco: 'Constitucional + Precedentes STF', meta: '30 questões + leitura de 5 Informativos recentes do STF' },
      { dia: 'Terça', foco: 'Penal + Proc. Penal', meta: '35 questões + súmulas criminais do STJ' },
      { dia: 'Quarta', foco: 'Civil + Proc. Civil', meta: '35 questões + sistema de precedentes CPC' },
      { dia: 'Quinta', foco: 'ECA + LEP + Difusos/Coletivos', meta: '30 questões + lei seca grifada' },
      { dia: 'Sexta', foco: 'Prática de Sentença / Peça MP', meta: 'Treino de dosimetria trifásica ou dispositivo cível' },
      { dia: 'Sábado', foco: 'Simulado Estilo ENAM/Cebraspe', meta: '80 questões + revisão profunda com Tutor IA' },
    ],
  },
  {
    id: 'defensoria',
    nome: 'Defensoria Pública',
    sigla: 'DPE / DPU',
    subtitulo: 'Defensor Público Estadual e Defensor Público Federal',
    bancas: ['Cebraspe', 'FCC', 'FGV'],
    requisitos: 'Bacharelado em Direito + 3 anos de atividade jurídica (ou conforme lei orgânica estadual)',
    etapasConcurso: ['1ª Etapa: Prova Objetiva (100 questões)', '2ª Etapa: Provas Discursivas e Peças Defensivas (Cível, Criminal e Coletiva)', '3ª Etapa: Prova Oral e Títulos'],
    qtdQuestoesSimulado: 100,
    tempoSimuladoMinutos: 300,
    instrucaoTutorIA:
      'Atue como Defensor Público e examinador de concursos da Defensoria Pública (DPE/DPU). Priorize sempre as teses defensivas garantistas, controle de convencionalidade (Pacto de San José da Costa Rica), jurisprudência do STF/STJ favorável aos vulneráveis, princípios institucionais da LC 80/94 e direitos humanos.',
    disciplinas: [
      {
        nome: 'Constitucional',
        peso: 'Alta Incidência',
        percentualProva: 16,
        legislacaoBase: ['CF/88', 'Convenção Americana sobre Direitos Humanos', 'LC 80/94 (Lei Orgânica da Defensoria)'],
        topicosEdital: ['Direitos humanos e controle de convencionalidade', 'Mínimo existencial e reserva do possível', 'Princípios institucionais: unidade, indivisibilidade e independência funcional', 'Ações constitucionais e tutela de vulneráveis'],
      },
      {
        nome: 'Penal',
        peso: 'Alta Incidência',
        percentualProva: 16,
        legislacaoBase: ['Código Penal', 'Lei de Drogas (11.343/06)', 'Súmulas de Direito Penal Defensivo'],
        topicosEdital: ['Princípio da insignificância, bagatela imprópria e adequação social', 'Tráfico privilegiado (art. 33, § 4º) e afastamento da hediondez', 'Atipicidade material e causas supralegais de exculpação', 'Prescrição retroativa e intercorrente'],
      },
      {
        nome: 'Proc. Penal',
        peso: 'Alta Incidência',
        percentualProva: 16,
        legislacaoBase: ['CPP', 'Regras de Bangkok', 'Resoluções do CNJ sobre Audiência de Custódia'],
        topicosEdital: ['Nulidade por busca pessoal/domiciliar sem fundada suspeita (art. 244 CPP)', 'Reconhecimento fotográfico irregular (art. 226 CPP)', 'Audiência de custódia, relaxamento de flagrante e revogação de preventiva', 'Revisão criminal e Habeas Corpus'],
      },
      {
        nome: 'LEP',
        peso: 'Alta Incidência',
        percentualProva: 14,
        legislacaoBase: ['LEP (Lei 7.210/84)', 'ADPF 347 (Estado de Coisas Inconstitucional)'],
        topicosEdital: ['Progressão de regime, livramento condicional e indulto', 'Remição por estudo, trabalho e leitura (Res. 391 CNJ)', 'Prisão domiciliar humanitária e para mães/gestantes (art. 318 CPP)', 'Agravo em Execução (art. 197 LEP)'],
      },
      {
        nome: 'ECA',
        peso: 'Alta Incidência',
        percentualProva: 14,
        legislacaoBase: ['ECA (Lei 8.069/90)', 'SINASE (Lei 12.594/12)'],
        topicosEdital: ['Excepcionalidade da internação (art. 122 ECA)', 'Prescrição da medida socioeducativa (Súmula 338 STJ)', 'Direito à convivência familiar e proibição de destituição por carência de recursos', 'Defesa técnica obrigatória do adolescente'],
      },
      {
        nome: 'Consumidor',
        peso: 'Média Incidência',
        percentualProva: 12,
        legislacaoBase: ['CDC (Lei 8.078/90)', 'Lei do Superendividamento (14.181/21)'],
        topicosEdital: ['Tratamento do consumidor superendividado e mínimo existencial', 'Legitimidade da Defensoria Pública para Ação Civil Pública consumerista', 'Cláusulas abusivas e revisão de contratos bancários'],
      },
      {
        nome: 'Civil',
        peso: 'Média Incidência',
        percentualProva: 12,
        legislacaoBase: ['Código Civil', 'Estatuto da Pessoa com Deficiência (13.146/15)'],
        topicosEdital: ['Curatela, tomada de decisão apoiada e capacidade civil', 'Usucapião especial urbana/familiar e função social da posse', 'Direito de família: alimentos, guarda e investigação de paternidade'],
      },
    ],
    pecasExclusivas: [
      {
        id: 'def-hc',
        titulo: 'Habeas Corpus com Pedido Liminar',
        fase: '2ª Fase Defensoria',
        fundamentoLegal: 'Art. 5º, LXVIII, CF/88 e Art. 647/648 do CPP',
        estruturaTopicos: ['Autoridade Coatora e Paciente', 'Constrangimento Ilegal (prova ilícita, excesso de prazo ou falta de fundamentação)', 'Fumus Boni Iuris e Periculum in Mora para Liminar', 'Pedido de concessão da ordem e expedição de Alvará de Soltura'],
        dicaBanca: 'Identifique com precisão a autoridade coatora (Juiz de 1º grau $\rightarrow$ TJ/TRF; Desembargador/Turma $\rightarrow$ STJ).',
      },
      {
        id: 'def-agravo-execucao',
        titulo: 'Agravo em Execução Penal',
        fase: '2ª Fase Defensoria',
        fundamentoLegal: 'Art. 197 da LEP (Prazo de 5 dias — Súmula 700 STF)',
        estruturaTopicos: ['Petição de Interposição com pedido de juízo de retratação', 'Razões dirigidas ao Tribunal', 'Tese defensiva (progressão, remição, saída temporária ou prisão domiciliar)', 'Requerimento de reforma da decisão do Juízo da Execução'],
        dicaBanca: 'Sempre requeira expressamente o juízo de retratação ao Juiz da Execução Penal na folha de interposição.',
      },
      {
        id: 'def-contestacao-negativa',
        titulo: 'Contestação por Negativa Geral (Curadoria Especial)',
        fase: '2ª Fase Defensoria Cível',
        fundamentoLegal: 'Art. 341, parágrafo único, e Art. 72, II, do CPC',
        estruturaTopicos: ['Prerrogativas da Defensoria (intimação pessoal e prazo em dobro — art. 186 CPC)', 'Preliminares (nulidade de citação por edital/hora certa)', 'Mérito: impugnação por negativa geral', 'Requerimento de improcedência e isenção de custas'],
        dicaBanca: 'Destaque o prazo em dobro e a dispensa do ônus da impugnação especificada quando atuar como Curador Especial.',
      },
    ],
    roteiroSemanal: [
      { dia: 'Segunda', foco: 'Constitucional + Direitos Humanos', meta: '35 questões + Pacto de San José e LC 80/94' },
      { dia: 'Terça', foco: 'Penal + Proc. Penal Garantista', meta: '35 questões + jurisprudência defensiva STJ' },
      { dia: 'Quarta', foco: 'LEP + Execução Penal', meta: '30 questões + súmulas de execução penal' },
      { dia: 'Quinta', foco: 'ECA + Consumidor (Superendividamento)', meta: '30 questões + SINASE e Lei 14.181/21' },
      { dia: 'Sexta', foco: 'Civil + Tutela Coletiva', meta: '30 questões + Estatuto da Pessoa com Deficiência' },
      { dia: 'Sábado', foco: 'Simulado DPE/DPU (100 questões)', meta: 'Simulado completo + treino de Habeas Corpus ou Agravo em Execução' },
    ],
  },
  {
    id: 'advocacia-publica',
    nome: 'Advocacia Pública',
    sigla: 'AGU / PGE / PGM',
    subtitulo: 'Advogado da União, Procurador Federal, Procurador do Estado e do Município',
    bancas: ['Cebraspe', 'FGV', 'FCC'],
    requisitos: 'Bacharelado em Direito + inscrição na OAB (2 anos de prática na AGU; variável nas PGEs/PGMs)',
    etapasConcurso: ['1ª Etapa: Prova Objetiva (100 questões)', '2ª Etapa: Provas Discursivas e Parecer Jurídico / Peça Judicial', '3ª Etapa: Prova Oral e Títulos'],
    qtdQuestoesSimulado: 100,
    tempoSimuladoMinutos: 300,
    instrucaoTutorIA:
      'Atue como Procurador do Estado/União e examinador da Advocacia Pública (AGU/PGE/PGM). Foque na defesa do erário, prerrogativas processuais da Fazenda Pública (prazos em dobro, remessa necessária, precatórios), regime jurídico administrativo, licitações e jurisprudência fazendária do STF/STJ.',
    disciplinas: [
      {
        nome: 'Constitucional',
        peso: 'Alta Incidência',
        percentualProva: 22,
        legislacaoBase: ['CF/88 (arts. 18 a 43, 100, 131 a 132, 145 a 169)', 'Lei 9.868/99'],
        topicosEdital: ['Repartição de competências legislativas e administrativas', 'PreCATÓRIOS e RPV (art. 100 CF)', 'Advocacia Pública na Constituição e autonomia financeira', 'Controle de constitucionalidade estadual e federal'],
      },
      {
        nome: 'Proc. Civil',
        peso: 'Alta Incidência',
        percentualProva: 22,
        legislacaoBase: ['CPC/2015', 'Lei 12.016/09 (MS)', 'Lei 8.437/92 (Tutelas contra o Poder Público)', 'Lei 6.830/80 (Execução Fiscal)'],
        topicosEdital: ['Prerrogativas da Fazenda Pública em juízo (art. 183 CPC)', 'Remessa necessária (art. 496 CPC) e exceções', 'Suspensão de liminar e de segurança', 'Cumprimento de sentença contra a Fazenda Pública e Embargos à Execução Fiscal'],
      },
      {
        nome: 'Civil',
        peso: 'Alta Incidência',
        percentualProva: 16,
        legislacaoBase: ['Código Civil', 'Decreto 20.910/32 (Prescrição Quinquenal)'],
        topicosEdital: ['Bens públicos: classificação, afetação, desafetação e imprescritibilidade', 'Prescrição contra a Fazenda Pública (Decreto 20.910/32)', 'Responsabilidade civil extracontratual e contratos'],
      },
      {
        nome: 'Trabalho',
        peso: 'Média Incidência',
        percentualProva: 14,
        legislacaoBase: ['CLT', 'Súmula 331 TST', 'ADC 16 e RE 760.931 STF'],
        topicosEdital: ['Responsabilidade subsidiária da Administração Pública na terceirização', 'Empregados públicos, concurso público e nulidade de contratação (Súmula 363 TST)'],
      },
      {
        nome: 'Proc. Trabalho',
        peso: 'Média Incidência',
        percentualProva: 14,
        legislacaoBase: ['CLT', 'DL 779/69 (Prerrogativas da Fazenda na Justiça do Trabalho)'],
        topicosEdital: ['Prazos em dobro para recurso e contrarrazões na JT', 'Dispensa de depósito recursal e custas ao final', 'Execução contra a Fazenda Pública trabalhista'],
      },
      {
        nome: 'Consumidor',
        peso: 'Complementar',
        percentualProva: 12,
        legislacaoBase: ['CDC (Lei 8.078/90)'],
        topicosEdital: ['Aplicabilidade do CDC aos serviços públicos remunerados por tarifa', 'Poder de polícia consumerista (PROCON) e aplicação de multas administrativas'],
      },
    ],
    pecasExclusivas: [
      {
        id: 'advpub-contestacao',
        titulo: 'Contestação da Fazenda Pública',
        fase: '2ª Fase AGU / PGE / PGM',
        fundamentoLegal: 'Art. 335 e Art. 183 do CPC',
        estruturaTopicos: ['Tempestividade (prazo em dobro)', 'Preliminares (ilegitimidade, prescrição quinquenal do Dec. 20.910/32, impossibilidade de tutela antecipada)', 'Mérito: legalidade administrativa e presunção de legitimidade dos atos', 'Pedidos subsidiários (limitação de honorários — art. 85, § 3º CPC, e juros/correção)'],
        dicaBanca: 'Nunca deixe de arguir a prescrição quinquenal do Decreto 20.910/32 e o escalonamento de honorários do art. 85, § 3º, do CPC.',
      },
      {
        id: 'advpub-parecer',
        titulo: 'Parecer Jurídico Administrativo',
        fase: '2ª Fase AGU / PGE / PGM',
        fundamentoLegal: 'Art. 131/132 da CF/88 e Lei 14.133/21 (Licitações)',
        estruturaTopicos: ['Ementa técnica', 'Relatório da consulta administrativa', 'Fundamentação jurídica (legalidade, eficiência, jurisprudência TCU/STF)', 'Conclusão objetiva com condicionantes para o gestor público'],
        dicaBanca: 'Estruture o parecer com Ementa objetiva no topo e conclua respondendo diretamente a cada quesito do gestor.',
      },
    ],
    roteiroSemanal: [
      { dia: 'Segunda', foco: 'Constitucional Fazendário + Precatórios', meta: '35 questões + leitura dos arts. 100 e 131-132 CF' },
      { dia: 'Terça', foco: 'Proc. Civil + Fazenda em Juízo', meta: '35 questões + Lei de Execução Fiscal e MS' },
      { dia: 'Quarta', foco: 'Civil (Bens Públicos) + Prescrição Quinquenal', meta: '30 questões + Decreto 20.910/32' },
      { dia: 'Quinta', foco: 'Trabalho + Proc. Trabalho (DL 779/69)', meta: '30 questões + terceirização na Adm. Pública' },
      { dia: 'Sexta', foco: 'Prática de Parecer e Contestação Fazendária', meta: 'Treino de peças da Advocacia Pública' },
      { dia: 'Sábado', foco: 'Simulado AGU / PGE (100 questões)', meta: 'Simulado completo + revisão com Tutor IA' },
    ],
  },
  {
    id: 'carreiras-policiais',
    nome: 'Carreiras Policiais (Delegado / PF / PRF)',
    sigla: 'DELEGADO / PF / PRF',
    subtitulo: 'Delegado de Polícia Civil/Federal, Agente e Escrivão PF e PRF',
    bancas: ['Cebraspe', 'FGV', 'Vunesp', 'Fundatec'],
    requisitos: 'Bacharelado em Direito (para Delegado, com 3 anos de prática jurídica/policial) ou Nível Superior (PF/PRF)',
    etapasConcurso: ['1ª Etapa: Prova Objetiva e Discursiva/Peça Policial', '2ª Etapa: Teste de Aptidão Física (TAF), Exame Médico e Psicotécnico', '3ª Etapa: Investigação Social e Prova Oral (Delegado)', '4ª Etapa: Curso de Formação Policial'],
    qtdQuestoesSimulado: 100,
    tempoSimuladoMinutos: 270,
    instrucaoTutorIA:
      'Atue como Delegado de Polícia e examinador de concursos policiais (Cebraspe/FGV). Foque na atuação da Autoridade Policial no Inquérito Policial, requisitos para representação por medidas cautelares, flagrante delito, cadeia de custódia, tipificação penal e legislação penal especial.',
    disciplinas: [
      {
        nome: 'Penal',
        peso: 'Alta Incidência',
        percentualProva: 24,
        legislacaoBase: ['Código Penal', 'Lei de Drogas (11.343/06)', 'Estatuto do Desarmamento (10.826/03)', 'Lei de Organizações Criminosas (12.850/13)'],
        topicosEdital: ['Teoria do crime, tentativa, desistência voluntária e arrependimento eficaz', 'Concurso de agentes e autoria mediata', 'Crimes contra a vida, patrimônio, dignidade sexual e Administração Pública', 'Lavagem de dinheiro (Lei 9.613/98) e Abuso de Autoridade (Lei 13.869/19)'],
      },
      {
        nome: 'Proc. Penal',
        peso: 'Alta Incidência',
        percentualProva: 24,
        legislacaoBase: ['CPP', 'Lei 12.830/13 (Investigação Criminal pelo Delegado)', 'Lei 7.960/89 (Prisão Temporária)', 'Lei 9.296/96'],
        topicosEdital: ['Inquérito policial: instauração, indiciamento fundamentado e prazos', 'Prisão em flagrante (espécies e lavratura do APFD), preventiva e temporária', 'Busca e apreensão domiciliar e pessoal', 'Cadeia de custódia (arts. 158-A a 158-F CPP) e colaboração premiada'],
      },
      {
        nome: 'Constitucional',
        peso: 'Alta Incidência',
        percentualProva: 18,
        legislacaoBase: ['CF/88 (arts. 5º e 144)'],
        topicosEdital: ['Inviolabilidade domiciliar, sigilo de comunicações e dados', 'Segurança Pública na Constituição (art. 144 CF)', 'Direitos e garantias do preso e habeas corpus'],
      },
      {
        nome: 'LEP',
        peso: 'Média Incidência',
        percentualProva: 14,
        legislacaoBase: ['LEP (Lei 7.210/84)', 'Lei dos Crimes Hediondos (8.072/90)'],
        topicosEdital: ['Regime Disciplinar Diferenciado (RDD)', 'Identificação do perfil genético (art. 9º-A LEP)', 'Progressão de regime e saída temporária'],
      },
      {
        nome: 'ECA',
        peso: 'Complementar',
        percentualProva: 10,
        legislacaoBase: ['ECA (Lei 8.069/90 — arts. 171 a 190 e 225 a 244-B)'],
        topicosEdital: ['Auto de Apreensão em Flagrante de Ato Infracional (AAFAI)', 'Infiltração de agentes na internet para crimes contra crianças (art. 190-A ECA)'],
      },
      {
        nome: 'Consumidor',
        peso: 'Complementar',
        percentualProva: 10,
        legislacaoBase: ['CDC (arts. 61 a 80 — Infrações Penais)', 'Lei 8.137/90 (Crimes contra as Relações de Consumo)'],
        topicosEdital: ['Crimes contra as relações de consumo e competência investigativa'],
      },
    ],
    pecasExclusivas: [
      {
        id: 'pol-preventiva',
        titulo: 'Representação por Prisão Preventiva / Temporária',
        fase: '2ª Fase Delegado',
        fundamentoLegal: 'Art. 311 e Art. 312 do CPP / Lei 7.960/89 e Lei 12.830/13',
        estruturaTopicos: ['Endereçamento ao Juízo Criminal Competente', 'Relatório dos fatos apurados no Inquérito Policial', 'Fumus Commissi Delicti (prova da materialidade e indícios suficientes de autoria)', 'Periculum Libertatis (garantia da ordem pública, instrução criminal ou aplicação da lei penal)', 'Requerimento de decretação e expedição de mandado de prisão'],
        dicaBanca: 'Demonstre a insuficiência das medidas cautelares diversas da prisão (art. 319 CPP) — item obrigatório no espelho de Delegado.',
      },
      {
        id: 'pol-busca',
        titulo: 'Representação por Busca e Apreensão Domiciliar e Quebra de Sigilo',
        fase: '2ª Fase Delegado',
        fundamentoLegal: 'Art. 5º, XI e XII, CF/88 e Art. 240 do CPP',
        estruturaTopicos: ['Identificação precisa do endereço/alvo da diligência', 'Fundadas razões da necessidade da medida (art. 240, § 1º, CPP)', 'Requerimento de autorização para extração de dados de dispositivos apreendidos', 'Pedido de sigilo dos autos'],
        dicaBanca: 'Peça expressamente autorização judicial para acesso aos dados armazenados nos aparelhos celulares que forem apreendidos.',
      },
      {
        id: 'pol-indiciamento',
        titulo: 'Despacho de Indiciamento Fundamentado / Relatório Final de IP',
        fase: '2ª Fase Delegado',
        fundamentoLegal: 'Art. 2º, § 6º, da Lei 12.830/13 e Art. 10, § 1º, do CPP',
        estruturaTopicos: ['Análise técnico-jurídica do fato (tipicidade, ilicitude e culpabilidade)', 'Individualização da conduta de cada investigado', 'Tipificação penal exata e determinação de diligências cartorárias (folha de antecedentes, qualificação)'],
        dicaBanca: 'Pela Lei 12.830/13, o indiciamento é ato privativo do Delegado de Polícia e exige fundamentação técnico-jurídica.',
      },
    ],
    roteiroSemanal: [
      { dia: 'Segunda', foco: 'Penal (Parte Geral + Crimes)', meta: '40 questões + revisão de tipificação' },
      { dia: 'Terça', foco: 'Proc. Penal (Inquérito + Prisões)', meta: '40 questões + Lei 12.830/13 e Cadeia de Custódia' },
      { dia: 'Quarta', foco: 'Legislação Penal Especial + LEP', meta: '35 questões + Drogas, Desarmamento e Org. Criminosa' },
      { dia: 'Quinta', foco: 'Constitucional (Art. 5º e Art. 144)', meta: '30 questões + jurisprudência sobre busca domiciliar' },
      { dia: 'Sexta', foco: 'Prática de Peças Policiais (Delegado)', meta: 'Treino de Representação por Preventiva ou Busca e Apreensão' },
      { dia: 'Sábado', foco: 'Simulado Policial (100 questões)', meta: 'Simulado estilo Cebraspe/FGV + revisão com Tutor IA' },
    ],
  },
  {
    id: 'tribunais-cartorios',
    nome: 'Tribunais & Cartórios',
    sigla: 'TJ / TRF / TRT / CARTÓRIOS',
    subtitulo: 'Analista Judiciário, Técnico Judiciário, Oficial de Justiça e Outorga de Cartórios',
    bancas: ['FCC', 'FGV', 'Vunesp', 'Cebraspe', 'IESES'],
    requisitos: 'Nível Superior em Direito (Analista Judiciário / Cartórios) ou Nível Superior/Médio (Técnico)',
    etapasConcurso: ['1ª Etapa: Prova Objetiva (60 a 100 questões de alta precisão)', '2ª Etapa: Redação / Estudo de Caso ou Peça Notarial/Registral (Cartórios)', '3ª Etapa: Prova Oral e Títulos (Cartórios)'],
    qtdQuestoesSimulado: 80,
    tempoSimuladoMinutos: 240,
    instrucaoTutorIA:
      'Atue como examinador de Tribunais (FCC/FGV/Vunesp) e Concursos de Cartórios. Foque na literalidade exata dos artigos de lei, prazos processuais, competências dos órgãos do Judiciário, atos notariais/registrais e súmulas dos tribunais superiores.',
    disciplinas: [
      {
        nome: 'Constitucional',
        peso: 'Alta Incidência',
        percentualProva: 18,
        legislacaoBase: ['CF/88 (arts. 5º, 37 a 41, 92 a 126)'],
        topicosEdital: ['Poder Judiciário: organização, competências STF, STJ, TRFs, TRTs e TJs', 'Administração Pública e servidores públicos', 'Direitos e garantias fundamentais'],
      },
      {
        nome: 'Proc. Civil',
        peso: 'Alta Incidência',
        percentualProva: 20,
        legislacaoBase: ['CPC/2015', 'Lei 11.419/06 (Processo Eletrônico)'],
        topicosEdital: ['Atos processuais, prazos, citação, intimação e nulidades', 'Competência interna e cooperação nacional', 'Recursos, cumprimento de sentença e penhora'],
      },
      {
        nome: 'Civil',
        peso: 'Alta Incidência',
        percentualProva: 20,
        legislacaoBase: ['Código Civil', 'Lei de Registros Públicos (6.015/73)', 'Lei dos Cartórios (8.935/94)'],
        topicosEdital: ['Registro civil das pessoas naturais e registro de imóveis', 'Direitos reais, hipoteca, alienação fiduciária e usucapião extrajudicial', 'Casamento, regime de bens, inventário e partilha extrajudicial'],
      },
      {
        nome: 'Penal',
        peso: 'Média Incidência',
        percentualProva: 14,
        legislacaoBase: ['Código Penal (arts. 293 a 359-H)'],
        topicosEdital: ['Crimes contra a fé pública (falsidade documental e ideológica)', 'Crimes praticados por funcionário público contra a Administração', 'Crimes contra a Administração da Justiça'],
      },
      {
        nome: 'Proc. Penal',
        peso: 'Média Incidência',
        percentualProva: 14,
        legislacaoBase: ['CPP'],
        topicosEdital: ['Citações, intimações, prazos e atos ordinatórios', 'Competência criminal e recursos em espécie'],
      },
      {
        nome: 'Trabalho',
        peso: 'Complementar',
        percentualProva: 7,
        legislacaoBase: ['CLT'],
        topicosEdital: ['Direito individual do trabalho (para concursos de TRT)'],
      },
      {
        nome: 'Proc. Trabalho',
        peso: 'Complementar',
        percentualProva: 7,
        legislacaoBase: ['CLT (Processo Judiciário do Trabalho)'],
        topicosEdital: ['Rito sumaríssimo, audiências, prazos e recursos no TRT'],
      },
    ],
    pecasExclusivas: [
      {
        id: 'cart-escritura',
        titulo: 'Escritura Pública de Inventário e Partilha / Compra e Venda',
        fase: '2ª Fase Cartórios',
        fundamentoLegal: 'Art. 610, § 1º, CPC e Resolução 35 CNJ / Art. 108 CC',
        estruturaTopicos: ['Qualificação das partes e advogado assistente', 'Verificação de certidões fiscais, indisponibilidade (CNIB) e recolhimento de ITCMD/ITBI', 'Descrição do monte-mor / imóvel (matrícula)', 'Partilha amigável / transmissão e encerramento notarial'],
        dicaBanca: 'Em Cartórios, cite expressamente a consulta à Central Nacional de Indisponibilidade de Bens (CNIB) e o recolhimento do imposto.',
      },
      {
        id: 'trib-estudo-caso',
        titulo: 'Estudo de Caso Processual (Analista Judiciário)',
        fase: 'Discursiva Tribunais (FCC/FGV)',
        fundamentoLegal: 'CPC / CPP e Regimento Interno',
        estruturaTopicos: ['Identificação do instituto processual e prazo aplicável', 'Fundamentação legal objetiva (artigo e parágrafo)', 'Conclusão direta aos itens formulados pela banca'],
        dicaBanca: 'Em provas discursivas da FCC e FGV para Analista, vá direto ao ponto respondendo item por item na ordem perguntada.',
      },
    ],
    roteiroSemanal: [
      { dia: 'Segunda', foco: 'Constitucional (Poder Judiciário + Art. 37)', meta: '35 questões + leitura seca dos arts. 92 a 126 CF' },
      { dia: 'Terça', foco: 'Proc. Civil (Prazos, Atos e Recursos)', meta: '40 questões + tabela de prazos do CPC' },
      { dia: 'Quarta', foco: 'Civil + Registros Públicos', meta: '35 questões + Lei 6.015/73 e Direito das Coisas' },
      { dia: 'Quinta', foco: 'Penal (Fé Pública e Adm. Pública) + Proc. Penal', meta: '30 questões + crimes contra a fé pública' },
      { dia: 'Sexta', foco: 'Trabalho/Proc. Trabalho ou Prática Notarial', meta: '30 questões ou treino de Escritura/Estudo de Caso' },
      { dia: 'Sábado', foco: 'Simulado Tribunais/Cartórios (80 questões)', meta: 'Simulado cronometrado + revisão dos erros com Tutor IA' },
    ],
  },
];

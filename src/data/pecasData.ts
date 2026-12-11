export interface PecaProcessual {
  id: string;
  numero: number;
  titulo: string;
  fundamentoLegal: string;
  area:
    | 'Direito Penal'
    | 'Processo Civil'
    | 'Direito do Trabalho'
    | 'Constitucional'
    | 'Direito Civil'
    | 'Direito Empresarial'
    | 'Tributário';
  assunto:
    | 'Defesas & Respostas'
    | 'Petições Iniciais'
    | 'Recursos'
    | 'Remédios Constitucionais'
    | 'Ações Autônomas de Impugnação'
    | 'Execução Penal'
    | 'Ações Constitucionais'
    | 'Execução & Cumprimento';
  gratuita: boolean;
  prazo: string;
  competencia: string;
  cabimento: string;
  tesesPrincipais: string[];
  estrutura4Etapas: {
    etapa1Enderecamento: string;
    etapa2Preambulo: string;
    etapa3FatosEDireito: string;
    etapa4Pedidos: string;
  };
  casoHipotetico: string;
  modeloCompleto: string;
}

interface PecaSeed {
  titulo: string;
  fundamentoLegal: string;
  area: PecaProcessual['area'];
  assunto: PecaProcessual['assunto'];
  gratuita?: boolean;
  prazo: string;
  competencia: string;
  cabimento: string;
  tesesPrincipais: string[];
  enderecamento: string;
  casoHipotetico: string;
  modeloCustomizado?: string;
}

const SEEDS: PecaSeed[] = [
  // ==================== DIREITO PENAL (10) ====================
  {
    titulo: 'Habeas Corpus com Pedido Liminar',
    fundamentoLegal: 'Art. 5º, LXVIII, da CF/88 c/c Arts. 647 e 648 do CPP',
    area: 'Direito Penal',
    assunto: 'Remédios Constitucionais',
    prazo: 'Sem prazo decadencial (enquanto perdurar o constrangimento ilegal)',
    competencia: 'Tribunal de Justiça (TJ) ou Tribunal Regional Federal (TRF)',
    cabimento: 'Violência ou coação ilegal na liberdade de locomoção (art. 648 CPP).',
    tesesPrincipais: [
      'Ausência dos requisitos da prisão preventiva (art. 312 CPP) e suficiência de cautelares diversas (art. 319 CPP)',
      'Excesso de prazo na formação da culpa',
      'Trancamento da ação penal por manifesta atipicidade ou extinção da punibilidade',
    ],
    enderecamento: 'EXCELENTÍSSIMO SENHOR DOUTOR DESEMBARGADOR PRESIDENTE DO TRIBUNAL DE JUSTIÇA DO ESTADO DE ___',
    casoHipotetico: 'Carlos teve sua prisão preventiva decretada sob fundamento genérico de gravidade abstrata do delito de furto simples, sem qualquer dado concreto de risco à ordem pública ou instrução criminal.',
  },
  {
    titulo: 'Agravo em Execução Penal (Art. 197 da LEP)',
    fundamentoLegal: 'Art. 197 da Lei nº 7.210/1984 (LEP) c/c Art. 581 do CPP',
    area: 'Direito Penal',
    assunto: 'Execução Penal',
    prazo: '5 dias corridos (Súmula 700 do STF)',
    competencia: 'Interposição ao Juiz da Vara de Execuções Penais (VEP) e razões ao Tribunal',
    cabimento: 'Decisões proferidas pelo Juízo da Execução Penal (indeferimento de progressão de regime, livramento condicional, remição ou saída temporária).',
    tesesPrincipais: [
      'Preenchimento dos requisitos objetivo (lapso temporal — art. 112 LEP) e subjetivo (bom comportamento carcerário)',
      'Remição pelo trabalho ou estudo (art. 126 LEP — 1 dia de pena a cada 3 dias trabalhados ou 12h estudadas)',
      'Ilegalidade da exigência de exame criminológico sem fundamentação idônea (Súmula 439 STJ)',
    ],
    enderecamento: 'EXCELENTÍSSIMO SENHOR DOUTOR JUIZ DE DIREITO DA ___ VARA DE EXECUÇÕES PENAIS DA COMARCA DE ___',
    casoHipotetico: 'O Juízo da Execução Penal indeferiu a progressão ao regime semiaberto de apenado que já havia cumprido o lapso temporal do art. 112 da LEP e possuía atestado de bom comportamento carcerário, exigindo exame criminológico sem motivação concreta.',
  },
  {
    titulo: 'Revisão Criminal no Processo Penal',
    fundamentoLegal: 'Arts. 621 a 631 do Código de Processo Penal',
    area: 'Direito Penal',
    assunto: 'Ações Autônomas de Impugnação',
    prazo: 'A qualquer tempo, antes da extinção da pena ou após (art. 622 CPP)',
    competencia: 'Competência originária do Tribunal (TJ, TRF, STJ ou STF)',
    cabimento: 'Desconstituir sentença penal condenatória transitada em julgado nas hipóteses do art. 621 do CPP.',
    tesesPrincipais: [
      'Sentença condenatória contrária ao texto expresso da lei penal ou à evidência dos autos (art. 621, I, CPP)',
      'Descoberta de novas provas de inocência do condenado ou de circunstância que autorize diminuição especial da pena (art. 621, III, CPP)',
      'Pedido cumulativo de indenização pelos prejuízos sofridos (art. 630 CPP)',
    ],
    enderecamento: 'EXCELENTÍSSIMO SENHOR DOUTOR DESEMBARGADOR PRESIDENTE DO TRIBUNAL DE JUSTIÇA DO ESTADO DE ___',
    casoHipotetico: 'Após o trânsito em julgado da condenação por roubo, surge gravação oficial de circuito externo comprovando que o condenado estava em outra cidade no horário do crime.',
  },
  {
    titulo: 'Queixa-Crime (Ação Penal Privada)',
    fundamentoLegal: 'Arts. 30, 41 e 44 do Código de Processo Penal c/c Art. 100, § 2º, CP',
    area: 'Direito Penal',
    assunto: 'Petições Iniciais',
    prazo: '6 meses contados do dia em que o ofendido soube quem é o autor do crime (prazo decadencial — art. 38 CPP)',
    competencia: 'Juizado Especial Criminal (JECRIM) ou Vara Criminal competente',
    cabimento: 'Crimes de ação penal exclusivamente privada (ex.: calúnia, injúria, difamação, dano simples) ou subsidiária da pública (art. 29 CPP).',
    tesesPrincipais: [
      'Procuração com poderes especiais contendo menção ao fato criminoso (art. 44 CPP)',
      'Descrição pormenorizada do fato criminoso com todas as suas circunstâncias (art. 41 CPP)',
      'Pedido de condenação penal + fixação de valor mínimo de indenização civil (art. 387, IV, CPP)',
    ],
    enderecamento: 'EXCELENTÍSSIMO SENHOR DOUTOR JUIZ DE DIREITO DO ___ JUIZADO ESPECIAL CRIMINAL DA COMARCA DE ___',
    casoHipotetico: 'Em reunião condominial pública, determinado morador imputou falsamente ao síndico a prática de apropriação indébita dos fundos do condomínio (calúnia — art. 138 CP).',
  },
  {
    titulo: 'Resposta à Acusação (Arts. 396 e 396-A do CPP)',
    fundamentoLegal: 'Arts. 396 e 396-A do Código de Processo Penal',
    area: 'Direito Penal',
    assunto: 'Defesas & Respostas',
    gratuita: true,
    prazo: '10 dias corridos contados da citação pessoal (art. 396 CPP e Súmula 710 STF)',
    competencia: 'Juízo Criminal onde tramita a ação penal',
    cabimento: 'Primeira defesa escrita após o recebimento da denúncia ou queixa-crime e citação do acusado.',
    tesesPrincipais: [
      'Preliminares de nulidade processual (art. 564 CPP)',
      'Absolvição sumária (art. 397, I a IV, CPP): excludente de ilicitude, excludente de culpabilidade, atipicidade ou extinção da punibilidade',
      'Arrolamento de testemunhas (até 8 no rito ordinário; até 5 no rito sumário)',
    ],
    enderecamento: 'EXCELENTÍSSIMO SENHOR DOUTOR JUIZ DE DIREITO DA 1ª VARA CRIMINAL DA COMARCA DE FORTALEZA / CE',
    casoHipotetico: 'Mateus foi denunciado pelo Ministério Público pela suposta prática de furto simples após subtrair alimentos avaliados em R$ 18,00 em supermercado, sendo primário e tendo os bens restituídos.',
    modeloCustomizado: `EXCELENTÍSSIMO SENHOR DOUTOR JUIZ DE DIREITO DA 1ª VARA CRIMINAL DA COMARCA DE FORTALEZA / CE

Processo nº 0034567-89.2026.8.06.0001

MATEUS..., já qualificado nos autos da Ação Penal em epígrafe, que lhe move o MINISTÉRIO PÚBLICO DO ESTADO DO CEARÁ, por intermédio de seu advogado legalmente constituído (procuração anexa), vem, respeitosamente, à presença de Vossa Excelência, no prazo legal, apresentar

RESPOSTA À ACUSAÇÃO

com supedâneo nos artigos 396 e 396-A do Código de Processo Penal, pelas razões fáticas e jurídicas adiante articuladas:

I. SÍNTESE DOS FATOS
O Acusado foi denunciado pela suposta prática do delito previsto no art. 155, caput, do Código Penal, em razão da subtração de gêneros alimentícios avaliados em R$ 18,00, integralmente restituídos à vítima no local. Recebida a denúncia, foi regularmente citado, iniciando-se o prazo de 10 (dez) dias para a presente defesa.

II. DO DIREITO — DA ATIPICIDADE MATERIAL (PRINCÍPIO DA INSIGNIFICÂNCIA)
Conquanto a conduta se amolde formalmente ao tipo penal descrito no art. 155 do Código Penal, verifica-se a manifesta atipicidade material diante da incidência do princípio da insignificância, consolidado na jurisprudência do Supremo Tribunal Federal.
Estão reunidos todos os vetores exigidos: (a) mínima ofensividade da conduta; (b) nenhuma periculosidade social da ação; (c) reduzidíssimo grau de reprovabilidade do comportamento; e (d) inexpressividade da lesão jurídica provocada.
Impõe-se, assim, a absolvição sumária do Acusado nos termos do art. 397, inciso III, do Código de Processo Penal.

III. DOS PEDIDOS
Diante do exposto, requer a Vossa Excelência:
a) A ABSOLVIÇÃO SUMÁRIA do Acusado, com fulcro no art. 397, inciso III, do Código de Processo Penal, diante da atipicidade material da conduta;
b) Subsidiariamente, caso não seja este o entendimento de Vossa Excelência, o prosseguimento do feito com a produção de todas as provas em direito admitidas, especialmente a oitiva das testemunhas abaixo arroladas.

Nestes termos,
Pede deferimento.

Fortaleza/CE, data.

____________________________________
ADVOGADO(A) — OAB/CE nº ___

ROL DE TESTEMUNHAS:
1. Nome, qualificação e endereço completo.
2. Nome, qualificação e endereço completo.`,
  },
  {
    titulo: 'Memoriais Escritos da Defesa no Rito Comum (Art. 403, § 3º)',
    fundamentoLegal: 'Art. 403, § 3º (ou Art. 404, parágrafo único) do CPP',
    area: 'Direito Penal',
    assunto: 'Defesas & Respostas',
    prazo: '5 dias corridos (sucessivos, primeiro acusação e depois defesa)',
    competencia: 'Juízo Criminal da instrução (1ª instância)',
    cabimento: 'Alegações finais escritas após encerrada a instrução probatória quando não realizadas oralmente em audiência.',
    tesesPrincipais: [
      'Preliminares de nulidade ocorridas na instrução (inversão da ordem do art. 212 CPP, ausência de interrogatório)',
      'Absolvição com base no art. 386 do CPP (especialmente inciso VII — insuficiência de provas / in dubio pro reo)',
      'Teses subsidiárias completas de dosimetria: pena-base no mínimo legal (art. 59 CP), atenuantes, regime aberto (art. 33 CP) e substituição por restritivas de direitos (art. 44 CP)',
    ],
    enderecamento: 'EXCELENTÍSSIMO SENHOR DOUTOR JUIZ DE DIREITO DA ___ VARA CRIMINAL DA COMARCA DE ___',
    casoHipotetico: 'Encerrada a audiência de instrução e julgamento de delito complexo sem provas concludentes da autoria, o magistrado converteu os debates orais em memoriais escritos.',
  },
  {
    titulo: 'Apelação Criminal com Razões e Contrarrazões',
    fundamentoLegal: 'Art. 593, inciso I, e Art. 600 do Código de Processo Penal',
    area: 'Direito Penal',
    assunto: 'Recursos',
    prazo: '5 dias corridos para interposição + 8 dias corridos para razões',
    competencia: 'Interposição ao Juiz de 1º Grau e razões ao Tribunal (TJ ou TRF)',
    cabimento: 'Sentença definitiva de condenação ou absolvição proferida por juiz singular.',
    tesesPrincipais: [
      'Peça dupla: Petição de interposição (ao Juiz) + Razões recursais (ao Tribunal)',
      'Preliminares de nulidade da sentença',
      'Mérito absolutório (art. 386 CPP) e pedidos subsidiários de dosimetria da pena',
    ],
    enderecamento: 'EXCELENTÍSSIMO SENHOR DOUTOR JUIZ DE DIREITO DA ___ VARA CRIMINAL (Interposição) / EGRÉGIO TRIBUNAL DE JUSTIÇA (Razões)',
    casoHipotetico: 'O réu foi condenado a 6 anos de reclusão em regime semiaberto com base exclusivamente em elementos informativos colhidos no inquérito policial, não confirmados em juízo (art. 155 CPP).',
  },
  {
    titulo: 'Recurso em Sentido Estrito – RESE (Art. 581 do CPP)',
    fundamentoLegal: 'Art. 581 do Código de Processo Penal',
    area: 'Direito Penal',
    assunto: 'Recursos',
    prazo: '5 dias corridos para interposição + 2 dias corridos para razões (arts. 586 e 588 CPP)',
    competencia: 'Interposição ao Juiz de 1º Grau (com juízo de retratação — art. 589 CPP) e razões ao Tribunal',
    cabimento: 'Decisões interlocutórias taxativas do art. 581 do CPP (pronúncia, rejeição da denúncia, reconhecimento de prescrição, revogação de liberdade provisória).',
    tesesPrincipais: [
      'Pedido explícito de juízo de retratação ao magistrado de 1º grau (efeito regressivo — art. 589 CPP)',
      'Contra decisão de pronúncia (art. 581, IV, CPP): impronúncia (art. 414), absolvição sumária (art. 415) ou desclassificação (art. 419)',
    ],
    enderecamento: 'EXCELENTÍSSIMO SENHOR DOUTOR JUIZ DE DIREITO DA ___ VARA DO TRIBUNAL DO JÚRI',
    casoHipotetico: 'O Juiz Presidente do Tribunal do Júri pronunciou o acusado por homicídio qualificado mesmo diante da prova inequívoca de legítima defesa própria.',
  },
  {
    titulo: 'Pedido de Relaxamento de Prisão em Flagrante c/c Liberdade Provisória',
    fundamentoLegal: 'Art. 5º, LXV e LXVI, da CF/88 c/c Arts. 310, I e III, e 321 do CPP',
    area: 'Direito Penal',
    assunto: 'Defesas & Respostas',
    prazo: 'Imediato após a comunicação da prisão em flagrante (audiência de custódia em 24h)',
    competencia: 'Juízo Criminal competente pelo conhecimento do auto de prisão em flagrante',
    cabimento: 'Prisão em flagrante ilegal (relaxamento — art. 310, I) ou, subsidiariamente, ausência dos requisitos da preventiva (liberdade provisória — art. 310, III).',
    tesesPrincipais: [
      'Pedido principal: relaxamento da prisão ilegal (ex.: flagrante preparado — Súmula 145 STF, ou ausência de situação flagrancial do art. 302 CPP)',
      'Pedido subsidiário: concessão de liberdade provisória sem fiança (ou com cautelares do art. 319 CPP)',
    ],
    enderecamento: 'EXCELENTÍSSIMO SENHOR DOUTOR JUIZ DE DIREITO DA ___ VARA CRIMINAL (AUDIÊNCIA DE CUSTÓDIA)',
    casoHipotetico: 'Agentes policiais simularam compra de mercadoria ilícita induzindo o investigado à prática do ato e efetuando prisão em flagrante preparado.',
  },
  {
    titulo: 'Contrarrazões de Apelação Criminal (Art. 600 do CPP)',
    fundamentoLegal: 'Art. 600, caput, do Código de Processo Penal',
    area: 'Direito Penal',
    assunto: 'Recursos',
    prazo: '8 dias corridos após a intimação das razões do apelante',
    competencia: 'Petição de juntada ao Juiz de 1º Grau e Contrarrazões ao Tribunal (TJ ou TRF)',
    cabimento: 'Resposta da defesa ao recurso de apelação interposto pelo Ministério Público ou querelante.',
    tesesPrincipais: [
      'Preliminar de intempestividade ou ausência de interesse recursal do MP (se aplicável)',
      'Manutenção integral da sentença absolutória ou da dosimetria favorável fixada em 1º grau',
    ],
    enderecamento: 'EXCELENTÍSSIMO SENHOR DOUTOR JUIZ DE DIREITO (Juntada) / EGRÉGIO TRIBUNAL DE JUSTIÇA (Contrarrazões)',
    casoHipotetico: 'O Ministério Público apelou buscando a reforma de sentença absolutória fundada no princípio in dubio pro reo, sem apontar qualquer prova nova produzida sob o contraditório.',
  },

  // ==================== PROCESSO CIVIL (8) ====================
  {
    titulo: 'Petição Inicial Cível (Indenização por Danos Morais e Materiais)',
    fundamentoLegal: 'Art. 319 do CPC c/c Arts. 186 e 927 do Código Civil',
    area: 'Processo Civil',
    assunto: 'Petições Iniciais',
    prazo: '3 anos para reparação civil (art. 206, § 3º, V, CC) ou 5 anos no CDC (art. 27 CDC)',
    competencia: 'Vara Cível do domicílio do réu (art. 46 CPC) ou do autor (art. 101, I, CDC)',
    cabimento: 'Ajuizamento de demanda pelo procedimento comum para reparação de danos patrimoniais e extrapatrimoniais.',
    tesesPrincipais: [
      'Requisitos do art. 319 CPC (incluindo e-mail das partes e opção pela audiência de conciliação)',
      'Tutela de urgência (art. 300 CPC) para retirada de negativação indevida',
      'Dano moral in re ipsa (Súmula 385 STJ observada) e danos emergentes comprovados',
    ],
    enderecamento: 'EXCELENTÍSSIMO SENHOR DOUTOR JUIZ DE DIREITO DA ___ VARA CÍVEL DA COMARCA DE ___',
    casoHipotetico: 'Consumidor teve seu nome inscrito indevidamente nos cadastros de inadimplentes por dívida já quitada há mais de 6 meses, sofrendo recusa de crédito.',
  },
  {
    titulo: 'Contestação Cível com Preliminares e Reconvenção',
    fundamentoLegal: 'Arts. 335 a 343 do Código de Processo Civil',
    area: 'Processo Civil',
    assunto: 'Defesas & Respostas',
    prazo: '15 dias úteis (art. 335 do CPC)',
    competencia: 'Mesmo Juízo da ação principal (prevenção)',
    cabimento: 'Defesa do réu no procedimento comum e formulação de pretensão própria conexa na mesma peça (art. 343 CPC).',
    tesesPrincipais: [
      'Preliminares do art. 337 do CPC (inépcia da inicial, ilegitimidade passiva, incompetência)',
      'Prejudiciais de mérito (prescrição ou decadência)',
      'Impugnação específica dos fatos (art. 341 CPC) e pedido reconvencional autônomo (art. 343 CPC)',
    ],
    enderecamento: 'EXCELENTÍSSIMO SENHOR DOUTOR JUIZ DE DIREITO DA ___ VARA CÍVEL DA COMARCA DE ___',
    casoHipotetico: 'Empresa é cobrada por suposto descumprimento contratual, quando na verdade foi o próprio autor quem deu causa à rescisão e reteve equipamentos da ré.',
  },
  {
    titulo: 'Apelação Cível com Efeito Suspensivo',
    fundamentoLegal: 'Arts. 1.009 e 1.012, § 1º e § 4º, do Código de Processo Civil',
    area: 'Processo Civil',
    assunto: 'Recursos',
    prazo: '15 dias úteis (art. 1.003, § 5º, do CPC)',
    competencia: 'Interposição ao Juízo de 1º Grau e razões ao Tribunal de Justiça (TJ) ou TRF',
    cabimento: 'Impugnação de sentença de mérito ou terminativa.',
    tesesPrincipais: [
      'Peça de interposição + Razões recursais',
      'Pedido de efeito suspensivo nas hipóteses do art. 1.012, § 1º, CPC (probabilidade de provimento ou risco de dano grave)',
      'Anulação da sentença por cerceamento de defesa ou reforma do mérito',
    ],
    enderecamento: 'EXCELENTÍSSIMO SENHOR DOUTOR JUIZ DE DIREITO DA ___ VARA CÍVEL / EGRÉGIO TRIBUNAL DE JUSTIÇA',
    casoHipotetico: 'Sentença julgou antecipadamente o mérito indeferindo perícia técnica imprescindível para comprovar vício oculto em imóvel.',
  },
  {
    titulo: 'Agravo de Instrumento com Tutela Recursal',
    fundamentoLegal: 'Arts. 1.015 e 1.019, inciso I, do Código de Processo Civil',
    area: 'Processo Civil',
    assunto: 'Recursos',
    prazo: '15 dias úteis contados da intimação da decisão interlocutória',
    competencia: 'Diretamente ao Tribunal competente (TJ ou TRF — art. 1.016 CPC)',
    cabimento: 'Decisões interlocutórias previstas no rol do art. 1.015 CPC (tutelas provisórias, mérito do processo, rejeição de gratuidade) ou taxatividade mitigada (Tema 988 STJ).',
    tesesPrincipais: [
      'Cabimento expresso no art. 1.015, I, CPC (decisão que versa sobre tutela provisória)',
      'Antecipação da tutela recursal (efeito suspensivo ativo — art. 1.019, I, CPC)',
      'Comprovação das peças obrigatórias (art. 1.017 CPC) ou declaração de autos eletrônicos',
    ],
    enderecamento: 'EXCELENTÍSSIMO SENHOR DOUTOR DESEMBARGADOR PRESIDENTE DO TRIBUNAL DE JUSTIÇA DO ESTADO DE ___',
    casoHipotetico: 'O juiz de 1º grau indeferiu tutela de urgência para fornecimento imediato de medicamento indispensável à vida de paciente em estado grave.',
  },
  {
    titulo: 'Embargos de Declaração por Omissão e Contradição',
    fundamentoLegal: 'Arts. 1.022 a 1.026 do Código de Processo Civil',
    area: 'Processo Civil',
    assunto: 'Recursos',
    prazo: '5 dias úteis (art. 1.023 do CPC — interrompe o prazo para outros recursos)',
    competencia: 'Dirigidos ao próprio Juiz ou Relator que proferiu a decisão embargada',
    cabimento: 'Esclarecer obscuridade, eliminar contradição, suprir omissão ou corrigir erro material (art. 1.022 CPC).',
    tesesPrincipais: [
      'Omissão quanto a tese relevante suscitada pela parte (art. 489, § 1º, IV, CPC)',
      'Prequestionamento explícito da matéria constitucional e federal (art. 1.025 CPC)',
      'Efeitos infringentes (modificativos) excepcionais',
    ],
    enderecamento: 'EXCELENTÍSSIMO SENHOR DOUTOR JUIZ DE DIREITO DA ___ VARA CÍVEL DA COMARCA DE ___',
    casoHipotetico: 'A sentença condenou o réu ao pagamento de indenização, mas deixou de apreciar a preliminar de prescrição expressamente arguida na contestação.',
  },
  {
    titulo: 'Ação Rescisória no CPC/15',
    fundamentoLegal: 'Arts. 966 a 975 do Código de Processo Civil',
    area: 'Processo Civil',
    assunto: 'Ações Autônomas de Impugnação',
    prazo: '2 anos contados do trânsito em julgado da última decisão proferida no processo (prazo decadencial — art. 975 CPC)',
    competencia: 'Competência originária do Tribunal (TJ, TRF, STJ ou STF)',
    cabimento: 'Desconstituir decisão de mérito transitada em julgado nos casos taxativos do art. 966 do CPC.',
    tesesPrincipais: [
      'Violação manifesta de norma jurídica (art. 966, V, CPC)',
      'Prova nova cuja existência ignorava ou de que não pôde fazer uso (art. 966, VII, CPC)',
      'Depósito prévio de 5% sobre o valor da causa (art. 968, II, CPC) e pedidos de iudicium rescindens + iudicium rescissorium',
    ],
    enderecamento: 'EXCELENTÍSSIMO SENHOR DOUTOR DESEMBARGADOR PRESIDENTE DO TRIBUNAL DE JUSTIÇA DO ESTADO DE ___',
    casoHipotetico: 'Decisão transitada em julgado julgou procedente cobrança baseada em documento posteriormente declarado falso em sentença criminal.',
  },
  {
    titulo: 'Impugnação ao Cumprimento de Sentença (Art. 525 do CPC)',
    fundamentoLegal: 'Art. 525, § 1º, do Código de Processo Civil',
    area: 'Processo Civil',
    assunto: 'Execução & Cumprimento',
    prazo: '15 dias úteis após o transcurso do prazo de 15 dias para pagamento voluntário (independentemente de penhora)',
    competencia: 'Mesmo Juízo onde processa o cumprimento de sentença',
    cabimento: 'Defesa do executado no cumprimento definitivo de sentença que reconhece obrigação de pagar quantia certa.',
    tesesPrincipais: [
      'Excesso de execução com indicação obrigatória do valor que entende correto (art. 525, §§ 4º e 5º, CPC)',
      'Inexequibilidade do título ou inexigibilidade da obrigação (art. 525, § 1º, III, CPC)',
      'Pedido de efeito suspensivo mediante garantia do juízo e relevância da fundamentação (art. 525, § 6º, CPC)',
    ],
    enderecamento: 'EXCELENTÍSSIMO SENHOR DOUTOR JUIZ DE DIREITO DA ___ VARA CÍVEL DA COMARCA DE ___',
    casoHipotetico: 'O exequente iniciou cumprimento de sentença aplicando índices de juros e multa de 10% sobre parcela já quitada nos autos, gerando excesso de R$ 35.000,00.',
  },
  {
    titulo: 'Embargos à Execução de Título Extrajudicial (Art. 914 do CPC)',
    fundamentoLegal: 'Arts. 914 a 920 do Código de Processo Civil',
    area: 'Processo Civil',
    assunto: 'Execução & Cumprimento',
    prazo: '15 dias úteis contados da juntada do mandado de citação (art. 915 CPC)',
    competencia: 'Distribuídos por dependência ao Juízo da Execução (art. 914, § 1º, CPC)',
    cabimento: 'Defesa do executado em execução fundada em título executivo extrajudicial.',
    tesesPrincipais: [
      'Nulidade da execução por falta de liquidez, certeza ou exigibilidade do título (art. 917, I, CPC)',
      'Excesso de execução com memória discriminada de cálculo (art. 917, § 3º, CPC)',
      'Efeito suspensivo do art. 919, § 1º, CPC',
    ],
    enderecamento: 'EXCELENTÍSSIMO SENHOR DOUTOR JUIZ DE DIREITO DA ___ VARA CÍVEL (Por dependência ao Processo nº ___)',
    casoHipotetico: 'Credor ajuizou execução de contrato particular não assinado por duas testemunhas (nem constituído eletronicamente na forma da lei) e sem demonstrativo atualizado do débito.',
  },

  // ==================== DIREITO DO TRABALHO (7) ====================
  {
    titulo: 'Reclamação Trabalhista no Rito Ordinário (Art. 840 da CLT)',
    fundamentoLegal: 'Art. 840, § 1º, da CLT c/c Art. 319 do CPC',
    area: 'Direito do Trabalho',
    assunto: 'Petições Iniciais',
    gratuita: true,
    prazo: 'Prescrição bienal (2 anos após extinção do contrato) e quinquenal (5 anos anteriores ao ajuizamento)',
    competencia: 'Vara do Trabalho do local da prestação dos serviços (art. 651 CLT)',
    cabimento: 'Postulação judicial de verbas trabalhistas e indenizações decorrentes da relação de emprego.',
    tesesPrincipais: [
      'Justiça Gratuita (art. 790, § 3º, CLT)',
      'Pedidos certos, determinados e com indicação de valor (art. 840, § 1º, CLT)',
      'Honorários advocatícios sucumbenciais de 15% (art. 791-A CLT)',
    ],
    enderecamento: 'EXCELENTÍSSIMO SENHOR DOUTOR JUIZ DO TRABALHO DA ___ VARA DO TRABALHO DE RECIFE / PE',
    casoHipotetico: 'Fernanda trabalhou como analista de sistemas na Tecnologia Avançada S/A e foi dispensada sem justa causa sem receber aviso prévio, férias + 1/3, 13º proporcional e multa de 40% do FGTS.',
    modeloCustomizado: `EXCELENTÍSSIMO SENHOR DOUTOR JUIZ DO TRABALHO DA ___ VARA DO TRABALHO DE RECIFE / PE

FERNANDA..., brasileira, solteira, analista de sistemas, portadora da CTPS nº ..., série ..., RG nº ..., inscrita no CPF sob o nº ..., residente e domiciliada na Rua ..., nº ..., Recife/PE, por seu advogado infra-assinado, com procuração em anexo, com escritório profissional na Rua ..., nº ..., onde recebe notificações, vem propor

RECLAMAÇÃO TRABALHISTA PELO RITO ORDINÁRIO

em face de TECNOLOGIA AVANÇADA S/A, pessoa jurídica de direito privado, inscrita no CNPJ sob o nº ..., com sede na Avenida ..., nº ..., Recife/PE, pelos fatos e fundamentos a seguir expostos:

I. DO CONTRATO DE TRABALHO
A Reclamante foi admitida pela Reclamada em 02/02/2023 para exercer a função de analista de sistemas, mediante salário mensal de R$ 4.500,00. Em 10/06/2026, foi dispensada sem justa causa, sem a quitação integral das verbas rescisórias e sem a entrega das guias para levantamento do FGTS e habilitação no seguro-desemprego.

II. DA JUSTIÇA GRATUITA
Encontrando-se desempregada e sem condições de arcar com as despesas processuais sem prejuízo do sustento próprio, requer os benefícios da justiça gratuita, nos termos do art. 790, §§ 3º e 4º, da CLT.

III. DAS VERBAS RESCISÓRIAS E MULTA DO ART. 477, § 8º, DA CLT
Diante da dispensa imotivada, faz jus a Reclamante às seguintes parcelas liquidadas:
a) Aviso prévio indenizado (39 dias — Lei 12.506/2011): R$ 5.850,00;
b) Férias vencidas (2025/2026) + 1/3 constitucional: R$ 6.000,00;
c) Férias proporcionais (5/12) + 1/3 constitucional: R$ 2.500,00;
d) 13º salário proporcional (6/12): R$ 2.250,00;
e) Multa rescisória de 40% sobre o saldo do FGTS: R$ 5.600,00;
f) Multa do art. 477, § 8º, da CLT pela mora na quitação rescisória: R$ 4.500,00.

IV. DOS HONORÁRIOS ADVOCATÍCIOS SUCUMBENCIAIS
Requer a condenação da Reclamada ao pagamento de honorários advocatícios sucumbenciais no percentual de 15% sobre o valor que resultar da liquidação da sentença (art. 791-A da CLT).

V. DOS PEDIDOS
Diante do exposto, requer a Vossa Excelência:
a) A notificação da Reclamada para comparecer à audiência e apresentar defesa, sob pena de revelia e confissão;
b) A concessão dos benefícios da justiça gratuita;
c) A procedência total dos pedidos para condenar a Reclamada ao pagamento das verbas rescisórias e multa liquidadas acima, com juros e correção monetária;
d) A entrega das guias TRCT e CD/SD para saque do FGTS e seguro-desemprego, sob pena de indenização substitutiva;
e) A condenação em honorários sucumbenciais de 15% (art. 791-A da CLT).

Protesta provar o alegado por todos os meios de prova em direito admitidos.
Dá-se à causa o valor de R$ 30.705,00.

Nestes termos,
Pede deferimento.

Recife/PE, data.

____________________________________
ADVOGADO(A) — OAB/PE nº ___`,
  },
  {
    titulo: 'Contestação Trabalhista com Prejudiciais e Preliminares',
    fundamentoLegal: 'Art. 847 da CLT c/c Art. 337 do CPC',
    area: 'Direito do Trabalho',
    assunto: 'Defesas & Respostas',
    prazo: 'Apresentada em audiência (oral em 20 min ou escrita pelo PJe até a audiência — art. 847, parágrafo único, CLT)',
    competencia: 'Vara do Trabalho onde tramita a reclamação trabalhista',
    cabimento: 'Defesa da reclamada contra os pedidos formulados pelo trabalhador.',
    tesesPrincipais: [
      'Preliminares: inépcia de pedido sem indicação de valor (art. 840, § 1º, CLT), incompetência territorial (exceção do art. 800 CLT)',
      'Prejudiciais de mérito: prescrição bienal e quinquenal (art. 7º, XXIX, CF e art. 11 CLT)',
      'Mérito: justa causa comprovada (art. 482 CLT), validade dos cartões de ponto e compensação/dedução de valores pagos',
    ],
    enderecamento: 'EXCELENTÍSSIMO SENHOR DOUTOR JUIZ DO TRABALHO DA ___ VARA DO TRABALHO DE ___',
    casoHipotetico: 'Ex-empregado ajuizou reclamação trabalhista após 2 anos e 4 meses da extinção do contrato cobrando horas extras já compensadas em banco de horas individual válido.',
  },
  {
    titulo: 'Recurso Ordinário Trabalhista (Art. 895 da CLT)',
    fundamentoLegal: 'Art. 895, inciso I, da Consolidação das Leis do Trabalho',
    area: 'Direito do Trabalho',
    assunto: 'Recursos',
    prazo: '8 dias úteis (art. 6º da Lei 5.584/70)',
    competencia: 'Interposição ao Juiz da Vara do Trabalho e razões ao Tribunal Regional do Trabalho (TRT)',
    cabimento: 'Decisões definitivas ou terminativas das Varas do Trabalho.',
    tesesPrincipais: [
      'Pressupostos de admissibilidade: tempestividade (8 dias úteis), custas (2%) e depósito recursal (art. 899 CLT)',
      'Preliminar de nulidade por cerceamento de defesa',
      'Reforma do mérito quanto a vínculo empregatício, adicionais ou rescisão indireta',
    ],
    enderecamento: 'EXCELENTÍSSIMO SENHOR DOUTOR JUIZ DA ___ VARA DO TRABALHO / EGRÉGIO TRIBUNAL REGIONAL DO TRABALHO DA ___ REGIÃO',
    casoHipotetico: 'Sentença trabalhista indeferiu o vínculo de emprego de motorista que trabalhava com pessoalidade, habitualidade, onerosidade e subordinação jurídica.',
  },
  {
    titulo: 'Ação de Consignação em Pagamento Trabalhista',
    fundamentoLegal: 'Arts. 539 a 549 do CPC c/c Art. 769 da CLT',
    area: 'Direito do Trabalho',
    assunto: 'Petições Iniciais',
    prazo: 'Dentro dos 10 dias corridos previstos no art. 477, § 6º, da CLT para afastar a multa do § 8º',
    competencia: 'Vara do Trabalho do local da prestação dos serviços',
    cabimento: 'Quando o empregado se recusa a receber as verbas rescisórias, abandona o emprego sem comparecer para quitação ou falece deixando dúvida sobre os dependentes habilitados.',
    tesesPrincipais: [
      'Depósito integral das verbas rescisórias e entrega das guias TRCT e CD/SD em juízo',
      'Afastamento da multa do art. 477, § 8º, da CLT diante da mora do credor',
      'Declaração de extinção da obrigação pelo pagamento consignado',
    ],
    enderecamento: 'EXCELENTÍSSIMO SENHOR DOUTOR JUIZ DO TRABALHO DA ___ VARA DO TRABALHO DE ___',
    casoHipotetico: 'Empregado dispensado recusou-se injustificadamente a receber o saldo rescisório e assinar o TRCT no prazo legal de 10 dias.',
  },
  {
    titulo: 'Embargos à Execução Trabalhista (Art. 884 da CLT)',
    fundamentoLegal: 'Art. 884 da Consolidação das Leis do Trabalho',
    area: 'Direito do Trabalho',
    assunto: 'Defesas & Respostas',
    prazo: '5 dias úteis contados da garantia da execução ou da penhora de bens',
    competencia: 'Juízo da Vara do Trabalho onde processa a execução',
    cabimento: 'Defesa do executado na execução trabalhista após garantido o juízo (exceto entidades filantrópicas — art. 884, § 6º, CLT).',
    tesesPrincipais: [
      'Garantia integral do juízo como pressuposto de admissibilidade',
      'Excesso de execução por erro nos cálculos de liquidação (art. 884, § 1º, CLT)',
      'Prescrição intercorrente (art. 11-A da CLT — 2 anos)',
    ],
    enderecamento: 'EXCELENTÍSSIMO SENHOR DOUTOR JUIZ DO TRABALHO DA ___ VARA DO TRABALHO DE ___',
    casoHipotetico: 'A conta de liquidação homologada apurou reflexos de horas extras sobre parcelas de natureza indenizatória em desconformidade com o título executivo.',
  },
  {
    titulo: "Agravo de Petição Trabalhista (Art. 897, 'a', CLT)",
    fundamentoLegal: 'Art. 897, alínea "a" e § 1º, da CLT',
    area: 'Direito do Trabalho',
    assunto: 'Recursos',
    prazo: '8 dias úteis',
    competencia: 'Interposição ao Juiz da Vara do Trabalho e razões ao Tribunal Regional do Trabalho (TRT)',
    cabimento: 'Recurso específico contra decisões proferidas pelo Juiz do Trabalho na fase de execução.',
    tesesPrincipais: [
      'Delimitação justificada das matérias e dos valores impugnados (art. 897, § 1º, CLT) sob pena de não conhecimento',
      'Impenhorabilidade de bem de família (Lei 8.009/90) ou salário (art. 833, IV, CPC)',
    ],
    enderecamento: 'EXCELENTÍSSIMO SENHOR DOUTOR JUIZ DA ___ VARA DO TRABALHO / EGRÉGIO TRT DA ___ REGIÃO',
    casoHipotetico: 'O Juiz do Trabalho julgou improcedentes os embargos à execução mantendo a penhora sobre o único imóvel residencial da família do sócio executado.',
  },
  {
    titulo: 'Recurso de Revista Trabalhista (Art. 896 da CLT)',
    fundamentoLegal: 'Art. 896 e Art. 896-A da Consolidação das Leis do Trabalho',
    area: 'Direito do Trabalho',
    assunto: 'Recursos',
    prazo: '8 dias úteis',
    competencia: 'Interposição ao Presidente do TRT e razões ao Tribunal Superior do Trabalho (TST)',
    cabimento: 'Acórdãos proferidos pelos Tribunais Regionais do Trabalho em dissídios individuais.',
    tesesPrincipais: [
      'Demonstração de transcendência política, jurídica, social ou econômica (art. 896-A CLT)',
      'Prequestionamento (Súmula 297 TST) e transcrição do trecho do acórdão recorrido (art. 896, § 1º-A, I, CLT)',
      'Divergência jurisprudencial entre TRTs ou violação literal à Constituição/Lei Federal',
    ],
    enderecamento: 'EXCELENTÍSSIMO SENHOR DOUTOR DESEMBARGADOR PRESIDENTE DO TRT / COLENDO TRIBUNAL SUPERIOR DO TRABALHO (TST)',
    casoHipotetico: 'Acórdão regional negou estabilidade provisória à empregada gestante sob o argumento de desconhecimento da gravidez pelo empregador, contrariando a Súmula 244, I, do TST.',
  },

  // ==================== CONSTITUCIONAL (5) ====================
  {
    titulo: 'Mandado de Segurança Cível com Pedido Liminar',
    fundamentoLegal: 'Art. 5º, LXIX, da CF/88 c/c Lei nº 12.016/2009',
    area: 'Constitucional',
    assunto: 'Remédios Constitucionais',
    prazo: '120 dias corridos da ciência do ato coator (prazo decadencial — art. 23 da Lei 12.016/2009)',
    competencia: 'Definida pela sede funcional da autoridade coatora (Justiça Estadual ou Federal)',
    cabimento: 'Proteção de direito líquido e certo comprovado de plano por prova pré-constituída.',
    tesesPrincipais: [
      'Prova pré-constituída inequívoca (sem dilação probatória)',
      'Indicação da Autoridade Coatora e da Pessoa Jurídica interessada (art. 6º Lei 12.016/2009)',
      'Requisitos da liminar (art. 7º, III, Lei 12.016/2009)',
    ],
    enderecamento: 'EXCELENTÍSSIMO SENHOR DOUTOR JUIZ DE DIREITO DA ___ VARA DA FAZENDA PÚBLICA DA COMARCA DE ___',
    casoHipotetico: 'Candidato aprovado dentro do número de vagas previsto em edital de concurso público teve sua nomeação preterida pela contratação temporária precária para o mesmo cargo.',
  },
  {
    titulo: 'Ação Popular com Pedido Liminar (Lei nº 4.717/65)',
    fundamentoLegal: 'Art. 5º, LXXIII, da CF/88 c/c Lei nº 4.717/1965',
    area: 'Constitucional',
    assunto: 'Ações Constitucionais',
    prazo: '5 anos (prazo prescricional — art. 21 da Lei 4.717/65)',
    competencia: 'Juízo de 1º Grau (Vara da Fazenda Pública ou Vara Federal — sem foro por prerrogativa de função)',
    cabimento: 'Anular ato lesivo ao patrimônio público, à moralidade administrativa, ao meio ambiente e ao patrimônio histórico e cultural.',
    tesesPrincipais: [
      'Legitimidade ativa exclusiva do cidadão eleitor (juntada obrigatória do título de eleitor — art. 1º, § 3º, Lei 4.717/65)',
      'Isenção de custas e ônus da sucumbência salvo comprovada má-fé',
      'Suspensão liminar do ato lesivo (art. 5º, § 4º, Lei 4.717/65)',
    ],
    enderecamento: 'EXCELENTÍSSIMO SENHOR DOUTOR JUIZ DE DIREITO DA ___ VARA DA FAZENDA PÚBLICA DA COMARCA DE ___',
    casoHipotetico: 'Prefeito municipal celebrou contrato milionário sem licitação e com superfaturamento comprovado para aquisição de bens supérfluos.',
  },
  {
    titulo: 'Habeas Data com Pedido Liminar (Lei nº 9.507/97)',
    fundamentoLegal: 'Art. 5º, LXXII, da CF/88 c/c Lei nº 9.507/1997',
    area: 'Constitucional',
    assunto: 'Remédios Constitucionais',
    prazo: 'Sem prazo decadencial após a recusa administrativa',
    competencia: 'Conforme a hierarquia da autoridade detentora do banco de dados (art. 20 Lei 9.507/97)',
    cabimento: 'Assegurar o conhecimento de informações relativas à pessoa do impetrante em registros governamentais/públicos ou para retificação de dados.',
    tesesPrincipais: [
      'Prova prévia da recusa administrativa ou omissão por mais de 10 dias (Súmula 2 do STJ e art. 8º Lei 9.507/97)',
      'Natureza personalíssima da informação',
      'Gratuidade da ação constitucional (art. 5º, LXXVII, CF/88)',
    ],
    enderecamento: 'EXCELENTÍSSIMO SENHOR DOUTOR JUIZ FEDERAL DA ___ VARA FEDERAL DA SEÇÃO JUDICIÁRIA DE ___',
    casoHipotetico: 'Órgão público federal negou formalmente ao cidadão o acesso aos seus próprios assentamentos funcionais e registros cadastrais.',
  },
  {
    titulo: 'Recurso Ordinário Constitucional em Mandado de Segurança',
    fundamentoLegal: 'Art. 102, II, "a" (para o STF) ou Art. 105, II, "b" (para o STJ), da CF/88',
    area: 'Constitucional',
    assunto: 'Recursos',
    prazo: '15 dias úteis (art. 1.003, § 5º, c/c art. 1.027 do CPC)',
    competencia: 'Interposição ao Presidente do Tribunal de origem (TJ/TRF) e razões ao STJ ou STF',
    cabimento: 'Decisão denegatória de Mandado de Segurança julgado em única instância pelos Tribunais (TJ, TRF ou Tribunais Superiores).',
    tesesPrincipais: [
      'Ampla devolutividade (equivalente à apelação cível, sem necessidade de prequestionamento)',
      'Demonstração do direito líquido e certo violado pelo acórdão denegatório',
    ],
    enderecamento: 'EXCELENTÍSSIMO SENHOR DOUTOR DESEMBARGADOR PRESIDENTE DO TJ / COLENDO SUPERIOR TRIBUNAL DE JUSTIÇA (STJ)',
    casoHipotetico: 'Tribunal de Justiça denegou Mandado de Segurança impetrado originariamente contra ato ilegal de Secretário de Estado.',
  },
  {
    titulo: 'Mandado de Injunção Individual (Lei nº 13.300/16)',
    fundamentoLegal: 'Art. 5º, LXXI, da CF/88 c/c Lei nº 13.300/2016',
    area: 'Constitucional',
    assunto: 'Remédios Constitucionais',
    prazo: 'Enquanto perdurar a omissão normativa inconstitucional',
    competencia: 'STF, STJ ou Tribunal local conforme a autoridade omissa (arts. 102, I, "q" e 105, I, "h", CF)',
    cabimento: 'Sempre que a falta de norma regulamentadora torne inviável o exercício dos direitos e liberdades constitucionais e das prerrogativas inerentes à nacionalidade, soberania e cidadania.',
    tesesPrincipais: [
      'Existência de norma constitucional de eficácia limitada pendente de regulamentação',
      'Nexo de causalidade entre a omissão legislativa e a inviabilidade do exercício do direito',
      'Aplicação da corrente concretista (art. 8º da Lei 13.300/16) para estabelecer as condições de exercício do direito',
    ],
    enderecamento: 'EXCELENTÍSSIMO SENHOR DOUTOR MINISTRO PRESIDENTE DO SUPREMO TRIBUNAL FEDERAL',
    casoHipotetico: 'Servidor público portador de deficiência teve seu pedido de aposentadoria especial negado por ausência de lei complementar regulamentadora prevista no art. 40, § 4º-A, da CF/88.',
  },

  // ==================== DIREITO CIVIL (4) ====================
  {
    titulo: 'Petição Inicial de Ação de Usucapião Extraordinário Urbano',
    fundamentoLegal: 'Art. 1.238 do Código Civil c/c Art. 319 do CPC',
    area: 'Direito Civil',
    assunto: 'Petições Iniciais',
    prazo: 'Posse mansa, pacífica e ininterrupta por 15 anos (ou 10 anos se houver moradia habitual ou obras produtivas — art. 1.238, parágrafo único, CC)',
    competencia: 'Foro da situação do imóvel (competência absoluta — art. 47 do CPC)',
    cabimento: 'Aquisição originária da propriedade imóvel pelo decurso do tempo e posse com animus domini.',
    tesesPrincipais: [
      'Dispensa de justo título e boa-fé no usucapião extraordinário',
      'Citação dos confinantes e daquele em cujo nome estiver registrado o imóvel (art. 246, § 3º, CPC)',
      'Intimação das Fazendas Públicas (União, Estado e Município) e do Ministério Público',
    ],
    enderecamento: 'EXCELENTÍSSIMO SENHOR DOUTOR JUIZ DE DIREITO DA ___ VARA CÍVEL DA COMARCA DE ___',
    casoHipotetico: 'Família reside de forma mansa, pacífica e ininterrupta há 12 anos em terreno urbano de 300 m², realizando benfeitorias e pagando IPTU, sem oposição do proprietário registral.',
  },
  {
    titulo: 'Embargos de Terceiro Cível com Pedido Liminar de Manutenção de Posse',
    fundamentoLegal: 'Arts. 674 a 681 do Código de Processo Civil',
    area: 'Direito Civil',
    assunto: 'Defesas & Respostas',
    prazo: 'Até 5 dias depois da adjudicação, alienação por iniciativa particular ou arrematação, mas sempre antes da assinatura da respectiva carta (art. 675 CPC)',
    competencia: 'Distribuídos por dependência ao Juízo que ordenou a constrição (art. 676 CPC)',
    cabimento: 'Proteger a posse ou propriedade de quem, não sendo parte no processo, sofre constrição ou ameaça de constrição sobre bens que possua ou sobre os quais tenha direito incompatível com o ato.',
    tesesPrincipais: [
      'Validade da posse fundada em compromisso de compra e venda ainda que sem registro no cartório de imóveis (Súmula 84 do STJ)',
      'Suspensão liminar das medidas constritivas sobre o bem litigioso (art. 678 CPC)',
    ],
    enderecamento: 'EXCELENTÍSSIMO SENHOR DOUTOR JUIZ DE DIREITO DA ___ VARA CÍVEL (Por dependência ao Processo nº ___)',
    casoHipotetico: 'Comprador de boa-fé adquiriu imóvel mediante contrato quitado e nele reside há 4 anos, mas o bem foi penhorado em execução movida contra o antigo proprietário.',
  },
  {
    titulo: 'Ação de Alimentos com Pedido de Alimentos Provisórios',
    fundamentoLegal: 'Lei nº 5.478/1968 c/c Arts. 1.694 e 1.695 do Código Civil',
    area: 'Direito Civil',
    assunto: 'Petições Iniciais',
    prazo: 'Imprescritível o direito à prestação alimentar (prescrevendo em 2 anos apenas as prestações vencidas — art. 206, § 2º, CC)',
    competencia: 'Foro do domicílio ou residência do alimentando (art. 53, II, CPC)',
    cabimento: 'Fixação judicial de pensão alimentícia em favor de filho menor, cônjuge ou parente necessitado.',
    tesesPrincipais: [
      'Trinômio alimentar: necessidade do alimentando, possibilidade do alimentante e proporcionalidade (art. 1.694, § 1º, CC)',
      'Fixação liminar imediata de alimentos provisórios (art. 4º da Lei 5.478/68) com expedição de ofício ao empregador para desconto em folha',
    ],
    enderecamento: 'EXCELENTÍSSIMO SENHOR DOUTOR JUIZ DE DIREITO DA ___ VARA DE FAMÍLIA DA COMARCA DE ___',
    casoHipotetico: 'Menor de 8 anos representado por sua genitora necessita de pensão alimentícia do genitor que possui emprego formal e se recusa a contribuir com o sustento.',
  },
  {
    titulo: 'Ação de Reintegração de Posse com Pedido Liminar',
    fundamentoLegal: 'Arts. 560 a 566 do Código de Processo Civil c/c Art. 1.210 do Código Civil',
    area: 'Direito Civil',
    assunto: 'Petições Iniciais',
    prazo: 'Ação de força nova (rito especial com liminar) se proposta dentro de ano e dia do esbulho (art. 558 CPC)',
    competencia: 'Foro da situação do imóvel (art. 47 do CPC)',
    cabimento: 'Recuperar a posse perdida em virtude de esbulho possessório (invasão ou recusa de devolução após comodato).',
    tesesPrincipais: [
      'Comprovação dos requisitos do art. 561 do CPC: posse anterior, esbulho praticado pelo réu, data do esbulho (< 1 ano e dia) e perda da posse',
      'Expedição imediata de mandado liminar de reintegração inaudita altera parte (art. 562 CPC)',
    ],
    enderecamento: 'EXCELENTÍSSIMO SENHOR DOUTOR JUIZ DE DIREITO DA ___ VARA CÍVEL DA COMARCA DE ___',
    casoHipotetico: 'Proprietário rural teve parte de sua fazenda invadida há 15 dias por terceiros que derrubaram cercas e impediram seu acesso à área.',
  },

  // ==================== DIREITO EMPRESARIAL (4) ====================
  {
    titulo: 'Petição Inicial de Pedido de Falência por Impontualidade',
    fundamentoLegal: 'Art. 94, inciso I, da Lei nº 11.101/2005',
    area: 'Direito Empresarial',
    assunto: 'Petições Iniciais',
    prazo: 'Título executivo protestado acima de 40 salários mínimos na data do pedido',
    competencia: 'Juízo do principal estabelecimento do devedor (art. 3º da Lei 11.101/2005)',
    cabimento: 'Decretação da falência de empresário ou sociedade empresária que não paga no vencimento obrigação líquida superior a 40 salários mínimos.',
    tesesPrincipais: [
      'Prova da condição de empresário regular do credor (certidão da Junta Comercial — art. 97, § 1º, Lei 11.101/05)',
      'Instrumento de protesto especial para fim falimentar (Súmula 361 STJ)',
      'Citação para contestar ou realizar depósito elisivo em 10 dias (art. 98)',
    ],
    enderecamento: 'EXCELENTÍSSIMO SENHOR DOUTOR JUIZ DE DIREITO DA ___ VARA EMPRESARIAL (OU CÍVEL) DA COMARCA DE ___',
    casoHipotetico: 'Fornecedora possui duplicatas mercantis aceitas e protestadas no valor de R$ 120.000,00 contra sociedade empresária inadimplente.',
  },
  {
    titulo: 'Ação de Dissolução Parcial de Sociedade Limitada com Apuração de Haveres',
    fundamentoLegal: 'Arts. 599 a 609 do CPC c/c Arts. 1.029 e 1.031 do Código Civil',
    area: 'Direito Empresarial',
    assunto: 'Petições Iniciais',
    prazo: '60 dias após a notificação prévia de retirada na sociedade por prazo indeterminado (art. 1.029 CC)',
    competencia: 'Juízo Empresarial ou Cível da sede da sociedade',
    cabimento: 'Formalizar a saída de sócio (exercício do direito de retirada ou exclusão) e liquidar o valor real de suas quotas sociais.',
    tesesPrincipais: [
      'Data-base da resolução da sociedade (art. 605 CPC)',
      'Critério de apuração de haveres mediante balanço de determinação com avaliação de bens tangíveis e intangíveis a valor de saída (art. 606 CPC)',
    ],
    enderecamento: 'EXCELENTÍSSIMO SENHOR DOUTOR JUIZ DE DIREITO DA ___ VARA EMPRESARIAL DA COMARCA DE ___',
    casoHipotetico: 'Sócio minoritário notificou os demais sócios sobre sua retirada da sociedade limitada constituída por prazo indeterminado, mas os administradores recusaram-se a arquivar a alteração contratual e pagar seus haveres.',
  },
  {
    titulo: 'Ação Renovatória de Locação Empresarial com Pedido Fixatório',
    fundamentoLegal: 'Arts. 51 e 71 a 75 da Lei nº 8.245/1991 (Lei do Inquilinato)',
    area: 'Direito Empresarial',
    assunto: 'Petições Iniciais',
    prazo: 'Entre 1 ano e 6 meses antes do término do contrato em vigor (prazo decadencial — art. 51, § 5º, Lei 8.245/91)',
    competencia: 'Foro da situação do imóvel (art. 58, II, da Lei 8.245/91)',
    cabimento: 'Assegurar ao empresário locatário o direito à renovação compulsória do contrato de locação não residencial para proteção do ponto empresarial.',
    tesesPrincipais: [
      'Preenchimento cumulativo do art. 51 da Lei 8.245/91: contrato escrito por prazo determinado, soma ininterrupta mínima de 5 anos e exploração do mesmo ramo há pelo menos 3 anos',
      'Indicação do valor locativo proposto e prova de quitação dos aluguéis e tributos (art. 71)',
    ],
    enderecamento: 'EXCELENTÍSSIMO SENHOR DOUTOR JUIZ DE DIREITO DA ___ VARA CÍVEL DA COMARCA DE ___',
    casoHipotetico: 'Restaurante funciona há 6 anos no mesmo ponto comercial com contratos escritos sucessivos e faltando 8 meses para o término do contrato atual o locador exige aumento abusivo.',
  },
  {
    titulo: 'Petição Inicial de Pedido de Recuperação Judicial (Lei nº 11.101/05)',
    fundamentoLegal: 'Arts. 47, 48 e 51 da Lei nº 11.101/2005',
    area: 'Direito Empresarial',
    assunto: 'Petições Iniciais',
    prazo: 'Exercício regular das atividades empresariais há mais de 2 anos (art. 48)',
    competencia: 'Juízo do principal estabelecimento do devedor (art. 3º da Lei 11.101/2005)',
    cabimento: 'Viabilizar a superação da situação de crise econômico-financeira do devedor empresário, preservando a fonte produtora, o emprego e os interesses dos credores.',
    tesesPrincipais: [
      'Requisitos subjetivos do art. 48 (mais de 2 anos de atividade regular, não ser falido, não ter obtido recuperação há menos de 5 anos)',
      'Instrução documental completa do art. 51 (demonstrações contábeis, relação de credores, extratos bancários)',
      'Deferimento do processamento com suspensão das execuções por 180 dias (stay period — art. 6º, § 4º)',
    ],
    enderecamento: 'EXCELENTÍSSIMO SENHOR DOUTOR JUIZ DE DIREITO DA ___ VARA EMPRESARIAL DA COMARCA DE ___',
    casoHipotetico: 'Indústria em atividade regular há 9 anos enfrenta crise momentânea de liquidez e precisa suspender execuções individuais para apresentar plano de reestruturação aos credores.',
  },

  // ==================== TRIBUTÁRIO (4) ====================
  {
    titulo: 'Ação Anulatória de Débito Fiscal c/c Tutela de Urgência',
    fundamentoLegal: 'Art. 38 da Lei 6.830/80 c/c Art. 151, V, do CTN e Art. 300 CPC',
    area: 'Tributário',
    assunto: 'Petições Iniciais',
    prazo: '5 anos contados da constituição definitiva do crédito tributário (Decreto 20.910/32)',
    competencia: 'Vara da Fazenda Pública (tributo estadual/municipal) ou Vara Federal (tributo federal)',
    cabimento: 'Anular lançamento tributário ilegal ou inconstitucional com suspensão da exigibilidade do crédito.',
    tesesPrincipais: [
      'Tutela de urgência para suspensão da exigibilidade (art. 151, V, CTN) e emissão de Certidão Positiva com Efeitos de Negativa (art. 206 CTN)',
      'Violação aos princípios constitucionais tributários (anterioridade, legalidade estrita, imunidade)',
    ],
    enderecamento: 'EXCELENTÍSSIMO SENHOR DOUTOR JUIZ FEDERAL DA ___ VARA FEDERAL DA SEÇÃO JUDICIÁRIA DE ___',
    casoHipotetico: 'Receita Federal lavrou auto de infração exigindo imposto no mesmo exercício financeiro em que foi publicada a lei que majorou a alíquota, violando a anterioridade anual.',
  },
  {
    titulo: 'Embargos à Execução Fiscal (Lei nº 6.830/80)',
    fundamentoLegal: 'Art. 16 da Lei nº 6.830/1980 (LEF)',
    area: 'Tributário',
    assunto: 'Defesas & Respostas',
    prazo: '30 dias corridos contados do depósito, da juntada da prova da fiança/seguro-garantia ou da intimação da penhora (art. 16, I a III, LEF)',
    competencia: 'Distribuídos por dependência ao Juízo da Execução Fiscal',
    cabimento: 'Defesa ampla do contribuinte executado após garantido o juízo na execução fiscal.',
    tesesPrincipais: [
      'Nulidade da Certidão de Dívida Ativa (CDA) por ausência dos requisitos do art. 202 CTN',
      'Decadência tributária (art. 150, § 4º ou art. 173, I, CTN) ou prescrição (art. 174 CTN)',
      'Inconstitucionalidade ou ilegalidade do tributo cobrado + pedido de efeito suspensivo (art. 919, § 1º, CPC)',
    ],
    enderecamento: 'EXCELENTÍSSIMO SENHOR DOUTOR JUIZ DE DIREITO DA ___ VARA DE EXECUÇÕES FISCAIS DA COMARCA DE ___',
    casoHipotetico: 'Contribuinte teve bens penhorados em execução fiscal para cobrança de crédito tributário constituído há mais de 6 anos sem qualquer causa interruptiva da prescrição.',
  },
  {
    titulo: 'Exceção de Pré-Executividade em Execução Fiscal',
    fundamentoLegal: 'Súmula 393 do STJ c/c Art. 803 do CPC',
    area: 'Tributário',
    assunto: 'Defesas & Respostas',
    prazo: 'A qualquer tempo no curso da execução fiscal, independentemente de garantia do juízo ou penhora',
    competencia: 'Nos próprios autos da Execução Fiscal (petição incidental)',
    cabimento: 'Matérias de ordem pública cognoscíveis de oficio que não demandem dilação probatória (Súmula 393 STJ).',
    tesesPrincipais: [
      'Dispensa de garantia do juízo (não onera o patrimônio do executado)',
      'Prescrição intercorrente ou originária comprovada de plano, ilegitimidade passiva do sócio (Súmula 435 STJ) ou pagamento já efetuado',
    ],
    enderecamento: 'EXCELENTÍSSIMO SENHOR DOUTOR JUIZ DE DIREITO DA ___ VARA DE EXECUÇÕES FISCAIS DA COMARCA DE ___',
    casoHipotetico: 'Sócio sem poderes de gerência foi redirecionado no polo passivo de execução fiscal pelo simples inadimplemento do tributo pela empresa (contrariando a Súmula 430 STJ).',
  },
  {
    titulo: 'Ação de Repetição de Indébito Tributário',
    fundamentoLegal: 'Arts. 165 a 169 do Código Tributário Nacional (CTN)',
    area: 'Tributário',
    assunto: 'Petições Iniciais',
    prazo: '5 anos contados da data da extinção do crédito tributário pelo pagamento indevido (art. 168, I, CTN e LC 118/2005)',
    competencia: 'Vara da Fazenda Pública ou Vara Federal conforme o ente tributante',
    cabimento: 'Restituição total ou parcial de tributo pago indevidamente ou a maior que o devido.',
    tesesPrincipais: [
      'Comprovação documental do recolhimento indevido (DARF/guia paga)',
      'Incumbência do encargo financeiro nos tributos indiretos (art. 166 CTN e Súmula 546 STF)',
      'Atualização monetária pela taxa SELIC desde o pagamento indevido (Súmula 162 e 188 STJ)',
    ],
    enderecamento: 'EXCELENTÍSSIMO SENHOR DOUTOR JUIZ FEDERAL DA ___ VARA FEDERAL DA SEÇÃO JUDICIÁRIA DE ___',
    casoHipotetico: 'Empresa recolheu nos últimos 3 anos tributo estadual declarado inconstitucional pelo Supremo Tribunal Federal e pretende reaver os valores atualizados.',
  },
];

function montarModeloDemonstrativo(seed: PecaSeed): string {
  if (seed.modeloCustomizado) return seed.modeloCustomizado;
  return `${seed.enderecamento}

Processo nº: 0000000-00.2026.0.00.0000

QUALIFICAÇÃO COMPLETA DA PARTE REQUERENTE/RECORRENTE (nome, nacionalidade, estado civil, profissão, RG, CPF/CNPJ, endereço eletrônico e domicílio completo), por meio de seu advogado infra-assinado (procuração anexa, com escritório profissional no endereço completo onde recebe intimações), vem, respeitosamente, à presença de Vossa Excelência, tempestivamente, apresentar/propor

${seed.titulo.toUpperCase()}

com fundamento legal no ${seed.fundamentoLegal}, pelos fatos e fundamentos jurídicos a seguir expostos.

I. SÍNTESE DOS FATOS E TEMPESTIVIDADE
${seed.casoHipotetico}
Observa-se rigorosamente o prazo legal aplicável (${seed.prazo}), bem como a competência deste juízo (${seed.competencia}).

II. DO CABIMENTO E DAS PRELIMINARES
A presente medida é plenamente cabível, uma vez que ${seed.cabimento.toLowerCase()}

III. DO DIREITO E DAS TESES JURÍDICAS APLICÁVEIS
No mérito, assiste integral razão à parte postulante pelos seguintes fundamentos jurídicos consolidados na legislação e na jurisprudência dos Tribunais Superiores:
${seed.tesesPrincipais.map((t, i) => `${i + 1}. ${t};`).join('\n')}

IV. DOS REQUERIMENTOS E PEDIDOS FINAIS
Diante de todo o exposto, requer a Vossa Excelência:
a) O recebimento e processamento da presente peça, com a concessão da medida liminar/tutela de urgência pleiteada (quando aplicável);
b) A intimação/citação da parte contrária para manifestação no prazo legal;
c) Ao final, o acolhimento integral dos pedidos formulados, com a condenação nas verbas sucumbenciais cabíveis.

Termos em que,
Pede deferimento.

Local, data.

____________________________________
ADVOGADO(A) — OAB/UF nº ___`;
}

export const PECAS_PROCESSUAIS: PecaProcessual[] = SEEDS.map((seed, index) => ({
  id: `peca-${index + 1}`,
  numero: index + 1,
  titulo: seed.titulo,
  fundamentoLegal: seed.fundamentoLegal,
  area: seed.area,
  assunto: seed.assunto,
  gratuita: Boolean(seed.gratuita),
  prazo: seed.prazo,
  competencia: seed.competencia,
  cabimento: seed.cabimento,
  tesesPrincipais: seed.tesesPrincipais,
  estrutura4Etapas: {
    etapa1Enderecamento: seed.enderecamento,
    etapa2Preambulo: `Identificação completa das partes, qualificação do advogado (procuração), nome da peça (${seed.titulo}) e fundamento legal (${seed.fundamentoLegal}).`,
    etapa3FatosEDireito: `Exposição cronológica do caso, demonstração de cabimento/tempestividade (${seed.prazo}) e desenvolvimento das teses principais: ${seed.tesesPrincipais.join('; ')}.`,
    etapa4Pedidos: `Requerimento de medida liminar/tutela (se cabível), citação/intimação da parte contrária, procedência/provimento integral, provas, valor da causa e fechamento formal.`,
  },
  casoHipotetico: seed.casoHipotetico,
  modeloCompleto: montarModeloDemonstrativo(seed),
}));

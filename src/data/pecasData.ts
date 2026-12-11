export interface PecaProcessual {
  id: string;
  numero: number;
  titulo: string;
  fundamentoLegal: string;
  area:
    | 'Direito Penal'
    | 'Direito do Trabalho'
    | 'Processo Civil'
    | 'Direito Civil'
    | 'Constitucional'
    | 'Tributário'
    | 'Direito Empresarial';
  assunto:
    | 'Defesas & Respostas'
    | 'Petições Iniciais'
    | 'Recursos'
    | 'Remédios Constitucionais'
    | 'Ações Autônomas'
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

export const PECAS_PROCESSUAIS: PecaProcessual[] = [
  {
    id: 'resposta-acusacao',
    numero: 1,
    titulo: 'RESPOSTA À ACUSAÇÃO (ARTS. 396 E 396-A CPP)',
    fundamentoLegal: 'Arts. 396 e 396-A do Código de Processo Penal',
    area: 'Direito Penal',
    assunto: 'Defesas & Respostas',
    gratuita: true,
    prazo: '10 dias corridos (art. 396 do CPP, contados da citação pessoal — Súmula 710 STF)',
    competencia: 'Juízo Criminal da Vara Criminal ou Tribunal do Júri onde tramita a ação penal',
    cabimento:
      'Primeira manifestação defensiva escrita após o recebimento da denúncia ou queixa-crime e citação do acusado no procedimento comum ordinário ou sumário.',
    tesesPrincipais: [
      'Preliminares de nulidade processual (incompetência, ilegitimidade, cerceamento de defesa)',
      'Rejeição tardia da denúncia por ausência de justa causa (art. 395, III, CPP)',
      'Absolvição sumária (art. 397, I a IV, CPP): excludente de ilicitude, excludente de culpabilidade, atipicidade ou extinção da punibilidade',
      'Arrolamento de testemunhas (até 8 no rito ordinário; até 5 no rito sumário)',
    ],
    estrutura4Etapas: {
      etapa1Enderecamento:
        'EXCELENTÍSSIMO SENHOR DOUTOR JUIZ DE DIREITO DA ___ VARA CRIMINAL DA COMARCA DE ___ (ou Juiz Federal da ___ Vara Federal Criminal).',
      etapa2Preambulo:
        'Qualificação do acusado (já qualificado nos autos), por seu advogado infra-assinado (procuração anexa), vem, respeitosamente, à presença de Vossa Excelência, apresentar RESPOSTA À ACUSAÇÃO, com fulcro nos arts. 396 e 396-A do Código de Processo Penal.',
      etapa3FatosEDireito:
        'Síntese da imputação; Preliminares de nulidade (se houver); Mérito: demonstração de atipicidade, excludente de ilicitude/culpabilidade ou extinção da punibilidade para absolvição sumária (art. 397 CPP); Subsidiariamente, teses de desclassificação e afastamento de qualificadoras.',
      etapa4Pedidos:
        'a) Acolhimento das preliminares de nulidade; b) Absolvição sumária nos termos do art. 397 do CPP; c) Subsidiariamente, produção de provas e oitiva das testemunhas abaixo arroladas.',
    },
    casoHipotetico:
      'João foi denunciado pelo Ministério Público pela prática de furto simples (art. 155, caput, CP) após subtrair um pacote de alimentos avaliado em R$ 18,00 em um supermercado, sendo primário, sem antecedentes e tendo os bens integralmente restituídos no local. Citado pessoalmente na segunda-feira, procura você como advogado.',
    modeloCompleto: `EXCELENTÍSSIMO SENHOR DOUTOR JUIZ DE DIREITO DA ___ VARA CRIMINAL DA COMARCA DE ___

Processo nº: 0000000-00.2026.8.00.0000

JOÃO DA SILVA, já devidamente qualificado nos autos da ação penal em epígrafe, que lhe move o Ministério Público, vem, respeitosamente, à presença de Vossa Excelência, por meio de seu advogado infra-assinado (procuração anexa), apresentar, tempestivamente,

RESPOSTA À ACUSAÇÃO

com fundamento nos artigos 396 e 396-A do Código de Processo Penal, pelas razões de fato e de direito a seguir expostas.

I. DOS FATOS
O Acusado foi denunciado pela suposta prática do delito previsto no art. 155, caput, do Código Penal, em razão da subtração de gêneros alimentícios avaliados em R$ 18,00, integralmente restituídos à vítima no momento da abordagem. Recebida a denúncia, o Acusado foi regularmente citado, iniciando-se o prazo legal de 10 (dez) dias para a presente resposta.

II. DO DIREITO — DA ATIPICIDADE MATERIAL (PRINCÍPIO DA INSIGNIFICÂNCIA)
Embora a conduta se amolde formalmente ao tipo penal descrito no art. 155 do Código Penal, verifica-se a manifesta atipicidade material diante da incidência do princípio da insignificância, amplamente reconhecido pelo Supremo Tribunal Federal.
Estão presentes todos os vetores exigidos pela jurisprudência: (a) mínima ofensividade da conduta; (b) nenhuma periculosidade social da ação; (c) reduzidíssimo grau de reprovabilidade do comportamento; e (d) inexpressividade da lesão jurídica provocada (R$ 18,00, com restituição integral).
Impõe-se, portanto, a absolvição sumária do Acusado com fulcro no art. 397, inciso III, do Código de Processo Penal.

III. DOS PEDIDOS
Diante do exposto, requer a Vossa Excelência:
a) A ABSOLVIÇÃO SUMÁRIA do Acusado, nos termos do art. 397, inciso III, do Código de Processo Penal, diante da atipicidade material da conduta;
b) Subsidiariamente, caso não seja este o entendimento de Vossa Excelência, o prosseguimento do feito com a produção de todas as provas admitidas em direito, especialmente a oitiva das testemunhas abaixo arroladas.

Nestes termos,
Pede deferimento.

Local, data.

____________________________________
ADVOGADO(A) — OAB/UF nº ___

ROL DE TESTEMUNHAS:
1. Nome, qualificação e endereço completo.
2. Nome, qualificação e endereço completo.`,
  },
  {
    id: 'reclamacao-trabalhista',
    numero: 2,
    titulo: 'RECLAMAÇÃO TRABALHISTA (ART. 840, § 1º, CLT)',
    fundamentoLegal: 'Art. 840, § 1º, da CLT c/c Art. 319 do CPC',
    area: 'Direito do Trabalho',
    assunto: 'Petições Iniciais',
    gratuita: true,
    prazo: 'Prescrição bienal (2 anos após extinção do contrato) e quinquenal (5 anos anteriores ao ajuizamento) — Art. 7º, XXIX, CF',
    competencia: 'Vara do Trabalho do local da prestação dos serviços (art. 651 da CLT)',
    cabimento:
      'Ação judicial proposta pelo trabalhador para postular verbas rescisórias, horas extras, adicionais, reconhecimento de vínculo ou indenizações decorrentes da relação de trabalho.',
    tesesPrincipais: [
      'Concessão de Justiça Gratuita (art. 790, § 3º, CLT — salário igual ou inferior a 40% do teto do RGPS ou comprovação de insuficiência)',
      'Verbas rescisórias da dispensa sem justa causa (aviso prévio, 13º proporcional, férias + 1/3, multa de 40% do FGTS e guias CD/SD)',
      'Multa do art. 477, § 8º, da CLT (atraso superior a 10 dias na quitação rescisória)',
      'Horas extras habituais e reflexos + Honorários advocatícios sucumbenciais (art. 791-A da CLT — 5% a 15%)',
    ],
    estrutura4Etapas: {
      etapa1Enderecamento:
        'EXCELENTÍSSIMO SENHOR DOUTOR JUIZ DA ___ VARA DO TRABALHO DE ___ (local da prestação dos serviços).',
      etapa2Preambulo:
        'Qualificação completa do Reclamante (nome, nacionalidade, estado civil, profissão, RG, CPF, CTPS, PIS, endereço) propor RECLAMAÇÃO TRABALHISTA em face de Reclamada (razão social, CNPJ, endereço), pelo rito ordinário (acima de 40 salários mínimos) ou sumaríssimo.',
      etapa3FatosEDireito:
        'Contrato de trabalho (admissão, função, salário, dispensa); Justiça Gratuita; Tópicos individuais de cada verba com pedido líquido e valorado (art. 840, § 1º, CLT); Honorários sucumbenciais.',
      etapa4Pedidos:
        'Notificação da Reclamada; Procedência dos pedidos com valores liquidados; Justiça Gratuita; Honorários advocatícios de 15%; Valor da causa correspondente à soma dos pedidos.',
    },
    casoHipotetico:
      'Maria trabalhou como vendedora na Loja Alfa Ltda. de 10/01/2024 a 15/05/2026, recebendo R$ 2.200,00 mensais. Foi dispensada sem justa causa sem receber aviso prévio, férias vencidas + 1/3, 13º proporcional, multa de 40% do FGTS nem as guias para saque do FGTS e seguro-desemprego.',
    modeloCompleto: `EXCELENTÍSSIMO SENHOR DOUTOR JUIZ DA ___ VARA DO TRABALHO DE ___

MARIA OLIVEIRA, nacionalidade, estado civil, vendedora, portadora do RG nº ___, inscrita no CPF sob o nº ___, CTPS nº ___, PIS nº ___, residente e domiciliada na Rua ___, nº ___, Bairro ___, Cidade/UF, CEP ___, vem, respeitosamente, à presença de Vossa Excelência, por seu advogado infra-assinado (procuração anexa), propor a presente

RECLAMAÇÃO TRABALHISTA (RITO ORDINÁRIO)

em face de LOJA ALFA LTDA., pessoa jurídica de direito privado, inscrita no CNPJ sob o nº ___, com sede na Av. ___, nº ___, Bairro ___, Cidade/UF, CEP ___, pelos fatos e fundamentos jurídicos a seguir expostos.

I. DO CONTRATO DE TRABALHO
A Reclamante foi admitida pela Reclamada em 10/01/2024 para exercer a função de vendedora, mediante salário mensal de R$ 2.200,00. Em 15/05/2026, foi dispensada imotivadamente, sem o pagamento das verbas rescisórias devidas e sem a entrega das guias para saque do FGTS e habilitação no seguro-desemprego.

II. DA JUSTIÇA GRATUITA
A Reclamante encontra-se desempregada e percebia remuneração inferior a 40% do limite máximo dos benefícios do Regime Geral de Previdência Social, fazendo jus aos benefícios da justiça gratuita, nos termos do art. 790, § 3º, da CLT.

III. DAS VERBAS RESCISÓRIAS E MULTA DO ART. 477, § 8º, DA CLT
Dispensada sem justa causa, são devidas à Reclamante as seguintes parcelas rescisórias:
a) Aviso prévio indenizado (36 dias — Lei 12.506/2011): R$ 2.640,00;
b) Férias vencidas (2024/2025) + 1/3 constitucional: R$ 2.933,33;
c) Férias proporcionais (5/12) + 1/3 constitucional: R$ 1.222,22;
d) 13º salário proporcional (5/12): R$ 916,67;
e) Indenização compensatória de 40% sobre o FGTS: R$ 2.250,00;
f) Multa do art. 477, § 8º, da CLT pelo atraso na quitação rescisória: R$ 2.200,00.

IV. DOS HONORÁRIOS ADVOCATÍCIOS SUCUMBENCIAIS
Requer a condenação da Reclamada ao pagamento de honorários advocatícios sucumbenciais no importe de 15% sobre o valor que resultar da liquidação da sentença, nos termos do art. 791-A da CLT.

V. DOS PEDIDOS
Diante do exposto, requer a Vossa Excelência:
a) A notificação da Reclamada para comparecer à audiência e apresentar defesa, sob pena de revelia e confissão;
b) A concessão dos benefícios da justiça gratuita (art. 790, § 3º, da CLT);
c) A procedência total dos pedidos para condenar a Reclamada ao pagamento das verbas rescisórias e multas liquidadas acima, acrescidas de juros e correção monetária;
d) A obrigação de fazer consistente na entrega das guias TRCT e CD/SD para levantamento do FGTS e habilitação no seguro-desemprego, sob pena de indenização substitutiva;
e) A condenação em honorários sucumbenciais de 15% (art. 791-A da CLT).

Protesta provar o alegado por todos os meios de prova em direito admitidos.
Dá-se à causa o valor de R$ 14.354,53.

Nestes termos,
Pede deferimento.

Local, data.

____________________________________
ADVOGADO(A) — OAB/UF nº ___`,
  },
  {
    id: 'habeas-corpus-liminar',
    numero: 3,
    titulo: 'HABEAS CORPUS COM PEDIDO LIMINAR (ART. 5º, LXVIII, CF)',
    fundamentoLegal: 'Art. 5º, LXVIII, da CF/88 c/c Arts. 647 e 648 do CPP',
    area: 'Direito Penal',
    assunto: 'Remédios Constitucionais',
    gratuita: false,
    prazo: 'Não há prazo decadencial (pode ser impetrado a qualquer tempo enquanto perdurar o constrangimento ilegal)',
    competencia: 'Tribunal de Justiça (TJ) ou Tribunal Regional Federal (TRF) se a autoridade coatora for Juiz de 1º Grau',
    cabimento:
      'Sempre que alguém sofrer ou se achar ameaçado de sofrer violência ou coação em sua liberdade de locomoção, por ilegalidade ou abuso de poder (art. 648 CPP).',
    tesesPrincipais: [
      'Ausência dos requisitos da prisão preventiva (art. 312 do CPP) e suficiência de medidas cautelares diversas (art. 319 CPP)',
      'Excesso de prazo na formação da culpa',
      'Trancamento de inquérito policial ou ação penal por manifesta atipicidade ou extinção da punibilidade',
      'Fumus boni iuris e periculum in mora para concessão de liminar',
    ],
    estrutura4Etapas: {
      etapa1Enderecamento: 'EXCELENTÍSSIMO SENHOR DOUTOR DESEMBARGADOR PRESIDENTE DO TRIBUNAL DE JUSTIÇA DO ESTADO DE ___',
      etapa2Preambulo: 'Impetrante (Advogado) impetra HABEAS CORPUS COM PEDIDO LIMINAR em favor do Paciente, apontando como autoridade coatora o Juízo da ___ Vara Criminal.',
      etapa3FatosEDireito: 'Demonstração do constrangimento ilegal (art. 648 CPP), ilegalidade da prisão preventiva e requisitos da medida liminar.',
      etapa4Pedidos: 'Concessão da liminar com expedição de alvará de soltura e confirmação definitiva da ordem ao final.',
    },
    casoHipotetico: 'Caso prático exclusivo para assinantes Premium.',
    modeloCompleto: '',
  },
  {
    id: 'peticao-inicial-civel',
    numero: 4,
    titulo: 'PETIÇÃO INICIAL CÍVEL — INDENIZAÇÃO POR DANOS MORAIS E MATERIAIS',
    fundamentoLegal: 'Art. 319 do CPC c/c Arts. 186 e 927 do Código Civil',
    area: 'Processo Civil',
    assunto: 'Petições Iniciais',
    gratuita: false,
    prazo: 'Prescrição trienal para reparação civil (art. 206, § 3º, V, CC) ou quinquenal no CDC (art. 27 CDC)',
    competencia: 'Juízo Cível do domicílio do réu (regra geral, art. 46 CPC) ou do autor (relação de consumo, art. 101, I, CDC)',
    cabimento:
      'Ajuizamento de ação pelo procedimento comum visando tutela condenatória, declaratória ou constitutiva.',
    tesesPrincipais: [
      'Requisitos essenciais do art. 319 do CPC (endereçamento, qualificação, fatos, fundamentos, pedidos, valor da causa e opção pela audiência)',
      'Tutela provisória de urgência (art. 300 do CPC) quando houver probabilidade do direito e perigo de dano',
      'Responsabilidade civil objetiva (art. 14 CDC / art. 927, parágrafo único, CC) ou subjetiva (art. 186 CC)',
    ],
    estrutura4Etapas: {
      etapa1Enderecamento: 'EXCELENTÍSSIMO SENHOR DOUTOR JUIZ DE DIREITO DA ___ VARA CÍVEL DA COMARCA DE ___',
      etapa2Preambulo: 'Qualificação completa de Autor e Réu (com endereço eletrônico e CPF/CNPJ conforme art. 319, II, CPC).',
      etapa3FatosEDireito: 'Narrativa cronológica, nexo causal, dano material comprovado e dano moral in re ipsa ou demonstrado.',
      etapa4Pedidos: 'Citação do réu, tutela de urgência, procedência dos pedidos, custas e honorários (art. 85 CPC) e manifestação sobre audiência.',
    },
    casoHipotetico: 'Caso prático exclusivo para assinantes Premium.',
    modeloCompleto: '',
  },
  {
    id: 'contestacao-civel',
    numero: 5,
    titulo: 'CONTESTAÇÃO CÍVEL COM PRELIMINARES E MÉRITO (ART. 335 CPC)',
    fundamentoLegal: 'Arts. 335 a 342 do Código de Processo Civil',
    area: 'Processo Civil',
    assunto: 'Defesas & Respostas',
    gratuita: false,
    prazo: '15 dias úteis (art. 335 do CPC, contados da audiência de conciliação infrutífera ou da juntada do mandado)',
    competencia: 'Mesmo Juízo onde tramita a ação principal (prevenção)',
    cabimento:
      'Peça de defesa do réu no procedimento comum, concentrando todas as preliminares (art. 337 CPC) e matérias de mérito sob pena de preclusão.',
    tesesPrincipais: [
      'Preliminares do art. 337 do CPC (incompetência absoluta, inépcia da inicial, ilegitimidade, litispendência, coisa julgada)',
      'Prejudiciais de mérito: prescrição e decadência',
      'Mérito: excludentes de ilicitude, culpa exclusiva da vítima ou ausência de comprovação do dano',
    ],
    estrutura4Etapas: {
      etapa1Enderecamento: 'Juízo da causa (com número do processo em destaque).',
      etapa2Preambulo: 'Qualificação do Réu apresentando Contestação tempestiva nos termos do art. 335 do CPC.',
      etapa3FatosEDireito: 'Preliminares processuais (art. 337 CPC), prejudiciais de mérito e impugnação específica dos fatos (art. 341 CPC).',
      etapa4Pedidos: 'Acolhimento das preliminares com extinção sem mérito (art. 485 CPC) ou improcedência total (art. 487, I, CPC).',
    },
    casoHipotetico: 'Caso prático exclusivo para assinantes Premium.',
    modeloCompleto: '',
  },
  {
    id: 'apelacao-civel',
    numero: 6,
    titulo: 'RECURSO DE APELAÇÃO CÍVEL (ART. 1.009 CPC)',
    fundamentoLegal: 'Arts. 1.009 a 1.014 do Código de Processo Civil',
    area: 'Processo Civil',
    assunto: 'Recursos',
    gratuita: false,
    prazo: '15 dias úteis (art. 1.003, § 5º, do CPC)',
    competencia: 'Interposição ao Juízo de 1º Grau e razões endereçadas ao Tribunal de Justiça (TJ) ou TRF',
    cabimento:
      'Recurso cabível contra sentença (art. 203, § 1º, CPC) e decisões interlocutórias não agraváveis proferidas na fase de conhecimento.',
    tesesPrincipais: [
      'Peça de interposição (ao Juiz de Direito) + Peça de razões recursais (ao Tribunal)',
      'Efeito suspensivo automático (art. 1.012 CPC) ou pedido de concessão nas exceções do § 1º',
      'Preliminar de nulidade da sentença (error in procedendo) ou reforma integral (error in judicando)',
    ],
    estrutura4Etapas: {
      etapa1Enderecamento: 'Folha de rosto ao Juiz da Vara Cível + Razões ao Tribunal de Justiça / TRF.',
      etapa2Preambulo: 'Apelante interpõe Apelação com fundamento no art. 1.009 do CPC, comprovando preparo recursal.',
      etapa3FatosEDireito: 'Pressupostos de admissibilidade, síntese da sentença e razões de anulação ou reforma.',
      etapa4Pedidos: 'Conhecimento e provimento do recurso com inversão dos ônus sucumbenciais.',
    },
    casoHipotetico: 'Caso prático exclusivo para assinantes Premium.',
    modeloCompleto: '',
  },
  {
    id: 'mandado-seguranca-individual',
    numero: 7,
    titulo: 'MANDADO DE SEGURANÇA INDIVIDUAL COM LIMINAR (LEI 12.016/2009)',
    fundamentoLegal: 'Art. 5º, LXIX, da CF/88 c/c Lei nº 12.016/2009',
    area: 'Constitucional',
    assunto: 'Remédios Constitucionais',
    gratuita: false,
    prazo: '120 dias corridos da ciência do ato impugnado (prazo decadencial — art. 23 da Lei 12.016/2009)',
    competencia: 'Definida pela sede funcional da autoridade coatora (Justiça Estadual ou Federal)',
    cabimento:
      'Proteção de direito líquido e certo comprovado de plano por prova pré-constituída, não amparado por Habeas Corpus ou Habeas Data.',
    tesesPrincipais: [
      'Prova pré-constituída inequívoca (vedada dilação probatória)',
      'Indicação correta da Autoridade Coatora e da Pessoa Jurídica a que pertence',
      'Requisitos da liminar do art. 7º, III, da Lei 12.016/2009 (fundamento relevante e ineficácia da medida)',
    ],
    estrutura4Etapas: {
      etapa1Enderecamento: 'Juízo competente conforme hierarquia da autoridade coatora.',
      etapa2Preambulo: 'Impetrante impetra Mandado de Segurança em face de ato ilegal da Autoridade Coatora.',
      etapa3FatosEDireito: 'Demonstração do direito líquido e certo, ilegalidade do ato e requisitos da liminar.',
      etapa4Pedidos: 'Liminar imediata, notificação da autoridade (10 dias), ciência ao órgão de representação judicial e oitiva do MP.',
    },
    casoHipotetico: 'Caso prático exclusivo para assinantes Premium.',
    modeloCompleto: '',
  },
  {
    id: 'recurso-ordinario-trabalhista',
    numero: 8,
    titulo: 'RECURSO ORDINÁRIO TRABALHISTA (ART. 895, I, CLT)',
    fundamentoLegal: 'Art. 895, inciso I, da Consolidação das Leis do Trabalho',
    area: 'Direito do Trabalho',
    assunto: 'Recursos',
    gratuita: false,
    prazo: '8 dias úteis (art. 6º da Lei 5.584/70 c/c art. 775 da CLT)',
    competencia: 'Interposição ao Juiz da Vara do Trabalho e razões ao Tribunal Regional do Trabalho (TRT)',
    cabimento:
      'Recurso cabível contra decisões definitivas ou terminativas das Varas do Trabalho.',
    tesesPrincipais: [
      'Pressupostos extrínsecos: tempestividade (8 dias úteis), custas processuais (2%) e depósito recursal (quando empregador)',
      'Preliminar de cerceamento de defesa por indeferimento de prova testemunhal',
      'Reforma do mérito quanto a horas extras, vínculo empregatício ou rescisão indireta',
    ],
    estrutura4Etapas: {
      etapa1Enderecamento: 'Folha de interposição à Vara do Trabalho + Razões ao TRT.',
      etapa2Preambulo: 'Recorrente interpõe Recurso Ordinário com fulcro no art. 895, I, da CLT.',
      etapa3FatosEDireito: 'Preenchimento dos pressupostos recursais e razões de reforma da sentença.',
      etapa4Pedidos: 'Conhecimento e provimento do Recurso Ordinário para reformar a sentença.',
    },
    casoHipotetico: 'Caso prático exclusivo para assinantes Premium.',
    modeloCompleto: '',
  },
  {
    id: 'acao-anulatoria-debito-fiscal',
    numero: 9,
    titulo: 'AÇÃO ANULATÓRIA DE DÉBITO FISCAL COM TUTELA DE URGÊNCIA',
    fundamentoLegal: 'Art. 38 da Lei 6.830/80 c/c Art. 151, V, do CTN e Art. 300 CPC',
    area: 'Tributário',
    assunto: 'Petições Iniciais',
    gratuita: false,
    prazo: '5 anos contados da constituição definitiva do crédito tributário (Decreto 20.910/32)',
    competencia: 'Vara da Fazenda Pública (tributo estadual/municipal) ou Vara Federal (tributo federal)',
    cabimento:
      'Desconstituir lançamento tributário ilegal ou inconstitucional antes do ajuizamento da execução fiscal (ou sem penhora).',
    tesesPrincipais: [
      'Suspensão da exigibilidade do crédito tributário pelo depósito integral (art. 151, II, CTN) ou tutela provisória (art. 151, V, CTN)',
      'Violação aos princípios constitucionais tributários (legalidade, anterioridade, irretroatividade, imunidade)',
      'Decadência (art. 150, § 4º ou art. 173, I, CTN) ou prescrição tributária (art. 174 CTN)',
    ],
    estrutura4Etapas: {
      etapa1Enderecamento: 'Juízo da Vara da Fazenda Pública ou Vara Federal.',
      etapa2Preambulo: 'Contribuinte propõe Ação Anulatória em face da Fazenda Pública.',
      etapa3FatosEDireito: 'Nulidade do auto de infração/lançamento e tutela para suspensão da exigibilidade (art. 151, V, CTN).',
      etapa4Pedidos: 'Concessão da tutela de urgência, expedição de CPD-EN (art. 206 CTN) e anulação definitiva do lançamento.',
    },
    casoHipotetico: 'Caso prático exclusivo para assinantes Premium.',
    modeloCompleto: '',
  },
  {
    id: 'embargos-execucao-civel',
    numero: 10,
    titulo: 'EMBARGOS À EXECUÇÃO DE TÍTULO EXTRAJUDICIAL (ART. 914 CPC)',
    fundamentoLegal: 'Arts. 914 a 920 do Código de Processo Civil',
    area: 'Direito Civil',
    assunto: 'Execução & Cumprimento',
    gratuita: false,
    prazo: '15 dias úteis contados da juntada do mandado de citação cumprido (art. 915 do CPC)',
    competencia: 'Distribuídos por dependência ao Juízo da Execução (art. 914, § 1º, CPC)',
    cabimento:
      'Defesa do executado em execução fundada em título executivo extrajudicial, independentemente de penhora, depósito ou caução.',
    tesesPrincipais: [
      'Inexequibilidade do título ou inexigibilidade da obrigação (art. 917, I, CPC)',
      'Excesso de execução com apresentação de memória de cálculo (art. 917, § 3º, CPC)',
      'Efeito suspensivo excepcional (art. 919, § 1º, CPC — probabilidade do direito + dano grave + garantia do juízo)',
    ],
    estrutura4Etapas: {
      etapa1Enderecamento: 'Juízo da Vara Cível (distribuição por dependência à Execução).',
      etapa2Preambulo: 'Embargante opõe Embargos à Execução em face do Embargado (art. 914 CPC).',
      etapa3FatosEDireito: 'Nulidade do título, excesso de execução e requisitos para atribuição de efeito suspensivo.',
      etapa4Pedidos: 'Recebimento com efeito suspensivo e extinção da execução ou decote do excesso.',
    },
    casoHipotetico: 'Caso prático exclusivo para assinantes Premium.',
    modeloCompleto: '',
  },
  {
    id: 'pedido-falencia-impontualidade',
    numero: 11,
    titulo: 'PEDIDO DE FALÊNCIA POR IMPONTUALIDADE INJUSTIFICADA (LEI 11.101/2005)',
    fundamentoLegal: 'Art. 94, inciso I, da Lei nº 11.101/2005',
    area: 'Direito Empresarial',
    assunto: 'Petições Iniciais',
    gratuita: false,
    prazo: 'Título executivo protestado para fim falimentar com dívida superior a 40 salários mínimos',
    competencia: 'Juízo do principal estabelecimento do devedor (art. 3º da Lei 11.101/2005)',
    cabimento:
      'Requerimento de decretação da falência de empresário ou sociedade empresária que, sem relevante razão de direito, não paga no vencimento obrigação líquida materializada em título executivo protestado acima de 40 salários mínimos.',
    tesesPrincipais: [
      'Comprovação da qualidade de empresário regular (certidão da Junta Comercial)',
      'Título executivo líquido, certo e exigível superior a 40 salários mínimos na data do pedido',
      'Protesto especial para fins falimentares (art. 94, § 3º, Lei 11.101/2005 e Súmula 361 STJ)',
    ],
    estrutura4Etapas: {
      etapa1Enderecamento: 'Juízo Cível / Empresarial da Comarca do principal estabelecimento do devedor.',
      etapa2Preambulo: 'Credor requer a decretação da falência da Sociedade Empresária Devedora (art. 94, I, Lei 11.101/05).',
      etapa3FatosEDireito: 'Demonstração do crédito > 40 SM, inadimplemento e instrumento de protesto.',
      etapa4Pedidos: 'Citação do devedor para contestar ou efetuar depósito elisivo em 10 dias (art. 98), sob pena de decretação da falência.',
    },
    casoHipotetico: 'Caso prático exclusivo para assinantes Premium.',
    modeloCompleto: '',
  },
  {
    id: 'apelacao-criminal',
    numero: 12,
    titulo: 'APELAÇÃO CRIMINAL (ART. 593, I, CPP)',
    fundamentoLegal: 'Art. 593, inciso I, do Código de Processo Penal',
    area: 'Direito Penal',
    assunto: 'Recursos',
    gratuita: false,
    prazo: '5 dias corridos para interposição + 8 dias corridos para apresentação das razões (arts. 593 e 600 CPP)',
    competencia: 'Interposição ao Juiz da Vara Criminal e razões ao Tribunal de Justiça (TJ) ou TRF',
    cabimento:
      'Recurso cabível contra sentença definitiva de condenação ou absolvição proferida por juiz singular.',
    tesesPrincipais: [
      'Preliminares de nulidade processual (art. 564 CPP)',
      'Absolvição por insuficiência probatória (in dubio pro reo — art. 386, VII, CPP)',
      'Subsidiariamente: redução da pena-base (art. 59 CP), reconhecimento de atenuantes, fixação de regime aberto e substituição por restritivas de direitos (art. 44 CP)',
    ],
    estrutura4Etapas: {
      etapa1Enderecamento: 'Petição de interposição ao Juiz de Direito + Razões ao Tribunal de Justiça / TRF.',
      etapa2Preambulo: 'Apelante interpõe Apelação Criminal com fundamento no art. 593, I, do CPP.',
      etapa3FatosEDireito: 'Preliminares, teses absolutórias (art. 386 CPP) e teses subsidiárias de dosimetria da pena.',
      etapa4Pedidos: 'Conhecimento e provimento para absolver o Apelante ou, subsidiariamente, reduzir a pena e abrandar o regime.',
    },
    casoHipotetico: 'Caso prático exclusivo para assinantes Premium.',
    modeloCompleto: '',
  },
];

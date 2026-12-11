import { GoogleGenAI } from '@google/genai';
import { initializeApp, cert, getApps } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import fs from 'fs';

const serviceAccount = JSON.parse(fs.readFileSync('./firebase-key.json', 'utf8'));
if (getApps().length === 0) {
  initializeApp({
    credential: cert(serviceAccount),
  });
}
const db = getFirestore();
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const MATRIZ_DISCIPLINAS = {
  'Ética': ['Prerrogativas do Advogado', 'Incompatibilidades e Impedimentos', 'Honorários Advocatícios', 'Sociedade de Advogados', 'Infrações e Sanções Disciplinares', 'Publicidade Profissional', 'Deveres do Advogado e Ética'],
  'Constitucional': ['Direitos e Garantias Fundamentais', 'Controle de Constitucionalidade', 'Organização do Estado e Repartição de Competências', 'Poder Legislativo e Processo Legislativo', 'Poder Executivo', 'Poder Judiciário e Funções Essenciais', 'Remédios Constitucionais'],
  'Civil': ['Parte Geral e Negócio Jurídico', 'Obrigações e Contratos', 'Responsabilidade Civil', 'Direito das Coisas e Posse', 'Direito de Família', 'Direito das Sucessões', 'Prescrição e Decadência'],
  'Proc. Civil': ['Normas Fundamentais e Jurisdição', 'Competência e Sujeitos do Processo', 'Tutelas Provisórias', 'Procedimento Comum e Petição Inicial', 'Provas e Sentença', 'Recursos no CPC', 'Cumprimento de Sentença e Execução'],
  'Penal': ['Aplicação da Lei Penal e Teoria do Crime', 'Ilicitude e Culpabilidade', 'Concurso de Pessoas e Concurso de Crimes', 'Penas e Extinção da Punibilidade', 'Crimes contra a Pessoa', 'Crimes contra o Patrimônio', 'Crimes contra a Administração Pública'],
  'Proc. Penal': ['Inquérito Policial e Ação Penal', 'Competência e Provas no Processo Penal', 'Prisão, Medidas Cautelares e Liberdade Provisória', 'Procedimentos Comum e Júri', 'Nulidades Processuais', 'Recursos em Processo Penal', 'Habeas Corpus e Revisão Criminal'],
  'LEP': ['Objeto e Aplicação da Lei de Execução Penal', 'Classificação e Direitos do Preso', 'Trabalho Interno e Externo', 'Deveres, Faltas Disciplinares e Sanções', 'Regimes de Cumprimento e Progressão', 'Remição e Detração', 'Livramento Condicional e Saída Temporária'],
  'Trabalho': ['Relação de Emprego e Contrato de Trabalho', 'Jornada de Trabalho e Intervalos', 'Férias e 13º Salário', 'Remuneração e Salário', 'Alteração, Suspensão e Interrupção do Contrato', 'Extinção do Contrato e Verbas Rescisórias', 'Estabilidade e Direito Coletivo do Trabalho'],
  'Proc. Trabalho': ['Organização e Competência da Justiça do Trabalho', 'Atos, Prazos e Nulidades Trabalhistas', 'Audiência Trabalhista e Provas', 'Dissídios Individuais e Procedimentos', 'Recursos Trabalhistas', 'Execução Trabalhista', 'Ações Especiais Trabalhistas'],
  'Administrativo': ['Princípios e Organização Administrativa', 'Atos Administrativos', 'Poderes da Administração Pública', 'Agentes Públicos', 'Licitações e Contratos (Lei 14.133/2021)', 'Serviços Públicos e Responsabilidade Civil do Estado', 'Improbidade Administrativa e Intervenção na Propriedade'],
  'Tributário': ['Sistema Tributário Nacional e Princípios', 'Imunidades Tributárias', 'Competência Tributária e Espécies de Tributos', 'Obrigação Tributária e Responsabilidade', 'Crédito Tributário, Suspensão e Extinção', 'Administração Tributária e Garantias', 'Impostos em Espécie (União, Estados e Municípios)'],
  'Empresarial': ['Teoria Geral da Empresa e Empresário', 'Sociedades Limitadas e Anônimas', 'Títulos de Crédito', 'Contratos Empresariais', 'Propriedade Industrial', 'Recuperação Judicial e Falência', 'Direito Societário e Governança'],
  'Ambiental': ['Princípios do Direito Ambiental e CF/88', 'Política Nacional do Meio Ambiente (PNMA)', 'Licenciamento Ambiental', 'Sistema Nacional de Unidades de Conservação (SNUC)', 'Código Florestal e Áreas de Preservação', 'Responsabilidade Civil, Administrativa e Penal Ambiental', 'Recursos Hídricos e Resíduos Sólidos'],
  'Internacional': ['Fontes e Sujeitos do Direito Internacional Público', 'Tratados Internacionais e Incorporação no Brasil', 'Nacionalidade e Condição Jurídica do Estrangeiro (Lei de Migração)', 'Imunidades de Jurisdição e Execução', 'Direito Internacional Privado e Regras de Conexão (LINDB)', 'Homologação de Sentença Estrangeira e Cooperação Jurídica', 'Solução Pacífica de Controvérsias'],
  'Dir. Humanos': ['Teoria Geral e Gerações de Direitos Humanos', 'Sistema Global (ONU) e Declaração Universal', 'Sistema Interamericano (Pacto de San José da Costa Rica)', 'Corte Interamericana de Direitos Humanos', 'Incorporação de Tratados de Direitos Humanos (EC 45/2004)', 'Grupos Vulneráveis e Igualdade Racial/Gênero', 'Direitos Humanos na Constituição de 1988'],
  'Consumidor': ['Relação de Consumo e Princípios do CDC', 'Direitos Básicos do Consumidor', 'Responsabilidade pelo Fato e pelo Vício do Produto/Serviço', 'Desconsideração da Personalidade Jurídica no CDC', 'Práticas Comerciais e Publicidade', 'Proteção Contratual e Cláusulas Abusivas', 'Defesa do Consumidor em Juízo'],
  'ECA': ['Princípios e Direitos Fundamentais da Criança e do Adolescente', 'Prevenção e Autorização para Viajar', 'Família Natural, Família Extensa e Adoção', 'Medidas de Proteção e Conselho Tutelar', 'Prática de Ato Infracional e Garantias Processuais', 'Medidas Socioeducativas', 'Crimes e Infrações Administrativas no ECA'],
  'Previdenciário': ['Princípios da Seguridade Social', 'Beneficiários do RGPS (Segurados e Dependentes)', 'Carência e Manutenção da Qualidade de Segurado', 'Aposentadorias e Reforma da Previdência (EC 103/2019)', 'Auxílio por Incapacidade, Auxílio-Acidente e Salário-Maternidade', 'Pensão por Morte e Auxílio-Reclusão', 'Benefício de Prestação Continuada (BPC/LOAS) e Custeio'],
  'Financeiro': ['Atividade Financeira do Estado e Competência Legislativa', 'Orçamento Público e Princípios Orçamentários', 'Leis Orçamentárias (PPA, LDO e LOA)', 'Receitas e Despesas Públicas', 'Crédito Público e Dívida Pública', 'Lei de Responsabilidade Fiscal (LC 101/2000)', 'Fiscalização e Controle Interno e Externo (Tribunais de Contas)'],
  'Eleitoral': ['Direitos Políticos na Constituição Federal', 'Organização da Justiça Eleitoral e Ministério Público Eleitoral', 'Alistamento Eleitoral e Domicílio', 'Elegibilidade e Inelegibilidades (LC 64/90)', 'Partidos Políticos e Federações Partidárias', 'Registro de Candidatura e Propaganda Eleitoral', 'Ações Eleitorais e Crimes Eleitorais'],
  'Filosofia': ['Filosofia Antiga (Platão e Aristóteles - Justiça e Lei)', 'Jusnaturalismo Clássico e Moderno', 'Positivismo Jurídico (Hans Kelsen e Herbert Hart)', 'Pós-Positivismo e Neoconstitucionalismo (Ronald Dworkin e Robert Alexy)', 'Teoria da Justiça (John Rawls)', 'Hermenêutica Jurídica e Argumentação (Chaïm Perelman)', 'Ética, Moral e Direito (Immanuel Kant e Norberto Bobbio)']
};

const METAS_ESPECIFICAS = {
  Filosofia: 100,
  Penal: 300,
  Constitucional: 300,
  'Proc. Penal': 300,
  'Proc. Civil': 300,
  LEP: 300,
  ECA: 300,
  'Proc. Trabalho': 300,
  Trabalho: 300,
  Consumidor: 300,
};
const getMetaDisciplina = (disciplina) => METAS_ESPECIFICAS[disciplina] || 200;
const TAMANHO_LOTE = 10;

function normalizarTexto(txt) {
  return txt
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function isDuplicada(novoEnunciado, listaExistente) {
  const normNovo = normalizarTexto(novoEnunciado);
  const palavrasNovo = new Set(normNovo.split(' ').filter((w) => w.length > 4));
  if (palavrasNovo.size === 0) return true;

  for (const existente of listaExistente) {
    const normEx = normalizarTexto(existente.enunciado);
    if (normNovo === normEx) return true;
    const palavrasEx = new Set(normEx.split(' ').filter((w) => w.length > 4));
    let intersecao = 0;
    for (const p of palavrasNovo) {
      if (palavrasEx.has(p)) intersecao++;
    }
    const taxaSimilaridade = intersecao / Math.min(palavrasNovo.size, palavrasEx.size);
    if (taxaSimilaridade >= 0.72) return true;
  }
  return false;
}

async function gerarLoteQuestoes(disciplina, temasPermitidos, exemplosExistentes, quantidade) {
  const resumosAnteriores = exemplosExistentes
    .slice(-15)
    .map((q) => `- [${q.tema}] ${q.enunciado.slice(0, 95)}...`)
    .join('\n');

  const prompt = `Você é uma banca examinadora jurídica especialista no Exame de Ordem (OAB/FGV) e concursos jurídicos brasileiros.
Gere exatamente ${quantidade} questões inéditas de múltipla escolha EXCLUSIVAMENTE sobre a disciplina "${disciplina}".

REGRAS OBRIGATÓRIAS DE AUDITORIA:
1. O campo "disciplina" DEVE ser exatamente "${disciplina}".
2. O campo "tema" DEVE ser escolhido estritamente desta lista: ${JSON.stringify(temasPermitidos)}.
3. NÃO gere questões de outras disciplinas.
4. NÃO repita casos práticos nem artigos já cobrados nestas questões anteriores:
${resumosAnteriores || '(Nenhuma ainda)'}
5. Distribua equilibradamente o campo "dificuldade" entre "Fácil", "Médio" e "Difícil" (variando a complexidade doutrinária, jurisprudencial e de pegadinhas FGV).
6. Cada questão deve ter:
   - "disciplina": "${disciplina}"
   - "tema": string (da lista permitida)
   - "dificuldade": "Fácil" | "Médio" | "Difícil"
   - "banca": "FGV - OAB"
   - "ano": 2025 ou 2026
   - "enunciado": caso prático completo e claro no estilo OAB
   - "alternativas": array com EXATAMENTE 4 strings (sem prefixo A), B), C), D))
   - "correta": número inteiro 0, 1, 2 ou 3
   - "fundamentacao": explicação jurídica citando o artigo exato de lei, súmula ou Constituição.

Retorne APENAS um JSON válido no formato: { "questoes": [ ... ] }`;

  const modelos = ['gemini-3-flash-preview', 'gemini-3.5-flash-lite', 'gemini-3.8-flash'];
  let response;

  for (let tentativa = 1; tentativa <= 6; tentativa++) {
    const modeloAtual = modelos[(tentativa - 1) % modelos.length];
    try {
      response = await ai.models.generateContent({
        model: modeloAtual,
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          temperature: 0.85,
        },
      });
      if (response && response.text) break;
    } catch (e) {
      if (tentativa === 6) throw e;
      const espera = Math.min(tentativa * 3000, 10000);
      console.log(`   ⏳ Modelo ${modeloAtual} ocupado (${tentativa}/6), alternando em ${espera / 1000}s...`);
      await new Promise((r) => setTimeout(r, espera));
    }
  }

  const parsed = JSON.parse(response.text);
  return Array.isArray(parsed.questoes) ? parsed.questoes : [];
}

async function executarAuditoriaEGeracao() {
  console.log('=== INICIANDO AUDITORIA E GERAÇÃO DO BANCO APROVA DIREITO (20x200 + Filosofia 100 = 4.100) ===\n');
  let totalGeralGravado = 0;
  let totalRejeitadoAuditoria = 0;

  for (const [disciplina, temasPermitidos] of Object.entries(MATRIZ_DISCIPLINAS)) {
    const metaAtual = getMetaDisciplina(disciplina);
    const snapExistente = await db.collection('questions').where('disciplina', '==', disciplina).get();
    const aceitas = snapExistente.docs.map((d) => d.data());

    console.log(`\n📚 Disciplina: ${disciplina} | Já existentes no banco: ${aceitas.length}/${metaAtual}`);

    let tentativasFalhas = 0;

    while (aceitas.length < metaAtual && tentativasFalhas < 15) {
      const faltam = metaAtual - aceitas.length;
      const pedir = Math.min(TAMANHO_LOTE, faltam + 1);

      try {
        const candidatas = await gerarLoteQuestoes(disciplina, temasPermitidos, aceitas, pedir);
        const batch = db.batch();
        let gravadasNoLote = 0;

        for (const q of candidatas) {
          if (aceitas.length >= metaAtual) break;

          const disciplinaOk = q.disciplina === disciplina;
          const temaOk = temasPermitidos.includes(q.tema);
          const estruturaOk =
            typeof q.enunciado === 'string' &&
            q.enunciado.length > 40 &&
            Array.isArray(q.alternativas) &&
            q.alternativas.length === 4 &&
            [0, 1, 2, 3].includes(q.correta) &&
            typeof q.fundamentacao === 'string' &&
            q.fundamentacao.length > 15;
          const duplicada = isDuplicada(q.enunciado || '', aceitas);

          if (!disciplinaOk || !temaOk || !estruturaOk || duplicada) {
            totalRejeitadoAuditoria++;
            continue;
          }

          const registroFinal = {
            disciplina,
            tema: q.tema,
            assunto: q.tema,
            dificuldade: ['Fácil', 'Médio', 'Difícil'].includes(q.dificuldade) ? q.dificuldade : 'Médio',
            banca: q.banca || 'FGV - OAB',
            ano: q.ano || 2025,
            enunciado: q.enunciado.trim(),
            alternativas: q.alternativas.map((a) => String(a).trim()),
            correta: q.correta,
            fundamentacao: q.fundamentacao.trim(),
            auditado: true,
            criadoEm: new Date().toISOString(),
          };

          const docRef = db.collection('questions').doc();
          batch.set(docRef, registroFinal);
          aceitas.push(registroFinal);
          gravadasNoLote++;
          totalGeralGravado++;
        }

        if (gravadasNoLote > 0) {
          await batch.commit();
          console.log(`   ✅ +${gravadasNoLote} aprovadas e salvas | Progresso ${disciplina}: ${aceitas.length}/${metaAtual}`);
        } else {
          tentativasFalhas++;
        }

        await new Promise((r) => setTimeout(r, 1500));
      } catch (err) {
        tentativasFalhas++;
        console.error(`   ⚠️ Aviso no lote de ${disciplina}:`, err.message);
        await new Promise((r) => setTimeout(r, 4000));
      }
    }
  }

  console.log('\n==============================================================');
  console.log(`🎉 AUDITORIA CONCLUÍDA! Novas questões salvas: ${totalGeralGravado}`);
  console.log(`🛡️ Questões bloqueadas pela auditoria (repetidas/fora de tema): ${totalRejeitadoAuditoria}`);
  console.log('==============================================================');
}

executarAuditoriaEGeracao();

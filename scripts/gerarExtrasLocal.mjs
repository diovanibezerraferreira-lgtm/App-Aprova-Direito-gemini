import fs from 'fs';

const GROQ_KEY = process.env.GROQ_API_KEY?.trim();
const NVIDIA_KEY = process.env.NVIDIA_API_KEY?.trim();
const ARQUIVO = 'public/questoes-extras.json';
const META_POR_MATERIA = 300;
const DISCIPLINAS = [
  'Penal',
  'Constitucional',
  'Proc. Penal',
  'Proc. Civil',
  'LEP',
  'ECA',
  'Proc. Trabalho',
  'Trabalho',
  'Consumidor',
];

let banco = [];
if (fs.existsSync(ARQUIVO)) {
  try {
    banco = JSON.parse(fs.readFileSync(ARQUIVO, 'utf8'));
  } catch {
    banco = [];
  }
}

const vistos = new Set(banco.map((q) => q.enunciado?.trim().toLowerCase()));

async function listarModelosRapidos(baseUrl, key, filtrosPreferidos) {
  try {
    const res = await fetch(`${baseUrl}/models`, {
      headers: { Authorization: `Bearer ${key}` },
      signal: AbortSignal.timeout(15000),
    });
    const data = await res.json();
    const ids = (data.data || []).map((m) => m.id);
    const validos = ids.filter(
      (id) =>
        /nemotron|llama|qwen|gpt-oss|mistral|gemma/i.test(id) &&
        !/embed|guard|reward|vision|whisper|tts|audio|parse|ocr|flux|sdxl|cosmos|rerank|ultra|405b|340b|235b|120b-a12b/i.test(id)
    );
    const ordenados = [];
    for (const f of filtrosPreferidos) {
      for (const id of validos) {
        if (id.toLowerCase().includes(f.toLowerCase()) && !ordenados.includes(id)) {
          ordenados.push(id);
        }
      }
    }
    return ordenados.slice(0, 3);
  } catch {
    return [];
  }
}

const PROVEDORES = [];

if (GROQ_KEY) {
  const modelosGroq = await listarModelosRapidos(
    'https://api.groq.com/openai/v1',
    GROQ_KEY,
    ['qwen3.8-27b', 'gpt-oss-120b', 'qwen', 'llama']
  );
  console.log('🟠 Modelos rápidos Groq:', modelosGroq);
  for (const m of modelosGroq) {
    PROVEDORES.push({
      nome: `Groq/${m}`,
      url: 'https://api.groq.com/openai/v1/chat/completions',
      key: GROQ_KEY,
      model: m,
      jsonFormat: true,
    });
  }
}

if (NVIDIA_KEY) {
  const modelosNvidia = await listarModelosRapidos(
    'https://integrate.api.nvidia.com/v1',
    NVIDIA_KEY,
    ['nemotron-nano', 'llama-3.1-8b', 'llama-3.2', 'qwen2.5-32b', 'qwen2.5-14b', 'mistral-small']
  );
  console.log('🟢 Modelos rápidos NVIDIA:', modelosNvidia);
  for (const m of modelosNvidia) {
    PROVEDORES.push({
      nome: `NVIDIA/${m}`,
      url: 'https://integrate.api.nvidia.com/v1/chat/completions',
      key: NVIDIA_KEY,
      model: m,
      jsonFormat: false,
    });
  }
}

let indice = 0;

function extrairJSON(texto) {
  const limpo = texto.replace(/```json|```/gi, '').trim();
  let inicio = limpo.indexOf('{');
  while (inicio !== -1) {
    let fim = limpo.lastIndexOf('}');
    while (fim > inicio) {
      const trecho = limpo.slice(inicio, fim + 1);
      try {
        const obj = JSON.parse(trecho);
        if (obj && Array.isArray(obj.questoes)) return obj;
      } catch {}
      fim = limpo.lastIndexOf('}', fim - 1);
    }
    inicio = limpo.indexOf('{', inicio + 1);
  }
  throw new Error('JSON não encontrado na resposta');
}

async function chamarIA(prompt) {
  const p = PROVEDORES[indice % PROVEDORES.length];
  const body = {
    model: p.model,
    temperature: 0.6,
    max_tokens: 3500,
    messages: [
      {
        role: 'system',
        content:
          'Você é um examinador da banca FGV para o Exame da OAB. Responda SOMENTE com JSON válido no formato {"questoes": [...]}.',
      },
      { role: 'user', content: prompt },
    ],
  };
  if (p.jsonFormat) body.response_format = { type: 'json_object' };

  const res = await fetch(p.url, {
    method: 'POST',
    signal: AbortSignal.timeout(45000),
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${p.key}`,
    },
    body: JSON.stringify(body),
  });

  const data = await res.json();
  if (!res.ok) {
    indice++;
    throw new Error(`[${p.nome}] ${data?.detail || data?.error?.message || res.status}`);
  }

  const conteudo = data.choices?.[0]?.message?.content || '{"questoes":[]}';
  const parsed = extrairJSON(conteudo);
  indice++;
  return { questoes: parsed.questoes || [], provedor: p.nome };
}

for (const disc of DISCIPLINAS) {
  let atuais = banco.filter((q) => q.disciplina === disc);
  console.log(`\n📚 ${disc}: ${atuais.length}/${META_POR_MATERIA}`);

  while (atuais.length < META_POR_MATERIA) {
    const faltam = Math.min(5, META_POR_MATERIA - atuais.length);
    const prompt = `Gere ${faltam} questões inéditas estilo Exame da OAB (FGV) sobre Direito ${disc}, com casos práticos realistas da legislação brasileira vigente, equilibradas entre Fácil, Médio e Difícil.
Retorne APENAS JSON:
{
  "questoes": [
    {
      "disciplina": "${disc}",
      "dificuldade": "Fácil" | "Médio" | "Difícil",
      "enunciado": "Caso prático...",
      "alternativas": ["A) ...", "B) ...", "C) ...", "D) ..."],
      "correta": 0,
      "explicacao": "Fundamentação jurídica citando artigos de lei e súmulas."
    }
  ]
}`;

    try {
      const { questoes, provedor } = await chamarIA(prompt);
      let salvas = 0;
      for (const q of questoes) {
        const chave = q.enunciado?.trim().toLowerCase();
        if (chave && !vistos.has(chave) && Array.isArray(q.alternativas) && q.alternativas.length === 4) {
          vistos.add(chave);
          banco.push({
            id: `extra_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
            disciplina: disc,
            dificuldade: q.dificuldade || 'Médio',
            enunciado: q.enunciado.trim(),
            alternativas: q.alternativas,
            correta: Number(q.correta) || 0,
            explicacao: q.explicacao || '',
          });
          salvas++;
        }
      }
      fs.writeFileSync(ARQUIVO, JSON.stringify(banco, null, 2));
      atuais = banco.filter((q) => q.disciplina === disc);
      console.log(`✅ [${provedor}] +${salvas} salvas | ${disc}: ${atuais.length}/${META_POR_MATERIA}`);
      await new Promise((r) => setTimeout(r, 1200));
    } catch (e) {
      console.log(`⚠️ Alternando provedor: ${e.message.slice(0, 120)}`);
      await new Promise((r) => setTimeout(r, 1500));
    }
  }
}

console.log('\n🎉 Concluído! Total no banco estático:', banco.length);

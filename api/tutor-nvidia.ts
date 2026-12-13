import type { VercelRequest, VercelResponse } from '@vercel/node';

async function descobrirModelosRapidos(baseUrl: string, key: string, preferencias: string[]): Promise<string[]> {
  try {
    const r = await fetch(`${baseUrl}/models`, {
      headers: { Authorization: `Bearer ${key}` },
      signal: AbortSignal.timeout(8000),
    });
    if (r.ok) {
      const j = await r.json();
      const ids: string[] = (j.data || []).map((m: any) => m.id);
      const validos = ids.filter(
        (id) =>
          /nemotron|llama|qwen|gpt-oss|mistral|gemma/i.test(id) &&
          !/embed|guard|reward|vision|whisper|tts|audio|parse|ocr|flux|sdxl|cosmos|rerank|ultra|405b|340b|235b|120b-a12b/i.test(id)
      );
      const ordenados: string[] = [];
      for (const pref of preferencias) {
        for (const id of validos) {
          if (id.toLowerCase().includes(pref.toLowerCase()) && !ordenados.includes(id)) {
            ordenados.push(id);
          }
        }
      }
      return ordenados.slice(0, 2);
    }
  } catch {}
  return [];
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método não permitido' });
  }

  const { enunciado, alternativas, correta, respostaUsuario, perguntaAluno, contextoCarreira } = req.body || {};
  const nvidiaKey = process.env.NVIDIA_API_KEY?.trim();
  const groqKey = process.env.GROQ_API_KEY?.trim();

  if (!nvidiaKey && !groqKey) {
    return res.status(500).json({
      error: 'Configure NVIDIA_API_KEY ou GROQ_API_KEY nas Environment Variables da Vercel e faça Redeploy.',
    });
  }

  const letras = ['A', 'B', 'C', 'D'];
  const letraCorreta = typeof correta === 'number' ? letras[correta] || String(correta) : String(correta);

  const promptUsuario = perguntaAluno
    ? `Dúvida do estudante OAB: ${perguntaAluno}\nContexto da questão: ${enunciado || 'Geral'}`
    : `Explique de forma clara, didática e objetiva (estilo professor preparatório para OAB/FGV) esta questão:
Enunciado: ${enunciado}
Alternativas: ${(alternativas || []).join(' | ')}
Gabarito oficial: Alternativa ${letraCorreta}
Alternativa marcada pelo aluno: ${typeof respostaUsuario === 'number' ? `Alternativa ${letras[respostaUsuario]}` : 'não informada'}

Estruture sua resposta em:
1. Fundamentação do gabarito oficial (${letraCorreta}), citando artigo de lei, súmula ou jurisprudência;
2. Por que as demais alternativas estão incorretas;
3. Dica rápida de prova para não cair na pegadinha da FGV.`;

  const tentarChamada = async (url: string, key: string, model: string) => {
    const response = await fetch(url, {
      method: 'POST',
      signal: AbortSignal.timeout(20000),
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${key}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.4,
        max_tokens: 1400,
        messages: [
          {
            role: 'system',
            content:
              'Você é um professor especialista no Exame da Ordem (OAB/FGV). Seja objetivo, técnico, acolhedor e fundamente suas explicações na legislação brasileira vigente.',
          },
          { role: 'user', content: promptUsuario },
        ],
      }),
    });
    if (!response.ok) {
      const errTxt = await response.text().catch(() => '');
      throw new Error(`HTTP ${response.status}: ${errTxt.slice(0, 120)}`);
    }
    const data = await response.json();
    const content = data.choices?.[0]?.message?.content?.trim();
    if (!content) throw new Error('Resposta vazia do modelo');
    return content;
  };

  const erros: string[] = [];

  if (nvidiaKey) {
    const modelosNvidia = await descobrirModelosRapidos(
      'https://integrate.api.nvidia.com/v1',
      nvidiaKey,
      ['nemotron-nano', 'llama-3.1-8b', 'llama-3.2', 'qwen2.5-32b', 'mistral-small']
    );
    for (const m of modelosNvidia) {
      try {
        const resposta = await tentarChamada('https://integrate.api.nvidia.com/v1/chat/completions', nvidiaKey, m);
        return res.status(200).json({ resposta, motor: `NVIDIA NIM (${m})` });
      } catch (e: any) {
        erros.push(`NVIDIA/${m}: ${e.message}`);
      }
    }
  }

  if (groqKey) {
    const modelosGroq = await descobrirModelosRapidos(
      'https://api.groq.com/openai/v1',
      groqKey,
      ['qwen3.8-27b', 'gpt-oss-120b', 'qwen', 'llama']
    );
    for (const m of modelosGroq) {
      try {
        const resposta = await tentarChamada('https://api.groq.com/openai/v1/chat/completions', groqKey, m);
        return res.status(200).json({ resposta, motor: `Groq (${m})` });
      } catch (e: any) {
        erros.push(`Groq/${m}: ${e.message}`);
      }
    }
  }

  return res.status(500).json({
    error: erros[0] || 'Nenhum modelo respondeu no tempo limite.',
  });
}

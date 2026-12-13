import type { VercelRequest, VercelResponse } from '@vercel/node';

async function descobrirModeloAtivo(baseUrl: string, key: string, preferencias: string[]): Promise<string> {
  try {
    const r = await fetch(`${baseUrl}/models`, {
      headers: { Authorization: `Bearer ${key}` },
    });
    if (r.ok) {
      const j = await r.json();
      const ids: string[] = (j.data || []).map((m: any) => m.id);
      for (const pref of preferencias) {
        const achado = ids.find((id) => id.toLowerCase().includes(pref.toLowerCase()));
        if (achado) return achado;
      }
      const chatModel = ids.find((id) => /nemotron|llama|qwen|mistral|gemma|deepseek/i.test(id) && !/embed|guard|reward|vision|whisper/i.test(id));
      if (chatModel) return chatModel;
    }
  } catch {}
  return preferencias[0];
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método não permitido' });
  }

  const { enunciado, alternativas, correta, respostaUsuario, perguntaAluno } = req.body || {};
  const nvidiaKey = process.env.NVIDIA_API_KEY?.trim();
  const groqKey = process.env.GROQ_API_KEY?.trim();

  if (!nvidiaKey && !groqKey) {
    return res.status(500).json({ error: 'Chave de IA não configurada no servidor.' });
  }

  const promptUsuario = perguntaAluno
    ? `Dúvida do estudante OAB: ${perguntaAluno}\nContexto da questão: ${enunciado || 'Geral'}`
    : `Explique de forma clara, didática e objetiva (estilo professor preparatório para OAB/FGV) esta questão:
Enunciado: ${enunciado}
Alternativas: ${(alternativas || []).join(' | ')}
Gabarito oficial: índice ${correta}
Alternativa marcada pelo aluno: ${respostaUsuario !== undefined ? `índice ${respostaUsuario}` : 'não informada'}

Estruture sua resposta em:
1. Por que o gabarito está correto (citando artigo de lei, súmula ou jurisprudência);
2. Por que cada uma das outras alternativas está incorreta;
3. Dica rápida de prova para não cair na pegadinha da FGV.`;

  const tentarProvedor = async (url: string, key: string, model: string) => {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${key}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.4,
        max_tokens: 1500,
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
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    return data.choices?.[0]?.message?.content || '';
  };

  try {
    let resposta = '';
    let motor = '';

    if (nvidiaKey) {
      try {
        const modeloNvidia = await descobrirModeloAtivo(
          'https://integrate.api.nvidia.com/v1',
          nvidiaKey,
          ['nemotron', 'llama-3.3', 'llama-3.2', 'qwen', 'deepseek']
        );
        resposta = await tentarProvedor(
          'https://integrate.api.nvidia.com/v1/chat/completions',
          nvidiaKey,
          modeloNvidia
        );
        motor = `NVIDIA NIM (${modeloNvidia})`;
      } catch {
        if (!groqKey) throw new Error('Falha na API NVIDIA');
      }
    }

    if (!resposta && groqKey) {
      const modeloGroq = await descobrirModeloAtivo(
        'https://api.groq.com/openai/v1',
        groqKey,
        ['qwen3.8-27b', 'gpt-oss-120b', 'qwen', 'llama']
      );
      resposta = await tentarProvedor(
        'https://api.groq.com/openai/v1/chat/completions',
        groqKey,
        modeloGroq
      );
      motor = `Groq (${modeloGroq})`;
    }

    return res.status(200).json({ resposta, motor });
  } catch (err: any) {
    return res.status(500).json({ error: err?.message || 'Erro ao consultar tutor de IA.' });
  }
}

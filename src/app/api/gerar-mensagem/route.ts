import { NextRequest, NextResponse } from 'next/server';
import { Type } from '@google/genai';
import { getGeminiClient, generateContentWithRetry } from '@/lib/gemini';
import { REVENUE_ARCHITECT_SYSTEM_PROMPT } from '@/lib/playbook/system-prompt';
import { getGanchoForLead } from '@/lib/playbook/niches';

export async function POST(req: NextRequest) {
  try {
    const { segmento, tipo, canal, tom, contextoAdicional, leadContext, etapaCadencia } = await req.json();
    
    if (!segmento || !tipo || !canal) {
      return NextResponse.json({ error: "Segmento, tipo de mensagem e canal são obrigatórios." }, { status: 400 });
    }

    const ai = getGeminiClient();
    
    // Build contextual prompt
    let contextualData = '';
    let ganchoObrigatorio = '';
    
    if (leadContext) {
      contextualData = `
DADOS DETERMINÍSTICOS DO LEAD (use obrigatoriamente na copy):
- Opportunity Score: ${leadContext.opportunityScore}/100
- Auditory Score: ${leadContext.auditoryScore}/100
- Sinal Dominante: ${leadContext.sinalDominante}
- Perda Mensal Estimada (COI): R$${leadContext.coiPerdaMensal}
- Empresa: ${leadContext.nomeEmpresa || 'N/A'}
- Cidade: ${leadContext.cidade || 'N/A'}
- Concorrente: ${leadContext.concorrente || 'N/A'}
- Etapa da Cadência: ${etapaCadencia || 'dia_1'}`;
      
      ganchoObrigatorio = getGanchoForLead(segmento, leadContext.sinalDominante);
    }

    const systemPrompt = `${REVENUE_ARCHITECT_SYSTEM_PROMPT}

REGRAS ESPECÍFICAS PARA ESTA GERAÇÃO:
- Canal: ${canal} (${canal === 'WhatsApp' ? 'MÁXIMO 4 LINHAS' : canal === 'E-mail' ? 'MÁXIMO 150 PALAVRAS' : 'FORMAL MAS DIRETO'})
- Tom: ${tom || 'consultivo'}
- Etapa: ${tipo}
- Gancho base obrigatório (use como ponto de partida): "${ganchoObrigatorio || 'Criar curiosidade sobre presença digital'}"

Retorne obrigatoriamente um objeto JSON com as chaves exatas:
- versao_1 (string: consultiva/curiosa, pergunta aberta desarmante)
- versao_2 (string: direta, benefício rápido focado no valor do negócio)
- versao_3 (string: challenger/dados, constatação inteligente baseada no sinal dominante)
- dica (string: recomendação de cadência)
- gancho_usado (string: qual gancho foi aplicado)
- metodologia_aplicada (string: frameworks usados)
- proximo_passo_pos_envio (string: o que fazer após enviar)`;

    const userPrompt = `Gere 3 scripts de mensagens baseadas neste contexto:
- Segmento: ${segmento}
- Etapa: ${tipo}
- Canal: ${canal}
- Tom: ${tom || "consultivo"}
- Contexto Adicional: ${contextoAdicional || "nenhum extra"}
${contextualData}

Importante: use tags [Nome], [Nome do Negócio], [Cidade/Bairro]. Adapte o tamanho ao canal.`;

    const response = await generateContentWithRetry(ai, {
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            versao_1: { type: Type.STRING },
            versao_2: { type: Type.STRING },
            versao_3: { type: Type.STRING },
            dica: { type: Type.STRING },
            gancho_usado: { type: Type.STRING },
            metodologia_aplicada: { type: Type.STRING },
            proximo_passo_pos_envio: { type: Type.STRING }
          },
          required: ["versao_1", "versao_2", "versao_3", "dica", "gancho_usado", "metodologia_aplicada", "proximo_passo_pos_envio"],
        },
      },
    });

    const text = response.text;
    if (!text) throw new Error("Empty response received from the AI model.");
    
    return NextResponse.json(JSON.parse(text));
  } catch (error: any) {
    console.error("API Error:", error);
    return NextResponse.json(
      { error: error.message || "An unexpected error occurred on the server." },
      { status: 500 }
    );
  }
}
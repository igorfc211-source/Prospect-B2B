import { NextRequest, NextResponse } from "next/server";
import { Type } from "@google/genai";
import { getGeminiClient, generateContentWithRetry } from "../../lib/gemini";

export async function POST(req: NextRequest) {
  try {
    const { msg, segmento, etapa } = await req.json();
    if (!msg || typeof msg !== "string") {
      return NextResponse.json({ error: "Mensagem é obrigatória." }, { status: 400 });
    }

    const ai = getGeminiClient();
    const systemPrompt = `Você é um consultor de vendas B2B de altíssimo nível, especialista em metodologias como SPIN Selling, Challenger Sale, Sandler Selling e Fanatical Prospecting.
Sua missão é analisar de forma extremamente perspicaz a mensagem ou conversa recebida.
Seu tom é técnico, perspicaz, construtivo e elegante.

Você DEVE retornar obrigatoriamente um objeto JSON com as seguintes chaves exatas:
- diagnostico (string: análise resumida e diagnóstica sobre a mensagem)
- funcionando (string: pontos positivos identificados)
- prejudicando (string: práticas negativas, vícios de linguagem ou excesso de auto-promoção)
- melhor_abordagem (string: refinamento estratégico focado nos benefícios dela)
- resposta_sugerida (string: uma versão perfeitamente polida, pronta para enviar ao cliente)
- explicacao_psicologica (string: os princípios de persuasão aplicados na resposta sugerida)
- metodologias (string: explicação sucinta sobre quais metodologias clássicas foram usadas)
- nota (number: nota de 0 a 10 sobre o impacto do script original)
- proximo_passo (string: recomendação imediata e prática do que fazer agora)
- opcao_segura (string: uma variação mais amigável/conservadora)
- opcao_agressiva (string: uma variação mais direta e focada em urgência/ação)
- opcao_consultiva (string: uma variação totalmente orientada a perguntas de curiosidade/situação)`;

    const userPrompt = `Analise a abordagem de prospecção abaixo:
Contexto do Prospect: Segmento: ${segmento || "Não especificado"}, Etapa do Pipeline: ${etapa || "Não especificada"}.
Mensagem enviada pelo vendedor:
"${msg}"

Por favor, gere uma resposta detalhada nos campos json solicitados. Se a mensagem do vendedor for muito curta ou de "boa vinda", guie a melhoria dela focando no valor que remove o "efeito spam".`;

    const response = await generateContentWithRetry(ai, {
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            diagnostico: { type: Type.STRING },
            funcionando: { type: Type.STRING },
            prejudicando: { type: Type.STRING },
            melhor_abordagem: { type: Type.STRING },
            resposta_sugerida: { type: Type.STRING },
            explicacao_psicologica: { type: Type.STRING },
            metodologias: { type: Type.STRING },
            nota: { type: Type.INTEGER },
            proximo_passo: { type: Type.STRING },
            opcao_segura: { type: Type.STRING },
            opcao_agressiva: { type: Type.STRING },
            opcao_consultiva: { type: Type.STRING },
          },
          required: [
            "diagnostico",
            "funcionando",
            "prejudicando",
            "melhor_abordagem",
            "resposta_sugerida",
            "explicacao_psicologica",
            "metodologias",
            "nota",
            "proximo_passo",
            "opcao_segura",
            "opcao_agressiva",
            "opcao_consultiva",
          ],
        },
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("Empty response received from the AI model.");
    }

    return NextResponse.json(JSON.parse(text));
  } catch (error: any) {
    console.error("API Error:", error);
    return NextResponse.json(
      { error: error.message || "An unexpected error occurred on the server." },
      { status: 500 }
    );
  }
}

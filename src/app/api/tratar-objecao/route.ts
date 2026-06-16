import { NextRequest, NextResponse } from "next/server";
import { Type } from "@google/genai";
import { getGeminiClient, generateContentWithRetry } from "@/lib/gemini";

export async function POST(req: NextRequest) {
  try {
    const { obj, segmento, interesse } = await req.json();
    if (!obj || typeof obj !== "string") {
      return NextResponse.json({ error: "Objeção é obrigatória." }, { status: 400 });
    }

    const ai = getGeminiClient();
    const systemPrompt = `Você é um mestre em contornar objeções de prospecção B2B (ex: "sem dinheiro", "já tenho redes sociais", "fale com meu sócio", "não preciso de site").
Você guia o vendedor a neutralizar a objeção usando SPIN, Challenger Sale, Sandler Selling e o JOLT Effect (medo do status quo).
Seu tom é estratégico, de liderança consultiva e incrivelmente prático.

Retorne obrigatoriamente um objeto JSON com as chaves exatas:
- diagnostico (string: o significado real e psicológico escondido por trás da objeção declarada)
- funcionando (string: pontos positivos se houver na abordagem recente ou empatia necessária)
- prejudicando (string: o erro clássico que o vendedor comete ao contradizer o cliente nesta objeção)
- melhor_abordagem (string: como desarmar a objeção sem parecer confrontativo)
- resposta_sugerida (string: mensagem brilhante e natural contornando ou contorcendo a objeção, gerando curiosidade)
- explicacao_psicologica (string: por que essa resposta funciona baseado em comportamento humano)
- metodologias (string: as abordagens metodológicas clássicas envolvidas para o contorno)
- nota (number: dificuldade de superação dessa objeção de 1 a 10)
- proximo_passo (string: call-to-action ideal ou fluxo a seguir)
- opcao_segura (string: contra-argumento leve)
- opcao_agressiva (string: contra-argumento focado em dados de concorrência ou provocativo/Challenger)
- opcao_consultiva (string: contra-argumento na linha Sandler de baixo atrito o desarmando)`;

    const userPrompt = `A objeção do cliente foi:
"${obj}"
Contexto: Segmento de negócio: ${segmento || "Não especificado"}, Nível de interesse que demonstrou até agora: ${interesse || "Não especificado"}.

Forneça um contorno completo seguindo os campos JSON especificados.`;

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

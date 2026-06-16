import { NextRequest, NextResponse } from "next/server";
import { Type } from "@google/genai";
import { getGeminiClient, generateContentWithRetry } from "@/lib/gemini";

export async function POST(req: NextRequest) {
  try {
    const { segmento, tipo, canal, tom, contextoAdicional } = await req.json();
    if (!segmento || !tipo || !canal) {
      return NextResponse.json({ error: "Segmento, tipo de mensagem e canal são obrigatórios." }, { status: 400 });
    }

    const ai = getGeminiClient();
    const systemPrompt = `Você é um copywriter de prospecção B2B especializado em gerar mensagens altamente engajantes e não invasivas.
O objetivo principal é gerar 3 versões incríveis de mensagens, adequadas ao canal especificado.
Você deve evitar ser enfadonho, formal de mais ou excessivamente vendedor (panfletário).

Retorne obrigatoriamente um objeto JSON com as chaves exatas:
- versao_1 (string: versão consultiva/curiosa que faz uma pergunta aberta interessante desarmante)
- versao_2 (string: versão direta que expõe um benefício rápido focado no valor do negócio dele)
- versao_3 (string: versão baseada em dados reais ou uma forte constatação inteligente - ex: presença no Google Maps)
- dica (string: recomendação concisa de como e quando engatar ou enviar cada versão para maximizar retorno)`;

    const userPrompt = `Gere 3 scripts de mensagens baseadas neste contexto:
- Tipo de Negócio / Segmento: ${segmento}
- Etapa / Objetivo: ${tipo} (ex: primeiro contato frio, follow-up, apresentação)
- Canal de Envio: ${canal} (ex: WhatsApp, Instagram Direct, LinkedIn, E-mail)
- Tom de Contato: ${tom || "consultivo"}
- Elementos adicionais ou contexto específico pesquisado: ${contextoAdicional || "nenhum extra"}.

Importante: use tags como [Nome], [Nome do Negócio], [Cidade/Bairro] para que o vendedor possa personalizar no envio. Adapte o tamanho ao canal (por exemplo, WhatsApp/Direct exige alta concisão, menos de 5 linhas).`;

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
          },
          required: ["versao_1", "versao_2", "versao_3", "dica"],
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

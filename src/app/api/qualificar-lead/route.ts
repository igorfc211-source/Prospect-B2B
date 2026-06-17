import { NextRequest, NextResponse } from 'next/server';
import { evaluateICP } from '@/lib/playbook/icp';
import { calculateOpportunityScore } from '@/lib/playbook/oportunity-score';
import { calculateAuditoryScore } from '@/lib/playbook/auditory-score';
import { calculateCOI } from '@/lib/playbook/coi';
import { getGanchoForLead } from '@/lib/playbook/niches';
import { getGeminiClient, generateContentWithRetry } from '@/lib/gemini';
import { Type } from '@google/genai';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { nomeEmpresa, segmento, faturamentoAnual, presencaDigital, performance, anuncios, reviews, auditoria, coi, enriquecerComIA } = body;

    // 1. ICP Evaluation
    const icp = evaluateICP({ faturamentoAnual, segmento });

    // 2. Opportunity Score (Deterministic)
    const os = calculateOpportunityScore({
      presencaDigital,
      performance,
      anuncios,
      reviews,
      faturamentoAnual
    });

    // 3. Auditory Score (if provided)
    let as = undefined;
    if (auditoria) {
      as = calculateAuditoryScore(auditoria);
    }

    // 4. COI (if provided)
    let coiResult = undefined;
    if (coi) {
      coiResult = calculateCOI(coi);
    }

    // 5. Determine Next Step (Deterministic)
    let proximoPasso = {
      acao: 'Iniciar cadência padrão de nutrição',
      canal: 'E-mail' as const,
      etapaCadencia: 'dia_1',
      justificativa: 'Lead dentro do perfil padrão. Iniciar com toque leve.'
    };

    if (icp.excluido) {
      proximoPasso = {
        acao: 'Não prospectar',
        canal: 'Nenhum',
        etapaCadencia: 'n/a',
        justificativa: icp.motivo
      };
    } else if (os.total >= 75) {
      if (performance.pageSpeedMobile === 'lento' || performance.pageSpeedMobile === 'sem_site') {
        proximoPasso = {
          acao: 'Enviar diagnóstico técnico de performance',
          canal: 'WhatsApp',
          etapaCadencia: 'dia_1',
          justificativa: 'OS alto com problema técnico crítico. Urgência justificada.'
        };
      } else if (!presencaDigital.noGoogleMaps) {
        proximoPasso = {
          acao: 'Alertar sobre vulnerabilidade no Google Maps',
          canal: 'E-mail',
          etapaCadencia: 'dia_1',
          justificativa: 'Alta necessidade de presença local. E-mail permite mais contexto.'
        };
      }
    } else if (os.total >= 50) {
      proximoPasso = {
        acao: 'Cadência secundária com conteúdo de valor',
        canal: 'E-mail',
        etapaCadencia: 'dia_1',
        justificativa: 'Potencial médio. Nutrir antes de qualificar ativamente.'
      };
    } else if (os.total < 50) {
      proximoPasso = {
        acao: 'Nutrição passiva (baixa prioridade)',
        canal: 'LinkedIn',
        etapaCadencia: 'dia_1',
        justificativa: 'Baixo potencial imediato. Manter no radar.'
      };
    }

    if (as && as.total < 40 && !icp.excluido) {
      proximoPasso.acao = 'Oferecer diagnóstico gratuito antes de venda';
      proximoPasso.justificativa += ' Site com muitos gaps técnicos. Venda direta seria prematura.';
    }

    // 6. Suggested Hook
    const sinalDominante = !presencaDigital.temSite ? 'sem_site' : 
                           performance.pageSpeedMobile === 'lento' ? 'performance_lento' : 
                           !presencaDigital.noGoogleMaps ? 'sem_maps' : 'padrao';
    const ganchoSugerido = getGanchoForLead(segmento, sinalDominante);

    // 7. Optional AI Enrichment
    let finalGancho = ganchoSugerido;
    let finalJustificativa = proximoPasso.justificativa;

    if (enriquecerComIA) {
      const ai = getGeminiClient();
      const enrichPrompt = `Personalize este gancho e justificativa para o lead ${nomeEmpresa} (${segmento}).
Gancho base: "${ganchoSugerido}"
Justificativa base: "${proximoPasso.justificativa}"
Dados: OS=${os.total}, AS=${as?.total || 'N/A'}, COI=${coiResult?.perdaMensal || 'N/A'}.
Retorne JSON: { gancho: string, justificativa: string }`;

      try {
        const response = await generateContentWithRetry(ai, {
          contents: enrichPrompt,
          config: {
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                gancho: { type: Type.STRING },
                justificativa: { type: Type.STRING }
              }
            }
          }
        });
        const enriched = JSON.parse(response.text || '{}');
        if (enriched.gancho) finalGancho = enriched.gancho;
        if (enriched.justificativa) finalJustificativa = enriched.justificativa;
      } catch (e) {
        console.error('AI enrichment failed, using deterministic values', e);
      }
    }

    return NextResponse.json({
      icp,
      opportunityScore: os,
      auditoryScore: as,
      coi: coiResult,
      proximoPasso: { ...proximoPasso, justificativa: finalJustificativa },
      ganchoSugerido: finalGancho,
      enriquecidoComIA: !!enriquecerComIA
    });

  } catch (error: any) {
    console.error("Qualification Error:", error);
    return NextResponse.json(
      { error: error.message || "Erro ao processar qualificação." },
      { status: 500 }
    );
  }
}
export interface NicheProfile {
    segmento: string;
    ganchos: {
      baseline: string;
      variacaoA: string;
      variacaoB: string;
    };
    sinaisCompra: string[];
    tomRecomendado: string;
  }
  
  const NICHES: NicheProfile[] = [
    {
      segmento: 'Clínica Médica / Odonto',
      ganchos: {
        baseline: 'Seus pacientes estão procurando por você no Google, mas encontram a clínica do concorrente primeiro.',
        variacaoA: 'A ausência de agendamento online está fazendo você perder pacientes que preferem marcar consulta fora do horário comercial.',
        variacaoB: 'Sua reputação online não reflete a qualidade do seu atendimento. Veja como mudar isso.'
      },
      sinaisCompra: ['Sem site', 'Site lento no mobile', 'Sem agendamento online', 'Poucas avaliações'],
      tomRecomendado: 'Consultivo e confidencial'
    },
    {
      segmento: 'Restaurante Local',
      ganchos: {
        baseline: 'Clientes a 500m de você estão pedindo delivery no iFood porque não acham seu cardápio online.',
        variacaoA: 'Seu restaurante não aparece no Google Maps quando alguém procura "comida perto de mim".',
        variacaoB: 'Você paga 30% de comissão ao iFood. Um site próprio com pedido online reduziria isso pela metade.'
      },
      sinaisCompra: ['Sem site', 'Sem cardápio online', 'Não aparece no Maps', 'Dependente do iFood'],
      tomRecomendado: 'Direto e baseado em dados'
    },
    {
      segmento: 'Academia',
      ganchos: {
        baseline: 'Pessoas no seu bairro procuram "academia perto de casa" e seus concorrentes aparecem primeiro.',
        variacaoA: 'Você ainda depende de indicação? Veja como a busca local traz 3x mais alunos.',
        variacaoB: 'Sua academia tem ótima estrutura, mas pouca gente da região sabe que existe.'
      },
      sinaisCompra: ['Sem site', 'Poucas avaliações no Google', 'Sem sistema de matrícula online'],
      tomRecomendado: 'Consultivo'
    },
    {
      segmento: 'Imobiliária / Corretores',
      ganchos: {
        baseline: 'Seus imóveis de alto padrão estão perdendo visibilidade para portais genéricos.',
        variacaoA: 'Compradores de imóveis começam a busca no Google. Se você não está lá, está perdendo o lead antes mesmo de conversar.',
        variacaoB: 'Um site com tour virtual e captura de leads qualificados reduz seu custo de aquisição em 40%.'
      },
      sinaisCompra: ['Sem site profissional', 'Dependente de portais', 'Sem captura de leads'],
      tomRecomendado: 'Challenger'
    },
    {
      segmento: 'Pet Shop',
      ganchos: {
        baseline: 'Donos de pet no seu bairro procuram "banho e tosa perto de mim" e encontram seu concorrente.',
        variacaoA: 'Você ainda agenda banho por telefone? Um site com agendamento online libera seu tempo.',
        variacaoB: 'Sua loja tem produtos incríveis, mas ninguém da região sabe porque não aparece na busca local.'
      },
      sinaisCompra: ['Sem site', 'Sem agendamento online', 'Poucas avaliações'],
      tomRecomendado: 'Consultivo'
    }
  ];
  
  export function getNicheBySegmento(segmento: string): NicheProfile | undefined {
    return NICHES.find(n => n.segmento.toLowerCase() === segmento.toLowerCase());
  }
  
  export function getGanchoForLead(segmento: string, sinalDominante: string): string {
    const niche = getNicheBySegmento(segmento);
    if (!niche) return 'Identificamos uma oportunidade de crescimento digital para o seu negócio.';
    
    if (sinalDominante.includes('sem_site') || sinalDominante.includes('maps')) return niche.ganchos.variacaoA;
    if (sinalDominante.includes('performance') || sinalDominante.includes('lento')) return niche.ganchos.variacaoB;
    
    return niche.ganchos.baseline;
  }
export interface COIInput {
    buscasMensais: number;
    taxaClique: number;
    ticketMedio: number;
  }
  
  export function calculateCOI(input: COIInput) {
    const perdaMensal = input.buscasMensais * (input.taxaClique / 100) * input.ticketMedio;
    const perdaAnual = perdaMensal * 12;
    
    return {
      perdaMensal,
      perdaAnual,
      premissas: `Baseado em ${input.buscasMensais} buscas/mês, taxa de clique de ${input.taxaClique}% e ticket médio de R$${input.ticketMedio}.`
    };
  }
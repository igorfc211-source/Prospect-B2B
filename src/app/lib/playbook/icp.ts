export interface ICPInput {
    faturamentoAnual?: number;
    funcionarios?: number;
    segmento: string;
  }
  
  export interface ICPResult {
    status: 'Excelente' | 'Bom' | 'Ruim' | 'Excluido';
    motivo: string;
    excluido: boolean;
  }
  
  const HIGH_TICKET_NICHES = ['Clínica Médica / Odonto', 'Imobiliária / Corretores', 'B2B Office / Serviços', 'Energia Solar', 'Advocacia'];
  const SATURATED_NICHES = ['Agência Digital', 'Infoprodutos', 'Marketing Digital'];
  
  export function evaluateICP(input: ICPInput): ICPResult {
    // Exclusion filter: MEI or extremely low revenue
    if (input.faturamentoAnual && input.faturamentoAnual < 81000) {
      return { status: 'Excluido', motivo: 'Faturamento abaixo de R$81k (MEI). Baixa capacidade de investimento.', excluido: true };
    }
  
    if (SATURATED_NICHES.some(n => input.segmento.toLowerCase().includes(n.toLowerCase()))) {
      return { status: 'Ruim', motivo: 'Nicho digitalmente maduro. Alta resistência a cold outreach.', excluido: false };
    }
  
    if (input.faturamentoAnual && input.faturamentoAnual >= 360000 && input.faturamentoAnual <= 4800000) {
      if (HIGH_TICKET_NICHES.some(n => input.segmento.toLowerCase().includes(n.toLowerCase()))) {
        return { status: 'Excelente', motivo: 'Nicho high-ticket com faturamento ideal e alta necessidade de presença digital.', excluido: false };
      }
      return { status: 'Bom', motivo: 'Faturamento dentro da faixa ideal para investimento em presença digital.', excluido: false };
    }
  
    if (input.faturamentoAnual && input.faturamentoAnual > 4800000) {
      return { status: 'Bom', motivo: 'Grande empresa, mas ciclo de vendas pode ser longo e burocrático.', excluido: false };
    }
  
    return { status: 'Bom', motivo: 'Perfil padrão de pequeno negócio com potencial de crescimento via digital.', excluido: false };
  }
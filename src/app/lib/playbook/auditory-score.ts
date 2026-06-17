export interface ASInput {
    velocidade: number; // 0-20
    seoLocal: number;   // 0-15
    conversao: number;  // 0-15
    mobile: number;     // 0-20
    credibilidade: number;// 0-15
    valor: number;      // 0-15
  }
  
  export function calculateAuditoryScore(input: ASInput) {
    const total = input.velocidade + input.seoLocal + input.conversao + input.mobile + input.credibilidade + input.valor;
    
    const gaps: string[] = [];
    if (input.velocidade < 10) gaps.push('Velocidade de carregamento crítica');
    if (input.seoLocal < 8) gaps.push('SEO Local inexistente ou fraco');
    if (input.conversao < 8) gaps.push('Falta de rastreamento/formulários');
    if (input.mobile < 10) gaps.push('Problemas graves de responsividade');
    if (input.credibilidade < 8) gaps.push('Falta de segurança/LGPD/credibilidade');
    if (input.valor < 8) gaps.push('Proposta de valor não clara');
  
    return { total, breakdown: input, gapsCriticos: gaps };
  }
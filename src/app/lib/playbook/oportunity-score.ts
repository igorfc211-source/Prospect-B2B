import { LeadProfile } from '@/types';

export interface OSInput {
  presencaDigital: LeadProfile['presencaDigital'];
  performance: LeadProfile['performance'];
  anuncios: LeadProfile['anuncios'];
  reviews: LeadProfile['reviews'];
  faturamentoAnual?: number;
}

export function calculateOpportunityScore(input: OSInput) {
  let presenca = 0;
  if (!input.presencaDigital.temSite) presenca += 30;
  else if (!input.presencaDigital.siteModerno) presenca += 15;
  else if (!input.presencaDigital.noGoogleMaps) presenca += 20;
  else if (!input.presencaDigital.redesSociaisAtivas) presenca += 5;

  let performance = 0;
  if (input.performance.pageSpeedMobile === 'sem_site') performance += 20;
  else if (input.performance.pageSpeedMobile === 'lento') performance += 15;
  else if (input.performance.pageSpeedMobile === 'medio') performance += 5;

  let ads = 0;
  if (input.anuncios.investeAds && input.anuncios.destinoQuebrado) ads += 25;
  else if (!input.anuncios.investeAds) ads += 10; // Potential to start
  else if (input.anuncios.investeAds && !input.anuncios.temLandingPage) ads += 15;

  let reviews = 0;
  if (input.reviews.quantidade < 5) reviews += 15;
  else if (input.reviews.quantidade < 20) reviews += 5;

  let financas = 0;
  if (input.faturamentoAnual && input.faturamentoAnual >= 360000 && input.faturamentoAnual <= 4800000) financas += 10;
  else if (input.faturamentoAnual && input.faturamentoAnual > 100000) financas += 5;

  const total = presenca + performance + ads + reviews + financas;

  let tier: 'P1' | 'P2' | 'P3' = 'P3';
  let cadencia: 'aceleracao' | 'padrao' | 'nutricao' = 'nutricao';

  if (total >= 75) { tier = 'P1'; cadencia = 'aceleracao'; }
  else if (total >= 50) { tier = 'P2'; cadencia = 'padrao'; }

  return {
    total,
    breakdown: { presenca, performance, ads, reviews, financas },
    tier,
    cadencia
  };
}
export interface AnalysisResult {
  diagnostico: string;
  funcionando: string;
  prejudicando: string;
  melhor_abordagem: string;
  resposta_sugerida: string;
  explicacao_psicologica: string;
  metodologias: string;
  nota: number;
  proximo_passo: string;
  opcao_segura: string;
  opcao_agressiva: string;
  opcao_consultiva: string;
}

export interface ObjectionResult {
  diagnostico: string;
  funcionando: string;
  prejudicando: string;
  melhor_abordagem: string;
  resposta_sugerida: string;
  explicacao_psicologica: string;
  metodologias: string;
  nota: number;
  proximo_passo: string;
  opcao_segura: string;
  opcao_agressiva: string;
  opcao_consultiva: string;
}

export interface GenerationResult {
  versao_1: string;
  versao_2: string;
  versao_3: string;
  dica: string;
}

// Existing interfaces remain unchanged...

export interface LeadProfile {
  nomeEmpresa: string;
  segmento: string;
  faturamentoAnual?: number;
  funcionarios?: number;
  cidade?: string;
  presencaDigital: {
    temSite: boolean;
    siteModerno: boolean;
    noGoogleMaps: boolean;
    redesSociaisAtivas: boolean;
  };
  performance: {
    pageSpeedMobile: 'rapido' | 'medio' | 'lento' | 'sem_site';
    mobileFriendly: boolean;
  };
  anuncios: {
    investeAds: boolean;
    destinoQuebrado: boolean;
    temLandingPage: boolean;
  };
  reviews: {
    quantidade: number;
    mediaEstrelas?: number;
  };
  auditoria?: {
    velocidade: number; // 0-20
    seoLocal: number;   // 0-15
    conversao: number;    // 0-15
    mobile: number;     // 0-20
    credibilidade: number;// 0-15
    valor: number;      // 0-15
  };
  coi?: {
    buscasMensais: number;
    taxaClique: number;
    ticketMedio: number;
  };
}

export interface OpportunityScoreResult {
  total: number;
  breakdown: {
    presenca: number;
    performance: number;
    ads: number;
    reviews: number;
    financas: number;
  };
  tier: 'P1' | 'P2' | 'P3';
  cadencia: 'aceleracao' | 'padrao' | 'nutricao';
}

export interface AuditoryScoreResult {
  total: number;
  breakdown: {
    velocidade: number;
    seoLocal: number;
    conversao: number;
    mobile: number;
    credibilidade: number;
    valor: number;
  };
  gapsCriticos: string[];
}

export interface COIResult {
  perdaMensal: number;
  perdaAnual: number;
  premissas: string;
}

export interface ProximoPasso {
  acao: string;
  canal: 'WhatsApp' | 'E-mail' | 'LinkedIn' | 'Instagram' | 'Nenhum';
  etapaCadencia: string;
  justificativa: string;
}

export interface QualificationResult {
  icp: { status: 'Excelente' | 'Bom' | 'Ruim' | 'Excluido'; motivo: string; excluido: boolean };
  opportunityScore: OpportunityScoreResult;
  auditoryScore?: AuditoryScoreResult;
  coi?: COIResult;
  proximoPasso: ProximoPasso;
  ganchoSugerido: string;
  enriquecidoComIA?: boolean;
}

export interface ContextualGenerationResult extends GenerationResult {
  gancho_usado: string;
  metodologia_aplicada: string;
  proximo_passo_pos_envio: string;
  sinalDominante?: string;
}

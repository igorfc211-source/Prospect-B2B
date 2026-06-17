"use client";

import { useState, AriaAttributes, DOMAttributes } from "react";
import { 
  Sparkles, 
  ShieldCheck, 
  Send, 
  BookOpen, 
  Copy, 
  Check, 
  RotateCcw, 
  ChevronRight, 
  ThumbsUp, 
  ThumbsDown, 
  X, 
  Flame, 
  Gauge, 
  Zap,
  Target,
  FileText,
  BadgeAlert,
  Search,
  MessageSquare,
  HelpingHand,
  Brain,
  BarChart3, 
  TrendingDown, 
  AlertTriangle,
  CheckCircle2,
  ArrowRight
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { AnalysisResult, ObjectionResult, GenerationResult } from "./types";
import { QualificationResult, ContextualGenerationResult } from "./types";

export default function App() {
 
  const [activeTab, setActiveTab] = useState<"analisar" | "objecao" | "gerar" | "referencia" | "qualificar">("analisar");



  
  // State: Tab 1 (Analisar)
  const [analisarMsg, setAnalisarMsg] = useState("");
  const [analisarSegmento, setAnalisarSegmento] = useState("");
  const [analisarEtapa, setAnalisarEtapa] = useState("");
  const [analisarLoading, setAnalisarLoading] = useState(false);
  const [analisarError, setAnalisarError] = useState<string | null>(null);
  const [analisarResult, setAnalisarResult] = useState<AnalysisResult | null>(null);

  // State: Tab 2 (Objeção)
  const [objMsg, setObjMsg] = useState("");
  const [objSegmento, setObjSegmento] = useState("");
  const [objInteresse, setObjInteresse] = useState("");
  const [objLoading, setObjLoading] = useState(false);
  const [objError, setObjError] = useState<string | null>(null);
  const [objResult, setObjResult] = useState<ObjectionResult | null>(null);

  // State: Tab 3 (Gerar)
  const [genSegmento, setGenSegmento] = useState("");
  const [genTipo, setGenTipo] = useState("");
  const [genCanal, setGenCanal] = useState("");
  const [genTom, setGenTom] = useState("");
  const [genContexto, setGenContexto] = useState("");
  const [genLoading, setGenLoading] = useState(false);
  const [genError, setGenError] = useState<string | null>(null);
  const [genResult, setGenResult] = useState<GenerationResult | null>(null);


  // State: Tab 5 (Qualificar)
  const [qualData, setQualData] = useState({
    nomeEmpresa: '',
    segmento: '',
    faturamentoAnual: '',
    funcionarios: '',
    cidade: '',
    temSite: false,
    siteModerno: false,
    noGoogleMaps: false,
    pageSpeed: 'sem_site',
    investeAds: false,
    destinoQuebrado: false,
    reviews: '',
    buscasMensais: '',
    ticketMedio: '',
    taxaClique: '3'
  });
  const [qualLoading, setQualLoading] = useState(false);
  const [qualError, setQualError] = useState<string | null>(null);
  const [qualResult, setQualResult] = useState<QualificationResult | null>(null);

  // Clipboard copies
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2500);
  };

  // Presets Handlers
  const applyAnalisarPreset = (key: string) => {
    if (key === "direct") {
      setAnalisarMsg("Oi, sou da Agência Digital Alfa. Criamos sites profissionais de alta performance a partir de R$ 499. Você tem interesse em colocar seu comércio no topo do Google? Me envia uma mensagem para conversarmos agora.");
      setAnalisarSegmento("Loja local");
      setAnalisarEtapa("Primeiro contato");
    } else if (key === "consultative") {
      setAnalisarMsg("Olá Carlos, tudo bem? Estava pesquisando academias na Zona Sul para um colega e notei que a sua empresa [Nome da Academia] está com poucos depoimentos atualizados na ficha do Google Maps, o que faz os concorrentes do bairro aparecerem primeiro nas buscas dos clientes. Vocês costumam atualizar essa ficha de tempos em tempos?");
      setAnalisarSegmento("Academia");
      setAnalisarEtapa("Primeiro contato");
    } else if (key === "followup") {
      setAnalisarMsg("Oi Juliana, tudo bem? Te enviei nossa proposta com o escopo fechado do site e do tráfego local quinta passada, mas não tive retorno. Está com alguma pendência ou gostaria de fechar essa semana?");
      setAnalisarSegmento("Clínica / Consultório");
      setAnalisarEtapa("Follow-up 1");
    }
  };

  const applyObjecaoPreset = (key: string) => {
    if (key === "money") {
      setObjMsg("Olha, o site seria ótimo, mas agora com o fechamento do semestre o nosso caixa está muito curto. Não temos essa verba.");
      setObjSegmento("Clínica / Consultório");
      setObjInteresse("Médio (respondeu mas hesitante)");
    } else if (key === "instagram") {
      setObjMsg("Para ser honesto, eu já tenho um Instagram muito ativo com 12 mil seguidores na nossa cafeteria e os clientes me mandam mensagem por lá mesmo. Acho que site é coisa do passado e ninguém mais entra.");
      setObjSegmento("Cafeteria");
      setObjInteresse("Médio (respondeu mas hesitante)");
    } else if (key === "partner") {
      setObjMsg("Proposta legal, mas preciso apresentar para o meu sócio e ele é super chato com gastos extras. Deixa para o próximo mês.");
      setObjSegmento("Restaurante");
      setObjInteresse("Alto (engajou, fez perguntas)");
    }
  };

  // Submit Operations
  const handleAnalisarSubmit = async () => {
    if (!analisarMsg.trim()) {
      setAnalisarError("Por favor, digite ou selecione um script de mensagem para analisar.");
      return;
    }
    setAnalisarLoading(true);
    setAnalisarError(null);
    setAnalisarResult(null);

    try {
      const response = await fetch("/api/analisar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          msg: analisarMsg,
          segmento: analisarSegmento,
          etapa: analisarEtapa,
        }),
      });

      if (!response.ok) {
        throw new Error("Erro do servidor ao processar análise.");
      }

      const data = await response.json();
      setAnalisarResult(data);
    } catch (err: any) {
      setAnalisarError(err.message || "Não foi possível conectar ao consultor de prospecção. Verifique o servidor.");
    } finally {
      setAnalisarLoading(false);
    }
  };

  const handleObjSubmit = async () => {
    if (!objMsg.trim()) {
      setObjError("Por favor, digite ou selecione o texto da objeção recebida.");
      return;
    }
    setObjLoading(true);
    setObjError(null);
    setObjResult(null);

    try {
      const response = await fetch("/api/tratar-objecao", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          obj: objMsg,
          segmento: objSegmento,
          interesse: objInteresse,
        }),
      });

      if (!response.ok) {
        throw new Error("Erro ao contornar objeção no servidor");
      }

      const data = await response.json();
      setObjResult(data);
    } catch (err: any) {
      setObjError(err.message || "Houve uma falha ao contornar a objeção. Tente mais tarde.");
    } finally {
      setObjLoading(false);
    }
  };

  const handleGerarSubmit = async () => {
    if (!genSegmento) {
      setGenError("Selecione o segmento do prospect para criar copys adaptadas.");
      return;
    }
    if (!genTipo) {
      setGenError("Selecione o tipo de etapa da mensagem para adequar o contexto.");
      return;
    }
    if (!genCanal) {
      setGenError("Defina o canal de envio (WhatsApp, LinkedIn, etc.) pois os tamanhos mudam severamente!");
      return;
    }

    setGenLoading(true);
    setGenError(null);
    setGenResult(null);

    try {
      const response = await fetch("/api/gerar-mensagem", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          segmento: genSegmento,
          tipo: genTipo,
          canal: genCanal,
          tom: genTom,
          contextoAdicional: genContexto,
        }),
      });

      if (!response.ok) {
        throw new Error("Falha ao gerar mensagens de prospecção.");
      }

      const data = await response.json();
      setGenResult(data);
    } catch (err: any) {
      setGenError(err.message || "Erro de conexão ao gerar novos templates.");
    } finally {
      setGenLoading(false);
    }
  };

  // Helper colors for Score Meter
  const getScoreColor = (nota: number) => {
    if (nota >= 8) return { text: "text-emerald-400", bg: "bg-emerald-950/40 border-emerald-800/40", pill: "bg-emerald-500" };
    if (nota >= 5) return { text: "text-amber-400", bg: "bg-amber-950/40 border-amber-850/40", pill: "bg-amber-500" };
    return { text: "text-rose-400", bg: "bg-rose-950/40 border-rose-850/40", pill: "bg-rose-500" };
  };

  return (
    <div className="min-h-screen bg-[#0B0B0C] text-gray-200 flex flex-col antialiased">
      {/* Top Main Frame Head */}
      <header className="bg-[#111114]/80 backdrop-blur text-white border-b border-[#1F1F23]">
        <div className="max-w-7xl mx-auto px-4 py-5 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-900/30">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold tracking-tight text-white">SalesB2B Expert</h1>
                <span className="px-2 py-0.5 text-[10px] font-semibold bg-blue-500/10 text-blue-400 rounded-full border border-blue-500/20">
                  Gemini API v3.5
                </span>
              </div>
              <p className="text-xs text-gray-400 mt-0.5 font-sans">
                Consultor Avançado de Abordagens de Vendas, Scripts e Objeções com Inteligência Artificial
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2 text-xs bg-[#1C1C21] rounded-lg px-3 py-1.5 border border-[#2D2D35] max-w-max self-start md:self-auto">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-gray-400 font-mono">Conectado ao Gemini API</span>
          </div>
        </div>
      </header>

      {/* Main Container Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8 sm:px-6 lg:px-8 flex flex-col gap-8">
        
        {/* Quick Intro Banner Dashboard */}
        <section className="bg-[#111114] border border-[#1F1F23] rounded-2xl p-6 text-white shadow-xl flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          <div className="space-y-2 max-w-3xl">
            <h2 className="text-lg font-semibold text-blue-400 flex items-center gap-1.5 font-sans">
              <Target className="h-4 w-4 text-blue-400" /> Venda Mais Sem Ser Chato ou Panfletário
            </h2>
            <p className="text-sm text-gray-400 leading-relaxed font-sans">
              O vendedor tradicional tenta empurrar produtos e recebe silêncio ou reações frias no WhatsApp. 
              Nosso sistema utiliza frameworks científicos como <strong className="text-white">SPIN Selling</strong> (Neil Rackham) e 
              <strong className="text-white"> Challenger Sale</strong> para desarmar contatos frios, gerar curiosidade, e ajudar você a conseguir reuniões qualificadas.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-[#1C1C21] border border-[#2D2D35] text-gray-300">SPIN Selling</span>
            <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-[#1C1C21] border border-[#2D2D35] text-gray-300">Sandler Selling</span>
            <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-[#1C1C21] border border-[#2D2D35] text-gray-300">Challenger Sale</span>
            <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-[#1C1C21] border border-[#2D2D35] text-gray-300">JOLT Effect</span>
          </div>
        </section>

        {/* Dynamic Navigation Tabs Selector (Polished Design) */}
        <div className="flex border-b border-[#1F1F23] overflow-x-auto pb-px gap-1.5">
          <button
            onClick={() => setActiveTab("analisar")}
            className={`flex items-center gap-2 px-5 py-3.5 border-b-2 font-medium text-sm transition-all whitespace-nowrap cursor-pointer ${
              activeTab === "analisar"
                ? "border-blue-500 text-blue-400 bg-[#111114]"
                : "border-transparent text-gray-400 hover:text-white hover:bg-[#111114]/50"
            }`}
          >
            <Search className="h-4 w-4" />
            Analisar Mensagem
          </button>
          <button
            onClick={() => setActiveTab("objecao")}
            className={`flex items-center gap-2 px-5 py-3.5 border-b-2 font-medium text-sm transition-all whitespace-nowrap cursor-pointer ${
              activeTab === "objecao"
                ? "border-blue-500 text-blue-400 bg-[#111114]"
                : "border-transparent text-gray-400 hover:text-white hover:bg-[#111114]/50"
            }`}
          >
            <ShieldCheck className="h-4 w-4" />
            Tratar Objeção
          </button>
          <button
            onClick={() => setActiveTab("gerar")}
            className={`flex items-center gap-2 px-5 py-3.5 border-b-2 font-medium text-sm transition-all whitespace-nowrap cursor-pointer ${
              activeTab === "gerar"
                ? "border-blue-500 text-blue-400 bg-[#111114]"
                : "border-transparent text-gray-400 hover:text-white hover:bg-[#111114]/50"
            }`}
          >
            <Send className="h-4 w-4" />
            Gerar Prospecção Fria
          </button>
          <button
            onClick={() => setActiveTab("referencia")}
            className={`flex items-center gap-2 px-5 py-3.5 border-b-2 font-medium text-sm transition-all whitespace-nowrap cursor-pointer ${
              activeTab === "referencia"
                ? "border-blue-500 text-blue-400 bg-[#111114]"
                : "border-transparent text-gray-400 hover:text-white hover:bg-[#111114]/50"
            }`}
          >
            <BookOpen className="h-4 w-4" />
            Métodos & Referências
          </button>
          <button
  onClick={() => setActiveTab("qualificar")}
  className={`flex items-center gap-2 px-5 py-3.5 border-b-2 font-medium text-sm transition-all whitespace-nowrap cursor-pointer ${
    activeTab === "qualificar"
      ? "border-blue-500 text-blue-400 bg-[#111114]"
      : "border-transparent text-gray-400 hover:text-white hover:bg-[#111114]/50"
  }`}
>
  <BarChart3 className="h-4 w-4" />
  Qualificar Lead
</button>
        </div>

        {/* Global Toast Notification for copied content */}
        {copiedText && (
          <div className="fixed bottom-4 right-4 z-50 bg-[#1C1C21] text-white text-xs px-4 py-3 rounded-lg shadow-xl border border-[#2D2D35] flex items-center gap-2">
            <Check className="h-4 w-4 text-emerald-400" />
            <span>Copiado: <strong className="text-blue-400">{copiedText}</strong> para sua área de transferência!</span>
          </div>
        )}

        {/* TAB 1: ANALISAR SCRIPT */}
        {activeTab === "analisar" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Input Config Frame */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#111114] rounded-xl border border-[#1F1F23] p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b border-[#1F1F23] pb-3">
                  <h3 className="font-semibold text-white text-md font-sans">Sua abordagem atual</h3>
                  <button 
                    onClick={() => { setAnalisarMsg(""); setAnalisarSegmento(""); setAnalisarEtapa(""); }}
                    className="p-1 text-gray-500 hover:text-white rounded-md hover:bg-[#1C1C21] transition cursor-pointer"
                    title="Limpar campos"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>
                </div>

                {/* Quick Presets */}
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">
                    Testar um script de exemplo:
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      onClick={() => applyAnalisarPreset("direct")}
                      className="px-2.5 py-1.5 text-xs bg-[#1C1C21] hover:bg-[#2D2D35] border border-[#2D2D35] rounded-md text-gray-300 hover:text-white transition cursor-pointer"
                    >
                      Script Panfletário ❌
                    </button>
                    <button
                      onClick={() => applyAnalisarPreset("consultative")}
                      className="px-2.5 py-1.5 text-xs bg-[#1C1C21] hover:bg-[#2D2D35] border border-[#2D2D35] rounded-md text-gray-300 hover:text-white transition cursor-pointer"
                    >
                      Academia (Foco Dor) 🎯
                    </button>
                    <button
                      onClick={() => applyAnalisarPreset("followup")}
                      className="px-2.5 py-1.5 text-xs bg-[#1C1C21] hover:bg-[#2D2D35] border border-[#2D2D35] rounded-md text-gray-300 hover:text-white transition cursor-pointer"
                    >
                      Follow-up Silêncio ⚠️
                    </button>
                  </div>
                </div>

                {/* Form Elements */}
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 mb-1.5">
                      Mensagem de Prospecção / Scripts (WhatsApp, E-mail ou DM)
                    </label>
                    <textarea
                      value={analisarMsg}
                      onChange={(e) => setAnalisarMsg(e.target.value)}
                      placeholder="Cole aqui o texto exato que você está enviando aos prospects..."
                      className="w-full min-h-[140px] text-sm text-white bg-[#1C1C21] border border-[#2D2D35] focus:border-blue-500 focus:bg-[#111114] focus:outline-none rounded-lg p-3 transition"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-gray-400 mb-1.5">
                        Segmento do Prospect
                      </label>
                      <select
                        value={analisarSegmento}
                        onChange={(e) => setAnalisarSegmento(e.target.value)}
                        className="w-full h-10 text-sm text-white bg-[#1C1C21] border border-[#2D2D35] focus:border-blue-500 focus:bg-[#111114] focus:outline-none rounded-lg px-2.5 transition"
                      >
                        <option value="" className="bg-[#1C1C21]">Selecione...</option>
                        <option value="Academia" className="bg-[#1C1C21]">Academia</option>
                        <option value="Cafeteria" className="bg-[#1C1C21]">Cafeteria</option>
                        <option value="Clínica / Consultório" className="bg-[#1C1C21]">Clínica / Consultório</option>
                        <option value="Restaurante" className="bg-[#1C1C21]">Restaurante</option>
                        <option value="Confeitaria Local" className="bg-[#1C1C21]">Confeitaria Local</option>
                        <option value="Imobiliária" className="bg-[#1C1C21]">Imobiliária</option>
                        <option value="Loja local" className="bg-[#1C1C21]">Loja local / Varejo</option>
                        <option value="Escritório / B2B" className="bg-[#1C1C21]">Escritório B2B</option>
                        <option value="Outro" className="bg-[#1C1C21]">Outro segmento</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-400 mb-1.5">
                        Etapa da Prospecção
                      </label>
                      <select
                        value={analisarEtapa}
                        onChange={(e) => setAnalisarEtapa(e.target.value)}
                        className="w-full h-10 text-sm text-white bg-[#1C1C21] border border-[#2D2D35] focus:border-blue-500 focus:bg-[#111114] focus:outline-none rounded-lg px-2.5 transition"
                      >
                        <option value="" className="bg-[#1C1C21]">Selecione...</option>
                        <option value="Primeiro contato" className="bg-[#1C1C21]">Primeiro contato (frio)</option>
                        <option value="Follow-up 1" className="bg-[#1C1C21]">Follow-up imediato (1-3 dias)</option>
                        <option value="Follow-up 2+" className="bg-[#1C1C21]">Follow-up tardio (várias tentativas)</option>
                        <option value="Abertura de proposta" className="bg-[#1C1C21]">Proposta enviada</option>
                        <option value="Outro" className="bg-[#1C1C21]">Outra etapa</option>
                      </select>
                    </div>
                  </div>
                </div>

                {analisarError && (
                  <div className="flex gap-2 p-3 text-xs bg-rose-955/30 border border-rose-800/50 rounded-lg text-rose-400 font-medium">
                    <BadgeAlert className="h-4 w-4 shrink-0" />
                    <span>{analisarError}</span>
                  </div>
                )}

                <button
                  onClick={handleAnalisarSubmit}
                  disabled={analisarLoading}
                  className="w-full py-3 px-4 bg-blue-600 border border-blue-600 hover:bg-blue-500 hover:border-blue-500 text-white rounded-lg font-medium text-sm flex items-center justify-center gap-2 cursor-pointer transition disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-blue-900/10"
                >
                  {analisarLoading ? (
                    <span className="flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 bg-white rounded-full animate-ping"></span>
                      Consultando Gemini AI...
                    </span>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 text-white" />
                      Analisar Estratégia B2B
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Results Frame */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                {analisarLoading ? (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="bg-[#111114] rounded-xl border border-[#1F1F23] p-12 shadow-sm text-center flex flex-col items-center justify-center space-y-4"
                  >
                    <div className="relative">
                      <div className="h-16 w-16 rounded-full border-4 border-[#1F1F23] border-t-blue-500 animate-spin"></div>
                      <Sparkles className="h-6 w-6 text-blue-500 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-semibold text-white text-sm">Consultando o mestre de prospecção...</h4>
                      <p className="text-xs text-gray-500 max-w-sm">
                        O Gemini está deitando olhos sobre o seu script, medindo taxas de e-mail marketing, analisando SPIN, e desenhando abordagens...
                      </p>
                    </div>
                  </motion.div>
                ) : analisarResult ? (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                  >
                    {/* Header Score Meter Card */}
                    <div className="bg-[#111114] rounded-xl border border-[#1F1F23] p-5 shadow-sm">
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div className={`h-14 w-14 rounded-xl border flex flex-col items-center justify-center ${getScoreColor(analisarResult.nota).bg}`}>
                            <span className={`text-xl font-bold font-mono ${getScoreColor(analisarResult.nota).text}`}>{analisarResult.nota}</span>
                            <span className="text-[9px] uppercase tracking-wider text-gray-500 font-semibold mt-px">Score</span>
                          </div>
                          <div>
                            <h4 className="font-bold text-white text-sm">Avaliação Geral do Script</h4>
                            <p className="text-xs text-gray-500">Nota atribuída com base na taxa de retorno provável em canais B2B</p>
                          </div>
                        </div>

                        <div className="text-right self-stretch sm:self-auto flex sm:flex-col justify-between items-center sm:items-end border-t sm:border-t-0 border-[#1F1F23] pt-3 sm:pt-0">
                          <span className="text-xs text-gray-500">Classificação:</span>
                          <span className={`text-sm font-semibold truncate ${getScoreColor(analisarResult.nota).text}`}>
                            {analisarResult.nota >= 8 ? "Excelente Abordagem" : analisarResult.nota >= 5 ? "Médio Risco (Ajustável)" : "Alerta de Spam Invasivo"}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Diagnostic Panels (Diagnóstico, O que Funciona, O que Prejudica) */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-[#111114] rounded-xl border border-[#1F1F23] p-5 shadow-sm space-y-2">
                        <h5 className="text-xs font-semibold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                          <ThumbsUp className="h-3.5 w-3.5" /> O que está legal
                        </h5>
                        <p className="text-xs text-gray-300 leading-relaxed">
                          {analisarResult.funcionando}
                        </p>
                      </div>

                      <div className="bg-[#111114] rounded-xl border border-[#1F1F23] p-5 shadow-sm space-y-2">
                        <h5 className="text-xs font-semibold uppercase tracking-wider text-rose-400 flex items-center gap-1.5">
                          <ThumbsDown className="h-3.5 w-3.5" /> O que prejudica / é spam
                        </h5>
                        <p className="text-xs text-gray-300 leading-relaxed">
                          {analisarResult.prejudicando}
                        </p>
                      </div>
                    </div>

                    {/* Deep Diagnosis and Strategy */}
                    <div className="bg-[#111114] rounded-xl border border-[#1F1F23] p-5 shadow-sm space-y-3">
                      <h5 className="text-xs font-semibold uppercase tracking-wider text-gray-400 flex items-center gap-1.5 border-b border-[#1F1F23] pb-2">
                        <Search className="h-3.5 w-3.5 text-blue-450" /> Diagnóstico & Direcionamento Estratégico
                      </h5>
                      <div className="space-y-1">
                        <strong className="text-xs text-white">Diagnóstico Técnico:</strong>
                        <p className="text-xs text-gray-300 leading-relaxed">{analisarResult.diagnostico}</p>
                      </div>
                      <div className="space-y-1 pt-2">
                        <strong className="text-xs text-white">Melhor Abordagem Proposta:</strong>
                        <p className="text-xs text-gray-300 leading-relaxed">{analisarResult.melhor_abordagem}</p>
                      </div>
                    </div>

                    {/* SUGGESTED POLISHED SCRIPT BLOCK (The Star Element) */}
                    <div className="bg-[#111114] text-white rounded-xl border border-[#1F1F23] p-6 shadow-md space-y-4">
                      <div className="flex items-center justify-between border-b border-[#1F1F23] pb-3">
                        <h5 className="text-xs font-semibold uppercase tracking-wider text-blue-400 flex items-center gap-1.5">
                          <Sparkles className="h-3.5 w-3.5 text-blue-450" /> Script Ideal Recomendado pelo Gemini B2B
                        </h5>
                        <button
                          onClick={() => copyToClipboard(analisarResult.resposta_sugerida, "Script Recomendado")}
                          className="px-2.5 py-1 text-[11px] bg-[#1C1C21] hover:bg-[#2D2D35] border border-[#2D2D35] rounded text-gray-300 transition flex items-center gap-1 cursor-pointer font-sans"
                        >
                          <Copy className="h-3 w-3" />
                          Copiar Texto
                        </button>
                      </div>

                      <div className="bg-[#0B0B0C] rounded-lg p-4 font-mono text-xs text-gray-300 border border-[#2D2D35] whitespace-pre-wrap leading-relaxed shadow-inner">
                        {analisarResult.resposta_sugerida}
                      </div>

                      <div className="bg-[#1C1C21]/60 rounded-lg p-3 space-y-2 border border-[#2D2D35]/50">
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
                          <Brain className="h-3.5 w-3.5 text-blue-450" />
                          <span>Por que essa versão funciona (Por Trás da Mente)?</span>
                        </div>
                        <p className="text-[11px] text-gray-300 leading-relaxed">
                          {analisarResult.explicacao_psicologica}
                        </p>
                      </div>
                    </div>

                    {/* Variações Práticas Extras (Opção de Menus: Segura, Agressiva, Consultiva) */}
                    <div className="bg-[#111114] rounded-xl border border-[#1F1F23] p-5 shadow-sm space-y-4">
                      <h5 className="text-xs font-semibold uppercase tracking-wider text-gray-400 flex items-center gap-1.5 border-b border-[#1F1F23] pb-2">
                        <Flame className="h-3.5 w-3.5 text-red-500" /> Outras Variações de Scripts Prontos
                      </h5>

                      <div className="space-y-4 divide-y divide-[#1F1F23]">
                        <div className="space-y-1.5 pt-1">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-white flex items-center gap-1.5">
                              <span className="h-2 w-2 rounded-full bg-blue-500"></span> Opção Consultiva (SPIN / Curiosidade Máxima)
                            </span>
                            <button
                              onClick={() => copyToClipboard(analisarResult.opcao_consultiva, "Opção Consultiva")}
                              className="text-[11px] text-blue-400 hover:text-blue-300 font-medium cursor-pointer"
                            >
                              Copiar
                            </button>
                          </div>
                          <p className="text-xs text-gray-300 bg-[#1C1C21] border border-[#2D2D35] rounded p-2.5 font-mono leading-relaxed">
                            {analisarResult.opcao_consultiva}
                          </p>
                        </div>

                        <div className="space-y-1.5 pt-3">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-white flex items-center gap-1.5">
                              <span className="h-2 w-2 rounded-full bg-emerald-500"></span> Opção Segura (Baixo Atrito / Abordagem Amigável)
                            </span>
                            <button
                              onClick={() => copyToClipboard(analisarResult.opcao_segura, "Opção Segura")}
                              className="text-[11px] text-blue-400 hover:text-blue-300 font-medium cursor-pointer"
                            >
                              Copiar
                            </button>
                          </div>
                          <p className="text-xs text-gray-300 bg-[#1C1C21] border border-[#2D2D35] rounded p-2.5 font-mono leading-relaxed">
                            {analisarResult.opcao_segura}
                          </p>
                        </div>

                        <div className="space-y-1.5 pt-3">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-white flex items-center gap-1.5">
                              <span className="h-2 w-2 rounded-full bg-red-400"></span> Opção Challenger (Desafiadora baseada em Oportunidade)
                            </span>
                            <button
                              onClick={() => copyToClipboard(analisarResult.opcao_agressiva, "Opção Desafiadora")}
                              className="text-[11px] text-blue-400 hover:text-blue-300 font-medium cursor-pointer"
                            >
                              Copiar
                            </button>
                          </div>
                          <p className="text-xs text-gray-300 bg-[#1C1C21] border border-[#2D2D35] rounded p-2.5 font-mono leading-relaxed">
                            {analisarResult.opcao_agressiva}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Step Meta (Metodologias aplicadas e Próximo Passo) */}
                    <div className="bg-[#1C1C21] rounded-xl border border-[#2D2D35] p-5 space-y-3">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Metodologia Usada:</span>
                          <p className="text-xs text-gray-300">{analisarResult.metodologias}</p>
                        </div>
                        <div className="space-y-1">
                          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Próximo Passo Recomendado:</span>
                          <p className="text-xs text-gray-300">{analisarResult.proximo_passo}</p>
                        </div>
                      </div>
                    </div>

                  </motion.div>
                ) : (
                  <div className="bg-[#111114] rounded-xl border border-dashed border-[#2D2D35] p-12 text-center text-gray-400 space-y-3 shadow-inner">
                    <div className="h-12 w-12 rounded-full bg-[#1C1C21] flex items-center justify-center mx-auto text-gray-300 border border-[#2D2D35]">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-semibold text-white text-sm">Pronto para diagnóstico B2B</h4>
                      <p className="text-xs text-gray-500 max-w-sm mx-auto font-sans">
                        Insira os dados do seu prospect e o escopo do seu script de venda ao lado e clique em "Analisar Estratégia B2B" para receber o parecer do Gemini AI.
                      </p>
                    </div>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>
        )}

        {/* TAB 2: TRATAR OBJECÃO */}
        {activeTab === "objecao" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Input Config Area */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#111114] rounded-xl border border-[#1F1F23] p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b border-[#1F1F23] pb-3">
                  <h3 className="font-semibold text-white text-md font-sans">Tratador de Objeções</h3>
                  <button 
                    onClick={() => { setObjMsg(""); setObjSegmento(""); setObjInteresse(""); }}
                    className="p-1 text-gray-500 hover:text-white rounded-md hover:bg-[#1C1C21] transition cursor-pointer"
                    title="Limpar campos"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>
                </div>

                {/* Objecao Quick Presets */}
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">
                    Testar objeções comuns:
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      onClick={() => applyObjecaoPreset("money")}
                      className="px-2.5 py-1.5 text-xs bg-[#1C1C21] hover:bg-[#2D2D35] border border-[#2D2D35] rounded-md text-gray-300 hover:text-white transition cursor-pointer"
                    >
                      "Sem Caixa/Dinheiro"
                    </button>
                    <button
                      onClick={() => applyObjecaoPreset("instagram")}
                      className="px-2.5 py-1.5 text-xs bg-[#1C1C21] hover:bg-[#2D2D35] border border-[#2D2D35] rounded-md text-gray-300 hover:text-white transition cursor-pointer"
                    >
                      "Só uso Instagram"
                    </button>
                    <button
                      onClick={() => applyObjecaoPreset("partner")}
                      className="px-2.5 py-1.5 text-xs bg-[#1C1C21] hover:bg-[#2D2D35] border border-[#2D2D35] rounded-md text-gray-300 hover:text-white transition cursor-pointer"
                    >
                      "Preciso ver com o sócio"
                    </button>
                  </div>
                </div>

                {/* Form Fields */}
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 mb-1.5">
                      O que o prospect respondeu de objeção?
                    </label>
                    <textarea
                      value={objMsg}
                      onChange={(e) => setObjMsg(e.target.value)}
                      placeholder="Ex: 'Não temos dinheiro agora', 'Meus clientes só vem por indicação, não preciso disso'..."
                      className="w-full min-h-[120px] text-sm text-white bg-[#1C1C21] border border-[#2D2D35] focus:border-blue-500 focus:bg-[#111114] focus:outline-none rounded-lg p-3 transition"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-gray-400 mb-1.5">
                        Segmento Comercial
                      </label>
                      <select
                        value={objSegmento}
                        onChange={(e) => setObjSegmento(e.target.value)}
                        className="w-full h-10 text-sm text-white bg-[#1C1C21] border border-[#2D2D35] focus:border-blue-500 focus:bg-[#111114] focus:outline-none rounded-lg px-2.5 transition"
                      >
                        <option value="" className="bg-[#1C1C21]">Selecione...</option>
                        <option value="Academia" className="bg-[#1C1C21]">Academia</option>
                        <option value="Cafeteria" className="bg-[#1C1C21]">Cafeteria</option>
                        <option value="Clínica / Consultório" className="bg-[#1C1C21]">Clínica / Consultório</option>
                        <option value="Restaurante" className="bg-[#1C1C21]">Restaurante</option>
                        <option value="Loja local" className="bg-[#1C1C21]">Loja local</option>
                        <option value="Serviços B2B" className="bg-[#1C1C21]">Serviços B2B</option>
                        <option value="Outro" className="bg-[#1C1C21]">Outro segmento</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-400 mb-1.5">
                        Engajamento Estimado
                      </label>
                      <select
                        value={objInteresse}
                        onChange={(e) => setObjInteresse(e.target.value)}
                        className="w-full h-10 text-sm text-white bg-[#1C1C21] border border-[#2D2D35] focus:border-blue-500 focus:bg-[#111114] focus:outline-none rounded-lg px-2.5 transition"
                      >
                        <option value="" className="bg-[#1C1C21]">Selecione...</option>
                        <option value="Alto (engajou, fez perguntas)" className="bg-[#1C1C21]">Alto (estava fluindo bem)</option>
                        <option value="Médio (respondeu mas hesitante)" className="bg-[#1C1C21]">Médio (frio, mas respondeu)</option>
                        <option value="Baixo (resposta fria de 1 palavra)" className="bg-[#1C1C21]">Baixo (com pressa/saco cheio)</option>
                      </select>
                    </div>
                  </div>
                </div>

                {objError && (
                  <div className="flex gap-2 p-3 text-xs bg-rose-955/30 border border-rose-800/50 rounded-lg text-rose-400 font-medium">
                    <BadgeAlert className="h-4 w-4 shrink-0" />
                    <span>{objError}</span>
                  </div>
                )}

                <button
                  onClick={handleObjSubmit}
                  disabled={objLoading}
                  className="w-full py-3 px-4 bg-blue-600 border border-blue-600 hover:bg-blue-500 hover:border-blue-500 text-white rounded-lg font-medium text-sm flex items-center justify-center gap-2 cursor-pointer transition disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-blue-900/10"
                >
                  {objLoading ? (
                    <span className="flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 bg-white rounded-full animate-ping"></span>
                      Desarmando objeção...
                    </span>
                  ) : (
                    <>
                      <ShieldCheck className="h-4 w-4 text-white" />
                      Reverter Objeção B2B
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Results Output Block */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                {objLoading ? (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="bg-[#111114] rounded-xl border border-[#1F1F23] p-12 shadow-sm text-center flex flex-col items-center justify-center space-y-4"
                  >
                    <div className="relative">
                      <div className="h-16 w-16 rounded-full border-4 border-[#1F1F23] border-t-emerald-500 animate-spin"></div>
                      <ShieldCheck className="h-6 w-6 text-emerald-400 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-semibold text-white text-sm">Delineando contra-argumentos...</h4>
                      <p className="text-xs text-gray-500 max-w-sm">
                        O Gemini está aplicando táticas JOLT, desmontando desculpas reflexivas e gerando roteiros de resposta de zero atrito...
                      </p>
                    </div>
                  </motion.div>
                ) : objResult ? (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                  >
                    {/* Header Objection Level */}
                    <div className="bg-[#111114] rounded-xl border border-[#1F1F23] p-5 shadow-sm">
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div className={`h-14 w-14 rounded-xl border flex flex-col items-center justify-center bg-indigo-950/20 border-indigo-850/30`}>
                            <span className="text-xl font-bold font-mono text-indigo-400">{objResult.nota}</span>
                            <span className="text-[9px] uppercase tracking-wider text-gray-500 font-semibold mt-px font-sans">Dificuldade</span>
                          </div>
                          <div>
                            <h4 className="font-bold text-white text-sm">Nível de Complexidade da Objeção</h4>
                            <p className="text-xs text-gray-500 font-sans">Escala de 1 a 10 de resistência do comprador</p>
                          </div>
                        </div>

                        <div className="text-right self-stretch sm:self-auto flex sm:flex-col justify-between items-center sm:items-end border-t sm:border-t-0 border-[#1F1F23] pt-3 sm:pt-0">
                          <span className="text-xs text-gray-500">Significado Real:</span>
                          <span className="text-sm font-semibold truncate text-indigo-400">
                            {objResult.diagnostico}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Proibido vs Recomendado */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-[#111114] rounded-xl border border-[#1F1F23] p-5 shadow-sm space-y-2">
                        <h5 className="text-xs font-semibold uppercase tracking-wider text-[#f87171] flex items-center gap-1.5">
                          <X className="h-3.5 w-3.5 text-rose-450" /> Nunca Diga Isso (Erro Comum)
                        </h5>
                        <p className="text-xs text-gray-300 leading-relaxed">
                          {objResult.prejudicando}
                        </p>
                      </div>

                      <div className="bg-[#111114] rounded-xl border border-[#1F1F23] p-5 shadow-sm space-y-2">
                        <h5 className="text-xs font-semibold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                          <Check className="h-3.5 w-3.5 text-emerald-450" /> Como desarmar a objeção
                        </h5>
                        <p className="text-xs text-gray-300 leading-relaxed">
                          {objResult.melhor_abordagem}
                        </p>
                      </div>
                    </div>

                    {/* SUGGESTED TEXT ANSWER (THE STAR OF TAB 2) */}
                    <div className="bg-[#111114] text-white rounded-xl border border-[#1F1F23] p-6 shadow-md space-y-4">
                      <div className="flex items-center justify-between border-b border-[#1F1F23] pb-3">
                        <h5 className="text-xs font-semibold uppercase tracking-wider text-blue-450 flex items-center gap-1.5">
                          <MessageSquare className="h-3.5 w-3.5 text-blue-450" /> Resposta Brilhante Sugerida (Pronta para WhatsApp)
                        </h5>
                        <button
                          onClick={() => copyToClipboard(objResult.resposta_sugerida, "Tratamento de Objeção")}
                          className="px-2.5 py-1 text-[11px] bg-[#1C1C21] hover:bg-[#2D2D35] border border-[#2D2D35] rounded text-gray-300 transition flex items-center gap-1 cursor-pointer font-sans"
                        >
                          <Copy className="h-3 w-3" />
                          Copiar Resposta
                        </button>
                      </div>

                      <div className="bg-[#0B0B0C] rounded-lg p-4 font-mono text-xs text-gray-300 border border-[#2D2D35] whitespace-pre-wrap leading-relaxed shadow-inner">
                        {objResult.resposta_sugerida}
                      </div>

                      <div className="bg-[#1C1C21]/60 rounded-lg p-3 space-y-1.5 border border-[#2D2D35]/50">
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
                          <Brain className="h-3.5 w-3.5 text-blue-450" />
                          <span>Gatilho Psicológico Usado</span>
                        </div>
                        <p className="text-[11px] text-gray-300 leading-relaxed">
                          {objResult.explicacao_psicologica}
                        </p>
                      </div>
                    </div>

                    {/* Alternative options */}
                    <div className="bg-[#111114] rounded-xl border border-[#1F1F23] p-5 shadow-sm space-y-4">
                      <h5 className="text-xs font-semibold uppercase tracking-wider text-gray-400 flex items-center gap-1.5 border-b border-[#1F1F23] pb-2 font-sans">
                        <Zap className="h-3.5 w-3.5 text-yellow-500" /> Outros Tons e Caminhos de Resposta
                      </h5>

                      <div className="space-y-4 divide-y divide-[#1F1F23]">
                        <div className="space-y-1.5 pt-1">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-white flex items-center gap-1.5">
                              <span className="h-2 w-2 rounded-full bg-blue-500"></span> Opção Consultiva (Foco em Investigar Dores)
                            </span>
                            <button
                              onClick={() => copyToClipboard(objResult.opcao_consultiva, "Objeção Opção Consultiva")}
                              className="text-[11px] text-blue-400 hover:text-blue-300 font-medium cursor-pointer"
                            >
                              Copiar
                            </button>
                          </div>
                          <p className="text-xs text-gray-300 bg-[#1C1C21] border border-[#2D2D35] rounded p-2.5 font-mono leading-relaxed">
                            {objResult.opcao_consultiva}
                          </p>
                        </div>

                        <div className="space-y-1.5 pt-3">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-white flex items-center gap-1.5">
                              <span className="h-2 w-2 rounded-full bg-emerald-500"></span> Opção Segura (Caminho Macio / Empatia)
                            </span>
                            <button
                              onClick={() => copyToClipboard(objResult.opcao_segura, "Objeção Opção Segura")}
                              className="text-[11px] text-blue-400 hover:text-blue-300 font-medium cursor-pointer"
                            >
                              Copiar
                            </button>
                          </div>
                          <p className="text-xs text-gray-300 bg-[#1C1C21] border border-[#2D2D35] rounded p-2.5 font-mono leading-relaxed">
                            {objResult.opcao_segura}
                          </p>
                        </div>

                        <div className="space-y-1.5 pt-3">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-white flex items-center gap-1.5">
                              <span className="h-2 w-2 rounded-full bg-rose-400"></span> Opção Challenger / Provocadora (Alerta Perigo Concorrência)
                            </span>
                            <button
                              onClick={() => copyToClipboard(objResult.opcao_agressiva, "Objeção Opção Challenger")}
                              className="text-[11px] text-blue-400 hover:text-blue-300 font-medium cursor-pointer"
                            >
                              Copiar
                            </button>
                          </div>
                          <p className="text-xs text-gray-300 bg-[#1C1C21] border border-[#2D2D35] rounded p-2.5 font-mono leading-relaxed">
                            {objResult.opcao_agressiva}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Step Meta tags */}
                    <div className="bg-[#1C1C21] rounded-xl border border-[#2D2D35] p-5 space-y-3">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Metodologia Exigida:</span>
                          <p className="text-xs text-gray-300">{objResult.metodologias}</p>
                        </div>
                        <div className="space-y-1">
                          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Direcionamento de Fechamento:</span>
                          <p className="text-xs text-gray-300">{objResult.proximo_passo}</p>
                        </div>
                      </div>
                    </div>

                  </motion.div>
                ) : (
                  <div className="bg-[#111114] rounded-xl border border-dashed border-[#2D2D35] p-12 text-center text-gray-400 space-y-3 shadow-inner">
                    <div className="h-12 w-12 rounded-full bg-[#1C1C21] flex items-center justify-center mx-auto text-gray-300 border border-[#2D2D35]">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-semibold text-white text-sm font-sans">Contorno de Objeções Inteligente</h4>
                      <p className="text-xs text-gray-500 max-w-sm mx-auto font-sans">
                        Escreva acima a desculpa, barreira ou objeção que o prospect apresentou, e a nossa IA gerará contra-argumentos de alto impacto desarmantes.
                      </p>
                    </div>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>
        )}

        {/* TAB 3: GERAR NOVAS MENSAGENS */}
        {activeTab === "gerar" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Form panel */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#111114] rounded-xl border border-[#1F1F23] p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b border-[#1F1F23] pb-3">
                  <h3 className="font-semibold text-white text-md font-sans">Gerador de Roteiros Frios</h3>
                  <button 
                    onClick={() => { setGenSegmento(""); setGenTipo(""); setGenCanal(""); setGenTom(""); setGenContexto(""); }}
                    className="p-1 text-gray-500 hover:text-white rounded-md hover:bg-[#1C1C21] transition cursor-pointer"
                    title="Limpar campos"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>
                </div>

                {/* Form Elements */}
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-gray-400 mb-1.5">
                        Segmento do Prospect *
                      </label>
                      <select
                        value={genSegmento}
                        onChange={(e) => setGenSegmento(e.target.value)}
                        className="w-full h-10 text-sm text-white bg-[#1C1C21] border border-[#2D2D35] focus:border-blue-500 focus:bg-[#111114] focus:outline-none rounded-lg px-2.5 transition"
                      >
                        <option value="" className="bg-[#1C1C21]">Selecione...</option>
                        <option value="Academia" className="bg-[#1C1C21]">Academia</option>
                        <option value="Cafeteria" className="bg-[#1C1C21]">Cafeteria</option>
                        <option value="Clínica Médica / Odonto" className="bg-[#1C1C21]">Clínica Médica/Odonto</option>
                        <option value="Restaurante Local" className="bg-[#1C1C21]">Restaurante Local</option>
                        <option value="Confeitaria / Padaria" className="bg-[#1C1C21]">Confeitaria / Padaria</option>
                        <option value="Loja local de Roupas" className="bg-[#1C1C21]">Loja local / Moda</option>
                        <option value="Imobiliária / Corretores" className="bg-[#1C1C21]">Imobiliária / Corretores</option>
                        <option value="B2B Office / Serviços" className="bg-[#1C1C21]">B2B Escritório</option>
                        <option value="Pet Shop" className="bg-[#1C1C21]">Pet Shop</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-400 mb-1.5">
                        Tipo de Roteiro *
                      </label>
                      <select
                        value={genTipo}
                        onChange={(e) => setGenTipo(e.target.value)}
                        className="w-full h-10 text-sm text-white bg-[#1C1C21] border border-[#2D2D35] focus:border-blue-500 focus:bg-[#111114] focus:outline-none rounded-lg px-2.5 transition"
                      >
                        <option value="" className="bg-[#1C1C21]">Selecione...</option>
                        <option value="Primeiro contato frio (cold outreach)" className="bg-[#1C1C21]">Primeiro contato frio</option>
                        <option value="Follow-up após silêncio" className="bg-[#1C1C21]">Follow-up após silêncio</option>
                        <option value="Mensagem de encerramento temporário" className="bg-[#1C1C21]">Encerramento (Gatilho Perda)</option>
                        <option value="Apresentação de proposta rápida" className="bg-[#1C1C21]">Proposta Expresso</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-gray-400 mb-1.5">
                        Canal Definido *
                      </label>
                      <select
                        value={genCanal}
                        onChange={(e) => setGenCanal(e.target.value)}
                        className="w-full h-10 text-sm text-white bg-[#1C1C21] border border-[#2D2D35] focus:border-blue-500 focus:bg-[#111114] focus:outline-none rounded-lg px-2.5 transition"
                      >
                        <option value="" className="bg-[#1C1C21]">Selecione...</option>
                        <option value="WhatsApp" className="bg-[#1C1C21]">WhatsApp (Super curto)</option>
                        <option value="Instagram Direct" className="bg-[#1C1C21]">Instagram DM (Foco em Rapport)</option>
                        <option value="LinkedIn" className="bg-[#1C1C21]">LinkedIn (Formal/Estratégico)</option>
                        <option value="E-mail" className="bg-[#1C1C21]">E-mail Corporativo</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-400 mb-1.5">
                        Tom de Prospecção
                      </label>
                      <select
                        value={genTom}
                        onChange={(e) => setGenTom(e.target.value)}
                        className="w-full h-10 text-sm text-white bg-[#1C1C21] border border-[#2D2D35] focus:border-blue-500 focus:bg-[#111114] focus:outline-none rounded-lg px-2.5 transition"
                      >
                        <option value="" className="bg-[#1C1C21]">Selecione...</option>
                        <option value="Consultivo (Curiosidade, sem pressão)" className="bg-[#1C1C21]">Consultivo (Perguntas dor)</option>
                        <option value="Direto (Direto ao ponto, benefício claro)" className="bg-[#1C1C21]">Direto e Simples</option>
                        <option value="Baseado em dados (Pesquisa Google e perda)" className="bg-[#1C1C21]">Challenger (Base de dados)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-400 mb-1.5">
                      Contexto Adicional do Negócio (Opcional - Ajuda Muito!)
                    </label>
                    <textarea
                      value={genContexto}
                      onChange={(e) => setGenContexto(e.target.value)}
                      placeholder="Ex: 'O site atual deles no celular está muito quebrado', 'Não aparecem no Google Maps do bairro X'..."
                      className="w-full min-h-[90px] text-sm text-white bg-[#1C1C21] border border-[#2D2D35] focus:border-blue-500 focus:bg-[#111114] focus:outline-none rounded-lg p-3 transition"
                    />
                  </div>
                </div>

                {genError && (
                  <div className="flex gap-2 p-3 text-xs bg-rose-955/30 border border-rose-800/50 rounded-lg text-rose-400 font-medium">
                    <BadgeAlert className="h-4 w-4 shrink-0" />
                    <span>{genError}</span>
                  </div>
                )}

                <button
                  onClick={handleGerarSubmit}
                  disabled={genLoading}
                  className="w-full py-3 px-4 bg-blue-600 border border-blue-600 hover:bg-blue-500 hover:border-blue-500 text-white rounded-lg font-medium text-sm flex items-center justify-center gap-2 cursor-pointer transition disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-blue-900/10"
                >
                  {genLoading ? (
                    <span className="flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 bg-white rounded-full animate-ping"></span>
                      Mapeando copys...
                    </span>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 text-white" />
                      Gerar 3 Roteiros sob Medida
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Results Grid block */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                {genLoading ? (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="bg-[#111114] rounded-xl border border-[#1F1F23] p-12 shadow-sm text-center flex flex-col items-center justify-center space-y-4"
                  >
                    <div className="relative">
                      <div className="h-16 w-16 rounded-full border-4 border-[#1F1F23] border-t-blue-500 animate-spin"></div>
                      <Sparkles className="h-6 w-6 text-blue-500 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-semibold text-white text-sm">Criando abordagens magnéticas...</h4>
                      <p className="text-xs text-gray-500 max-w-sm">
                        O Gemini está elaborando três abordagens comerciais distintas otimizados para o comprimento máximo do {genCanal || "canal selecionado"}...
                      </p>
                    </div>
                  </motion.div>
                ) : genResult ? (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                  >
                    {/* Header Dica de uso */}
                    <div className="bg-indigo-950/20 text-indigo-300 rounded-xl p-5 border border-indigo-900/40 shadow flex items-start gap-3">
                      <HelpingHand className="h-5 w-5 text-indigo-400 shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-400">Dica Prática de Cadência do Gemini</h4>
                        <p className="text-xs leading-relaxed text-indigo-300">{genResult.dica}</p>
                      </div>
                    </div>

                    {/* Versão 1: Consultiva */}
                    <div className="bg-[#111114] rounded-xl border border-[#1F1F23] shadow-sm overflow-hidden">
                      <div className="border-b border-[#1F1F23] bg-[#1C1C21]/30 px-5 py-3.5 flex items-center justify-between">
                        <span className="text-xs font-bold text-white flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full bg-blue-500"></span> Versão 1 — Consultiva (Gera Altíssimo Engajamento)
                        </span>
                        <button
                          onClick={() => copyToClipboard(genResult.versao_1, "Versão 1 — Consultiva")}
                          className="px-2 py-1 text-[11px] bg-[#1C1C21] hover:bg-[#2D2D35] border border-[#2D2D35] rounded-lg text-gray-300 hover:text-white transition flex items-center gap-1 cursor-pointer font-sans font-medium hover:border-slate-400"
                        >
                          <Copy className="h-3 w-3" /> Copiar script
                        </button>
                      </div>
                      <div className="p-5 font-mono text-xs text-gray-300 bg-[#0B0B0C] border-t border-[#1F1F23] whitespace-pre-wrap leading-relaxed shadow-inner">
                        {genResult.versao_1}
                      </div>
                    </div>

                    {/* Versão 2: Direta */}
                    <div className="bg-[#111114] rounded-xl border border-[#1F1F23] shadow-sm overflow-hidden">
                      <div className="border-b border-[#1F1F23] bg-[#1C1C21]/30 px-5 py-3.5 flex items-center justify-between">
                        <span className="text-xs font-bold text-white flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full bg-emerald-500"></span> Versão 2 — Direta e Focada em Benefício Rápido
                        </span>
                        <button
                          onClick={() => copyToClipboard(genResult.versao_2, "Versão 2 — Direta")}
                          className="px-2 py-1 text-[11px] bg-[#1C1C21] hover:bg-[#2D2D35] border border-[#2D2D35] rounded-lg text-gray-300 hover:text-white transition flex items-center gap-1 cursor-pointer font-sans font-medium hover:border-slate-400"
                        >
                          <Copy className="h-3 w-3" /> Copiar script
                        </button>
                      </div>
                      <div className="p-5 font-mono text-xs text-gray-300 bg-[#0B0B0C] border-t border-[#1F1F23] whitespace-pre-wrap leading-relaxed shadow-inner">
                        {genResult.versao_2}
                      </div>
                    </div>

                    {/* Versão 3: Baseada em Dados */}
                    <div className="bg-[#111114] rounded-xl border border-[#1F1F23] shadow-sm overflow-hidden">
                      <div className="border-b border-[#1F1F23] bg-[#1C1C21]/30 px-5 py-3.5 flex items-center justify-between">
                        <span className="text-xs font-bold text-white flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full bg-indigo-500"></span> Versão 3 — Challenger (Baseada em Oportunidade Perdida/Dados)
                        </span>
                        <button
                          onClick={() => copyToClipboard(genResult.versao_3, "Versão 3 — Challenger")}
                          className="px-2 py-1 text-[11px] bg-[#1C1C21] hover:bg-[#2D2D35] border border-[#2D2D35] rounded-lg text-gray-300 hover:text-white transition flex items-center gap-1 cursor-pointer font-sans font-medium hover:border-slate-400"
                        >
                          <Copy className="h-3 w-3" /> Copiar script
                        </button>
                      </div>
                      <div className="p-5 font-mono text-xs text-gray-300 bg-[#0B0B0C] border-t border-[#1F1F23] whitespace-pre-wrap leading-relaxed shadow-inner">
                        {genResult.versao_3}
                      </div>
                    </div>

                  </motion.div>
                ) : (
                  <div className="bg-[#111114] rounded-xl border border-dashed border-[#2D2D35] p-12 text-center text-gray-400 space-y-3 shadow-inner">
                    <div className="h-12 w-12 rounded-full bg-[#1C1C21] flex items-center justify-center mx-auto text-gray-300 border border-[#2D2D35]">
                      <Send className="h-5 w-5" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-semibold text-white text-sm font-sans">Crie Abordagens de Impacto</h4>
                      <p className="text-xs text-gray-500 max-w-sm mx-auto font-sans">
                        Mapeie o nicho e canal nas opções ao lado e o Gemini gerará 3 versões completamente otimizadas prontas para envio, eliminando gargalos de taxa de resposta.
                      </p>
                    </div>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>
        )}

        {/* TAB 4: REFERENCIA RAPIDA METODOLOGIAS */}
        {activeTab === "referencia" && (
          <div className="space-y-8">
            <div className="bg-[#111114] rounded-xl border border-[#1F1F23] p-6 shadow-sm space-y-6">
              <div>
                <h3 className="font-bold text-white text-base flex items-center gap-1.5 border-b border-[#1F1F23] pb-3 font-sans">
                  <BookOpen className="h-5 w-5 text-indigo-400" /> Fundamentos de Vendas B2B Consultivas
                </h3>
                <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                  Todas as análises e scripts gerados pelos nossos algoritmos de IA baseiam-se em anos de consolidação teórica e prática
                  de grandes cientistas de vendas globais. Veja as bases principais:
                </p>
              </div>



              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* SPIN */}
                <div className="border border-[#2D2D35] rounded-xl p-5 space-y-2.5 hover:border-[#3F3F46] hover:bg-[#1C1C21]/20 transition">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 bg-blue-950/40 text-blue-400 border border-blue-900/30 rounded-lg flex items-center justify-center font-bold font-mono text-xs">
                      S
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white leading-tight">SPIN Selling</h4>
                      <p className="text-[10px] text-gray-500 font-medium font-sans">Neil Rackham</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-300 leading-relaxed font-sans">
                    Dividido em quatro grupos de perguntas: <strong>Situacionais</strong> (contexto), <strong>Problema</strong> (descobrir gargalos e dores), <strong>Implicação</strong> (o peso e custo de não resolver o problema), e <strong>Necessidade de Solução</strong> (fazer o lead visualizar o valor da mudança). Proíbe a abordagem direta antes da revelação de dores claras.
                  </p>
                </div>

                {/* Challenger Sale */}
                <div className="border border-[#2D2D35] rounded-xl p-5 space-y-2.5 hover:border-[#3F3F46] hover:bg-[#1C1C21]/20 transition">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 bg-indigo-950/40 text-indigo-400 border border-indigo-900/30 rounded-lg flex items-center justify-center font-bold font-mono text-xs">
                      C
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white leading-tight">Challenger Sale (A Venda Desafiadora)</h4>
                      <p className="text-[10px] text-gray-500 font-medium font-sans">Matthew Dixon & Brent Adamson</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-300 leading-relaxed font-sans">
                    O vendedor não é um passivo construtor de relacionamentos amigáveis, mas sim um <strong>desafiador</strong>. Ele educa o cliente, ensina novos horizontes para o setor, assume o controle e customiza a mensagem focado em oportunidade perdida e inércia do lead (custo da inação).
                  </p>
                </div>

                {/* Sandler */}
                <div className="border border-[#2D2D35] rounded-xl p-5 space-y-2.5 hover:border-[#3F3F46] hover:bg-[#1C1C21]/20 transition">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 bg-amber-950/40 text-amber-400 border border-amber-900/30 rounded-lg flex items-center justify-center font-bold font-mono text-xs">
                      Sa
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white leading-tight">Sandler Selling System</h4>
                      <p className="text-[10px] text-gray-500 font-medium font-sans">David Sandler</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-300 leading-relaxed font-sans">
                    Baseado no desarmamento profissional. Defende a inversão de papéis: o vendedor qualifica o lead, buscando razões sinceras pelas quais a empresa <i>não deveria ou deveria</i> comprar. Estabelece "Contratos Prévios" (regras do jogo) e minimiza de maneira radical a bajulação.
                  </p>
                </div>

                {/* Fanatical Prospecting */}
                <div className="border border-[#2D2D35] rounded-xl p-5 space-y-2.5 hover:border-[#3F3F46] hover:bg-[#1C1C21]/20 transition">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 bg-rose-955/40 text-rose-400 border border-rose-900/30 rounded-lg flex items-center justify-center font-bold font-mono text-xs">
                      F
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white leading-tight">Fanatical Prospecting</h4>
                      <p className="text-[10px] text-gray-500 font-medium font-sans">Jeb Blount</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-300 leading-relaxed font-sans">
                    Consistência matemática e rigidez mental. Prega a prospecção multicanal incansável (telefone, e-mail, redes e visitas). Estabelece a "Regra dos 30 dias" (os leads prospectados hoje sustentam o pipeline de 30 dias) e cadências cirúrgicas de follow-ups persistentes estruturados.
                  </p>
                </div>

              </div>
            </div>

            <div className="bg-[#111114] rounded-xl border border-[#1F1F23] p-6 shadow-sm space-y-6">
              <div>
                <h3 className="font-bold text-white text-base flex items-center gap-1.5 border-b border-[#1F1F23] pb-3 font-sans">
                  <ChevronRight className="h-5 w-5 text-indigo-400" /> Sequência Ideal de Cadência com Lead Frio
                </h3>
                <p className="text-xs text-gray-400 mt-2 font-sans">
                  Eis a estrutura de maior conversão para agências ou freelancers vendendo serviços no WhatsApp/Instagram DM:
                </p>
              </div>

              <div className="relative border-l-2 border-[#1F1F23] ml-4 pl-6 space-y-6">
                
                <div className="relative">
                  <span className="absolute -left-[31px] top-0.5 h-4 w-4 rounded-full bg-blue-600 border-4 border-[#0B0B0C]"></span>
                  <div className="space-y-1">
                    <strong className="text-xs text-white">Dia 1: Abertura Invasiva Zero (WhatsApp / DM)</strong>
                    <p className="text-xs text-gray-300 leading-relaxed font-sans">
                      Texto com no máximo 4 linhas. Meta: obter uma única resposta amigável. Não mande links de portfólio nem ofereça o produto. Use perguntas de Situação/Problema (ex: "Seus clientes chegam mais por indicação ou busca local do Google?").
                    </p>
                  </div>
                </div>

                <div className="relative">
                  <span className="absolute -left-[31px] top-0.5 h-4 w-4 rounded-full bg-indigo-600 border-4 border-[#0B0B0C]"></span>
                  <div className="space-y-1">
                    <strong className="text-xs text-white">Dia 3: Diálogo Construtivo ou Diagnóstico Gratuito</strong>
                    <p className="text-xs text-gray-300 leading-relaxed font-sans">
                      Se o lead respondeu, qualifique as dores. Se ignorou, envie um vídeo curto de 30 segundos com um diagnóstico rápido do negócio dele de forma visual, ou envie um dado de erro da concorrência direta no Google Maps (Challenger Sale).
                    </p>
                  </div>
                </div>

                <div className="relative">
                  <span className="absolute -left-[31px] top-0.5 h-4 w-4 rounded-full bg-amber-600 border-4 border-[#0B0B0C]"></span>
                  <div className="space-y-1">
                    <strong className="text-xs text-white">Dia 7: Apresentação de Valor Prático</strong>
                    <p className="text-xs text-gray-300 leading-relaxed font-sans">
                      Envie uma analogia simples de mudança no faturamento. Mostre casos rápidos de sucesso semelhantes e proponha uma agenda rápida de 10 minutos para tirar dúvidas, deixando a decisão do lado dele (Sandler Selling).
                    </p>
                  </div>
                </div>

                <div className="relative">
                  <span className="absolute -left-[31px] top-0.5 h-4 w-4 rounded-full bg-gray-500 border-4 border-[#0B0B0C]"></span>
                  <div className="space-y-1">
                    <strong className="text-xs text-white">Dia 14: Mensagem de Quebra de Contato (Encerramento)</strong>
                    <p className="text-xs text-gray-300 leading-relaxed font-sans">
                      "Rapport Reverso". Enuncie que você entende que o momento não é ideal, e está retirando ele do fluxo comercial para não incomodar. Essa é a mensagem de prospecção que mais recebe respostas positivas devido à urgência de perda inconsciente!
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}
        {activeTab === "qualificar" && (
  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
    {/* Form */}
    <div className="lg:col-span-5 space-y-6">
      <div className="bg-[#111114] rounded-xl border border-[#1F1F23] p-6 shadow-sm space-y-4">
        <h3 className="font-semibold text-white text-md font-sans border-b border-[#1F1F23] pb-3">
          Qualificação Revenue Architect
        </h3>
        
        <div className="space-y-3">
          <input 
            placeholder="Nome da Empresa" 
            className="w-full h-10 text-sm text-white bg-[#1C1C21] border border-[#2D2D35] rounded-lg px-3"
            value={qualData.nomeEmpresa}
            onChange={e => setQualData({...qualData, nomeEmpresa: e.target.value})}
          />
          
          <select
            value={qualData.segmento}
            onChange={e => setQualData({...qualData, segmento: e.target.value})}
            className="w-full h-10 text-sm text-white bg-[#1C1C21] border border-[#2D2D35] rounded-lg px-2.5"
          >
            <option value="">Selecione o Segmento...</option>
            <option value="Clínica Médica / Odonto">Clínica Médica / Odonto</option>
            <option value="Restaurante Local">Restaurante Local</option>
            <option value="Academia">Academia</option>
            <option value="Imobiliária / Corretores">Imobiliária / Corretores</option>
            <option value="Pet Shop">Pet Shop</option>
            <option value="Loja local de Roupas">Loja local / Moda</option>
            <option value="B2B Office / Serviços">B2B Escritório</option>
          </select>

          <div className="grid grid-cols-2 gap-3">
            <input 
              type="number"
              placeholder="Faturamento Anual (R$)" 
              className="w-full h-10 text-sm text-white bg-[#1C1C21] border border-[#2D2D35] rounded-lg px-3"
              value={qualData.faturamentoAnual}
              onChange={e => setQualData({...qualData, faturamentoAnual: e.target.value})}
            />
            <input 
              placeholder="Cidade" 
              className="w-full h-10 text-sm text-white bg-[#1C1C21] border border-[#2D2D35] rounded-lg px-3"
              value={qualData.cidade}
              onChange={e => setQualData({...qualData, cidade: e.target.value})}
            />
          </div>

          <div className="space-y-2 pt-2">
            <label className="text-xs font-semibold text-gray-400">Sinais de Presença Digital</label>
            <div className="grid grid-cols-2 gap-2">
              <label className="flex items-center gap-2 text-xs text-gray-300 bg-[#1C1C21] p-2 rounded border border-[#2D2D35] cursor-pointer">
                <input type="checkbox" checked={qualData.temSite} onChange={e => setQualData({...qualData, temSite: e.target.checked})} />
                Tem Site
              </label>
              <label className="flex items-center gap-2 text-xs text-gray-300 bg-[#1C1C21] p-2 rounded border border-[#2D2D35] cursor-pointer">
                <input type="checkbox" checked={qualData.siteModerno} onChange={e => setQualData({...qualData, siteModerno: e.target.checked})} />
                Site Moderno
              </label>
              <label className="flex items-center gap-2 text-xs text-gray-300 bg-[#1C1C21] p-2 rounded border border-[#2D2D35] cursor-pointer">
                <input type="checkbox" checked={qualData.noGoogleMaps} onChange={e => setQualData({...qualData, noGoogleMaps: e.target.checked})} />
                No Google Maps
              </label>
              <label className="flex items-center gap-2 text-xs text-gray-300 bg-[#1C1C21] p-2 rounded border border-[#2D2D35] cursor-pointer">
                <input type="checkbox" checked={qualData.investeAds} onChange={e => setQualData({...qualData, investeAds: e.target.checked})} />
                Investe em Ads
              </label>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-gray-400">Performance do Site</label>
            <select
              value={qualData.pageSpeed}
              onChange={e => setQualData({...qualData, pageSpeed: e.target.value})}
              className="w-full h-10 text-sm text-white bg-[#1C1C21] border border-[#2D2D35] rounded-lg px-2.5"
            >
              <option value="sem_site">Sem Site</option>
              <option value="lento">Lento no Mobile</option>
              <option value="medio">Médio</option>
              <option value="rapido">Rápido</option>
            </select>
          </div>

          <div className="space-y-2 pt-2 border-t border-[#1F1F23]">
            <label className="text-xs font-semibold text-gray-400">Dados COI (Opcional)</label>
            <div className="grid grid-cols-2 gap-3">
              <input 
                type="number"
                placeholder="Buscas/mês no Google" 
                className="w-full h-10 text-sm text-white bg-[#1C1C21] border border-[#2D2D35] rounded-lg px-3"
                value={qualData.buscasMensais}
                onChange={e => setQualData({...qualData, buscasMensais: e.target.value})}
              />
              <input 
                type="number"
                placeholder="Ticket Médio (R$)" 
                className="w-full h-10 text-sm text-white bg-[#1C1C21] border border-[#2D2D35] rounded-lg px-3"
                value={qualData.ticketMedio}
                onChange={e => setQualData({...qualData, ticketMedio: e.target.value})}
              />
            </div>
          </div>
        </div>

        {qualError && (
          <div className="flex gap-2 p-3 text-xs bg-rose-950/30 border border-rose-800/50 rounded-lg text-rose-400 font-medium">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>{qualError}</span>
          </div>
        )}

        <button
          onClick={async () => {
            if (!qualData.segmento) { setQualError("Selecione um segmento."); return; }
            setQualLoading(true); setQualError(null); setQualResult(null);
            try {
              const res = await fetch('/api/qualificar-lead', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  nomeEmpresa: qualData.nomeEmpresa,
                  segmento: qualData.segmento,
                  faturamentoAnual: Number(qualData.faturamentoAnual) || 0,
                  presencaDigital: {
                    temSite: qualData.temSite,
                    siteModerno: qualData.siteModerno,
                    noGoogleMaps: qualData.noGoogleMaps,
                    redesSociaisAtivas: false
                  },
                  performance: { pageSpeedMobile: qualData.pageSpeed, mobileFriendly: false },
                  anuncios: { investeAds: qualData.investeAds, destinoQuebrado: false, temLandingPage: false },
                  reviews: { quantidade: Number(qualData.reviews) || 0 },
                  coi: qualData.buscasMensais && qualData.ticketMedio ? {
                    buscasMensais: Number(qualData.buscasMensais),
                    taxaClique: 3,
                    ticketMedio: Number(qualData.ticketMedio)
                  } : undefined
                })
              });
              if (!res.ok) throw new Error('Erro na qualificação');
              const data = await res.json();
              setQualResult(data);
            } catch (err: any) {
              setQualError(err.message);
            } finally {
              setQualLoading(false);
            }
          }}
          disabled={qualLoading}
          className="w-full py-3 px-4 bg-blue-600 border border-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium text-sm flex items-center justify-center gap-2 cursor-pointer transition disabled:opacity-50"
        >
          {qualLoading ? 'Calculando Scores...' : 'Qualificar Lead'}
        </button>
      </div>
    </div>

    {/* Results Dashboard */}
    <div className="lg:col-span-7">
      <AnimatePresence mode="wait">
        {qualLoading ? (
          <motion.div className="bg-[#111114] rounded-xl border border-[#1F1F23] p-12 text-center">
            <div className="h-16 w-16 rounded-full border-4 border-[#1F1F23] border-t-blue-500 animate-spin mx-auto mb-4"></div>
            <p className="text-sm text-gray-400">Calculando Opportunity Score, Auditory Score e COI...</p>
          </motion.div>
        ) : qualResult ? (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            
            {/* ICP Badge */}
            <div className={`p-4 rounded-xl border flex items-center gap-3 ${
              qualResult.icp.excluido ? 'bg-rose-950/20 border-rose-800/40 text-rose-400' :
              qualResult.icp.status === 'Excelente' ? 'bg-emerald-950/20 border-emerald-800/40 text-emerald-400' :
              'bg-amber-950/20 border-amber-800/40 text-amber-400'
            }`}>
              {qualResult.icp.excluido ? <AlertTriangle className="h-5 w-5" /> : <CheckCircle2 className="h-5 w-5" />}
              <div>
                <span className="text-sm font-bold">ICP: {qualResult.icp.status}</span>
                <p className="text-xs opacity-80">{qualResult.icp.motivo}</p>
              </div>
            </div>

            {/* Opportunity Score Gauge */}
            <div className="bg-[#111114] rounded-xl border border-[#1F1F23] p-5">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-sm font-bold text-white">Opportunity Score</h4>
                <span className={`px-2 py-1 rounded text-xs font-bold ${
                  qualResult.opportunityScore.tier === 'P1' ? 'bg-emerald-500/20 text-emerald-400' :
                  qualResult.opportunityScore.tier === 'P2' ? 'bg-amber-500/20 text-amber-400' :
                  'bg-rose-500/20 text-rose-400'
                }`}>
                  {qualResult.opportunityScore.tier} — {qualResult.opportunityScore.cadencia}
                </span>
              </div>
              
              <div className="relative h-4 bg-[#1C1C21] rounded-full overflow-hidden mb-2">
                <div 
                  className={`absolute top-0 left-0 h-full rounded-full transition-all duration-1000 ${
                    qualResult.opportunityScore.total >= 75 ? 'bg-emerald-500' :
                    qualResult.opportunityScore.total >= 50 ? 'bg-amber-500' : 'bg-rose-500'
                  }`}
                  style={{ width: `${qualResult.opportunityScore.total}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-gray-500 font-mono">
                <span>0</span>
                <span className="text-white font-bold">{qualResult.opportunityScore.total}/100</span>
                <span>100</span>
              </div>
              
              {/* Breakdown */}
              <div className="grid grid-cols-2 gap-2 mt-4">
                {Object.entries(qualResult.opportunityScore.breakdown).map(([key, val]) => (
                  <div key={key} className="bg-[#1C1C21] p-2 rounded border border-[#2D2D35]">
                    <span className="text-[10px] uppercase text-gray-500">{key}</span>
                    <div className="text-sm font-mono text-white">{val} pts</div>
                  </div>
                ))}
              </div>
            </div>

            {/* COI Card */}
            {qualResult.coi && (
              <div className="bg-[#111114] rounded-xl border border-[#1F1F23] p-5">
                <div className="flex items-center gap-2 mb-2 text-rose-400">
                  <TrendingDown className="h-5 w-5" />
                  <h4 className="text-sm font-bold">Custo da Inação (COI)</h4>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-xs text-gray-500">Perda Estimada/Mês</span>
                    <p className="text-lg font-mono text-white">R$ {qualResult.coi.perdaMensal.toLocaleString('pt-BR')}</p>
                  </div>
                  <div>
                    <span className="text-xs text-gray-500">Perda Estimada/Ano</span>
                    <p className="text-lg font-mono text-rose-400">R$ {qualResult.coi.perdaAnual.toLocaleString('pt-BR')}</p>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-2">{qualResult.coi.premissas}</p>
              </div>
            )}

            {/* Next Step */}
            <div className="bg-blue-950/20 rounded-xl border border-blue-900/40 p-5">
              <h4 className="text-sm font-bold text-blue-400 mb-2">Próximo Passo Recomendado</h4>
              <div className="flex items-start gap-3">
                <div className="bg-blue-500/20 p-2 rounded-lg">
                  <ArrowRight className="h-4 w-4 text-blue-400" />
                </div>
                <div>
                  <p className="text-sm text-white font-medium">{qualResult.proximoPasso.acao}</p>
                  <div className="flex gap-2 mt-1">
                    <span className="text-[10px] bg-[#1C1C21] px-2 py-1 rounded text-gray-300 border border-[#2D2D35]">
                      Canal: {qualResult.proximoPasso.canal}
                    </span>
                    <span className="text-[10px] bg-[#1C1C21] px-2 py-1 rounded text-gray-300 border border-[#2D2D35]">
                      {qualResult.proximoPasso.etapaCadencia}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mt-2">{qualResult.proximoPasso.justificativa}</p>
                </div>
              </div>
            </div>

            {/* Gancho + Generate Message Button */}
            <div className="bg-[#111114] rounded-xl border border-[#1F1F23] p-5">
              <h4 className="text-xs font-bold text-gray-400 uppercase mb-2">Gancho Sugerido</h4>
              <p className="text-sm text-gray-300 italic mb-4">"{qualResult.ganchoSugerido}"</p>
              
              <button
                onClick={() => {
                  setGenSegmento(qualData.segmento);
                  setGenTipo('Primeiro contato frio (cold outreach)');
                  setGenCanal(qualResult.proximoPasso.canal === 'Nenhum' ? 'WhatsApp' : qualResult.proximoPasso.canal);
                  setGenTom('Consultivo (Curiosidade, sem pressão)');
                  setGenContexto(`Lead qualificado: OS ${qualResult.opportunityScore.total}, COI R$${qualResult.coi?.perdaMensal}/mês. Gancho: ${qualResult.ganchoSugerido}`);
                  setActiveTab('gerar');
                }}
                className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition"
              >
                <Sparkles className="h-4 w-4" />
                Gerar Mensagem Contextual para este Lead
              </button>
            </div>

          </motion.div>
        ) : (
          <div className="bg-[#111114] rounded-xl border border-dashed border-[#2D2D35] p-12 text-center text-gray-400">
            <BarChart3 className="h-12 w-12 mx-auto mb-4 text-gray-600" />
            <h4 className="font-semibold text-white text-sm">Qualificação Determinística</h4>
            <p className="text-xs text-gray-500 max-w-sm mx-auto mt-2">
              Preencha os dados do lead para calcular o Opportunity Score, Auditory Score e COI. Receba o próximo passo exato e um gancho personalizado.
            </p>
          </div>
        )}
      </AnimatePresence>
    </div>
  </div>
)}

      </main>

      {/* Modern Compact Foot */}
      <footer className="bg-[#0B0B0C] text-gray-500 py-8 border-t border-[#1F1F23] text-center text-xs mt-12 font-sans">
        <p className="text-gray-400">© 2026 SalesB2B Expert. Inteligência artificial integrada de forma transparente.</p>
        <p className="text-[10px] text-gray-600 mt-1">Todos os scripts gerados baseiam-se em metodologias comprovadas e devem ser adaptados às premissas locais.</p>
      </footer>
    </div>
  );
}

/**
 * IMPORTANTE:
 * - O GEMINI_API_KEY fica SOMENTE no servidor (Vercel Environment Variables).
 * - O front chama /api/gemini para gerar conteúdo.
 */

export type CaseAnalysis = {
  probabilidade: number;
  risco: "BAIXO" | "MEDIO" | "ALTO" | string;
  recomendacao: string;
};

async function postJSON<T>(url: string, body: any): Promise<T> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const txt = await res.text().catch(() => "");
    throw new Error(`HTTP ${res.status}: ${txt}`);
  }

  return (await res.json()) as T;
}

/**
 * Módulo de Inteligência Artificial para Geração de Conteúdo Deep Jurídico
 */
export class LegalAIService {
  static async generateDeepArticle(title: string, category: string): Promise<string> {
    try {
      const data = await postJSON<{ text: string }>("/api/gemini", {
        action: "generateDeepArticle",
        title,
        category,
      });
      return data.text || "";
    } catch {
      return "Nosso sistema de IA está em manutenção. Por favor, tente novamente mais tarde.";
    }
  }

  static async analyzeCaseSuccess(caseDetails: string): Promise<CaseAnalysis> {
    try {
      const data = await postJSON<CaseAnalysis>("/api/gemini", {
        action: "analyzeCaseSuccess",
        caseDetails,
      });
      return data;
    } catch {
      return { probabilidade: 50, risco: "MEDIO", recomendacao: "Análise técnica presencial recomendada." };
    }
  }
}

export const getLegalAssistantResponse = async (userMsg: string): Promise<string> => {
  try {
    const data = await postJSON<{ text: string }>("/api/gemini", {
      action: "getLegalAssistantResponse",
      userMsg,
    });
    return data.text || "Lamentamos, mas não conseguimos processar sua dúvida agora.";
  } catch {
    return "Nosso sistema de IA está em manutenção. Por favor, aguarde alguns minutos ou fale conosco via WhatsApp.";
  }
};

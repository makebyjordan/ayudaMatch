import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Initialize GoogleGenAI client (Server-Side Only!)
const apiKey = process.env.GEMINI_API_KEY;
const hasRealKey = apiKey && apiKey !== "MY_GEMINI_API_KEY" && apiKey.trim() !== "";

let ai: GoogleGenAI | null = null;
if (hasRealKey) {
  try {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    console.log("Successfully initialized Gemini AI Client side-by-side with telemetry.");
  } catch (error) {
    console.error("Failed to load GoogleGenAI client:", error);
  }
} else {
  console.log("No real GEMINI_API_KEY provided or it was set to dummy content. Running with simulated fallback.");
}

// ----------------------------------------------------
// API ENDPOINTS
// ----------------------------------------------------

/**
 * Endpoint to check system status
 */
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    aiEnabled: !!ai,
    environment: process.env.NODE_ENV || "development"
  });
});

/**
 * Generate a complete custom draft/narrative based on company profile & grant characteristics
 */
app.post("/api/ai/generate", async (req, res) => {
  const { grantTitle, companyName, companyProfile, sectionRequested, extraNotes } = req.body;

  if (!grantTitle || !companyName) {
    return res.status(400).json({ error: "Missing required parameters: grantTitle, companyName" });
  }

  const prompt = `Genera un borrador técnico y profesional formal (en español) para una ayuda pública.
  Ayuda/Subvención: "${grantTitle}"
  Empresa solicitante: "${companyName}"
  Perfil de la empresa:
  - Sector: ${companyProfile?.sector || "General"}
  - Tipo: ${companyProfile?.businessType || "Pyme"}
  - Empleados: ${companyProfile?.employeesCount || "Varios"}
  - Facturación Anual: ${companyProfile?.annualRevenue ? companyProfile.annualRevenue + " €" : "No especificada"}
  - Necesidades identificadas: ${(companyProfile?.needs || []).join(", ") || "Ninguna especial"}
  - Inversión planeada: ${companyProfile?.plannedInvestment?.amount ? companyProfile.plannedInvestment.amount + " €" : "No especificada"}

  Sección solicitada del borrador: "${sectionRequested || "Memoria Técnica Completa"}"
  Instrucciones adicionales: "${extraNotes || "Ninguna"}"

  Por favor, proporciona el borrador simulado en texto claro, bien estructurado con secciones numeradas o títulos legibles (en formato Markdown o texto estructurado). El tono debe ser altamente profesional, técnico, convincente y alineado con los criterios de concesión de ayudas en España.
  Al final, añade una sección opcional breve llamada "Sugerencia de IA:" entre comillas que ofrezca consejos estratégicos de optimización para redactar mejor este apartado basado en el perfil de la empresa.`;

  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: "Eres un consultor experto en España experto en subvenciones públicas, optimización del perfil de pymes y redacción de memorias técnicas para Red.es, CDTI, ENISA y fondos europeos. Redactas de forma excelente."
        }
      });

      const generatedText = response.text;
      return res.json({ text: generatedText, apiUsed: "gemini-3.5-flash" });
    } catch (error: any) {
      console.error("Gemini API generation error:", error);
      // Fallback below if API fails
    }
  }

  // Fallback / Simulated AI response when API is not present or failed
  console.log("Serving simulated fallback generation...");
  const simulatedResponse = `PROYECTO DE SOLICITUD DE AYUDA: ${grantTitle}
EMPRESA SOLICITANTE: ${companyName}
RESTA ALINEACIÓN CON EL SECTOR: ${companyProfile?.sector || "Industrial / Tecnológico"}

---

### 1. ALINEACIÓN ESTRATÉGICA Y RESUMEN EJECUTIVO

El presente plan está diseñado para optimizar de forma integral los procesos operativos de ${companyName}. Reconociendo la relevancia del fondo "${grantTitle}", se plantea la adopción de infraestructuras avanzadas y la adquisición de herramientas de soporte técnico que posibiliten expandir nuestra huella de valor.

*   **Objetivo Operativo:** Integrar soluciones digitales alineadas con tecnología sostenible capaz de elevar nuestra productividad media en un 18%.
*   **Aportación de Valor:** Creación de un marco estructurado que dota a la dirección de informes de decisión detallados y mitiga el riesgo de caídas de servicio.

### 2. PLAN DE INVERSIONES Y JUSTIFICACIÓN PRESUPUESTARIA

Dadas las necesidades de la empresa en "${(companyProfile?.needs || ["Digitalización", "Optimización"]).join(", ")}", la inversión prevista por importe estimado de ${companyProfile?.plannedInvestment?.amount || "45.000"} € se distribuirá estrictamente entre las siguientes partidas operativas elegibles:

1.  **Implantación Informática Especializada (%70 del total):** Adquisición de licencias válidas de software de alto impacto para la trazabilidad.
2.  **Consultoría Externa Homologada (%30 del total):** Formación del equipo humano y parametrización de flujos de control.

### 3. IMPACTO ECONÓMICO Y DE EMPLEO LOCAL

La consolidación de este plan permitirá a ${companyName} mantener la estabilidad de su plantilla de ${companyProfile?.employeesCount || "15"} empleados e incorporar nuevos técnicos especializados que incrementarán nuestra solvencia comercial y capacidad exportadora en la comunidad autónoma.

Sugerencia de IA:
"Excelente planteamiento inicial. Recuerda detallar de forma específica la marca del software que deseas adquirir y cómo encaja con la normativa de minimis para evitar requerimientos de subsanación."`;

  return res.json({ text: simulatedResponse, apiUsed: "simulated-engine" });
});

/**
 * Improve or adapt a fragment of text inside the editor using the context of a grant
 */
app.post("/api/ai/improve", async (req, res) => {
  const { text, command, grantTitle, companyProfile } = req.body;

  if (!text || !command) {
    return res.status(400).json({ error: "Missing required parameters: text, command" });
  }

  const prompt = `Mejora y reescribe el siguiente texto para una memoria de subvención.
  Texto Original:
  """
  ${text}
  """

  Acción a realizar: "${command}" (e.g. mejorar redacción, resumir, adaptar a bases, expandir puntos técnicos)
  Ayuda objetivo: "${grantTitle || "Subvención Pública"}"
  Perfil de la pyme:
  - Actividad: ${companyProfile?.sector || "Pyme"}
  - Tipo: ${companyProfile?.businessType || "Empresa"}

  Devuelve el texto ya corregido y optimizado, manteniendo un tono formal, claro y adaptado a lo que busca un evaluador público comercial español.`;

  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt
      });
      return res.json({ text: response.text, apiUsed: "gemini-3.5-flash" });
    } catch (error) {
      console.error("Gemini API improve error:", error);
    }
  }

  // Fallback / Simulated Text Improvement
  let improvedText = text;
  if (command.toLowerCase().includes("mejorar")) {
    improvedText = `[Versión Mejorada por IA]
    
    Adicionalmente a los objetivos planteados inicialmente, implementaremos una exhaustiva auditoría de procesos digitales que garantizará la interoperabilidad industrial. Este proyecto se ejecutará de conformidad con las bases reguladoras de la convocatoria "${grantTitle || "Kit Digital"}", asegurando un retorno de inversión optimizado y el cumplimiento estricto del principio de 'no causar un perjuicio significativo al medio ambiente' (DNSH).`;
  } else if (command.toLowerCase().includes("adaptar")) {
    improvedText = `[Versión Adaptada a bases de ${grantTitle || "subvención"}]
    
    En cumplimiento directo con los requisitos establecidos en las bases oficiales del organismo convocante, el proyecto de inversión descrito de ${companyProfile?.plannedInvestment?.amount || "35.000"}€ se focalizará exclusivamente en gastos subvencionables de personal técnico y adquisición de activos indispensables recogidos en la sección de costes catalogados de la convocatoria.`;
  } else {
    improvedText = `[Resumen Ejecutivo IA]
    
    El proyecto plantea digitalizar las operaciones principales de la empresa mediante la adquisición de licencias y asesoría estratégica por un total subvencionable estimado en el marco del programa.`;
  }

  return res.json({ text: improvedText, apiUsed: "simulated-engine" });
});

/**
 * Custom simulation of matching logic
 */
app.post("/api/matching/simulated", (req, res) => {
  const { profile, grant } = req.body;

  if (!profile || !grant) {
    return res.status(400).json({ error: "Missing parameters: profile, grant" });
  }

  // Implement complex scoring algorithm based on matching rules
  let score = 50; // base score
  const reasons: string[] = [];

  // 1. Region check
  if (grant.region) {
    if (profile.region && profile.region.toLowerCase() === grant.region.toLowerCase()) {
      score += 25;
      reasons.push(`Ubicación perfecta: Tu sede en ${profile.region} es la región destinataria elegible de esta convocatoria.`);
    } else {
      score -= 20;
      reasons.push(`Aviso de región: La ayuda está especificada para ${grant.region}, mientras que tu perfil indica ${profile.region || "otra región"}.`);
    }
  } else {
    score += 15;
    reasons.push("Ámbito Nacional: Esta convocatoria estatal cubre a empresas de toda España sin restricciones geográficas.");
  }

  // 2. Sector check
  const grantCat = (grant.category || "").toLowerCase();
  const profileNeeds = (profile.needs || []).map((n: string) => n.toLowerCase());

  if (profileNeeds.includes(grantCat)) {
    score += 20;
    reasons.push(`Necesidad alineada: Has indicado tener necesidades en "${grant.category}", que es exactamente la categoría de esta ayuda.`);
  }

  // 3. Size / Business Type check
  const bType = (profile.businessType || "").toLowerCase();
  const beneficiaries = (grant.beneficiaries || []).map((b: string) => b.toLowerCase());
  
  const isPymeMatch = beneficiaries.some((b: string) => b.includes("pyme") || b.includes("pequeña empresa") || b.includes("autónomo"));
  if (isPymeMatch && (bType === "pyme" || bType === "microempresa" || bType === "autónomo" || bType === "startup")) {
    score += 15;
    reasons.push(`Tamaño corporativo: Tu tipo de empresa corporativa (${profile.businessType}) cumple plenamente el espectro de beneficiarios permitidos.`);
  }

  // Limit score range
  score = Math.max(25, Math.min(100, score));

  let compatibilityLevel = "Compatible";
  if (score >= 90) compatibilityLevel = "Excelente compatibilidad";
  else if (score >= 70) compatibilityLevel = "Compatible";
  else if (score >= 50) compatibilityLevel = "Revisar requisitos";
  else compatibilityLevel = "Baja compatibilidad";

  return res.json({
    score,
    level: compatibilityLevel,
    reasons: reasons.length > 0 ? reasons : ["La ayuda encaja de forma genérica con pymes activas del sector de tu actividad."]
  });
});


// ----------------------------------------------------
// VITE OR STATIC HANDLING FOR PRODUCTION & DEV
// ----------------------------------------------------

async function start() {
  if (process.env.NODE_ENV !== "production") {
    // Development Mode: Register Vite as a middleware
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Registered Vite development middleware.");
  } else {
    // Production Mode: Serve built files
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving static production assets from dist/");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running in ${process.env.NODE_ENV || "development"} mode.`);
    console.log(`Access application at: http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error("Failed to start server:", err);
});

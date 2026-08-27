import { GoogleGenerativeAI } from "@google/generative-ai";

// Retrieves the API key, checking localStorage first, then falling back to env variables.
export const getApiKey = () => {
  const savedKey = localStorage.getItem("gemini_api_key");
  if (savedKey) return savedKey;
  return import.meta.env.VITE_GEMINI_API_KEY || "";
};

// Instantiates the GoogleGenerativeAI instance.
const getGenAI = () => {
  const key = getApiKey();
  if (!key) {
    throw new Error("Missing Gemini API Key. Please configure it in Settings or environment variables.");
  }
  return new GoogleGenerativeAI(key);
};

// Standard JSON generator with fallback parsing.
const generateJSON = async (prompt, systemInstruction = "") => {
  const genAI = getGenAI();
  const model = genAI.getGenerativeModel({
    model: "gemini-3.5-flash",
    systemInstruction: systemInstruction || "You are an expert startup strategist and consultant. Provide precise, high-quality, professional startup plan insights."
  });

  const result = await model.generateContent({
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    generationConfig: {
      responseMimeType: "application/json",
      temperature: 0.7,
    }
  });

  const responseText = result.response.text();
  if (!responseText) {
    throw new Error("Empty response received from Gemini API.");
  }

  try {
    return JSON.parse(responseText);
  } catch (e) {
    // If it fails to parse (e.g. contains markdown blocks), attempt clean-up
    const cleanedText = responseText
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .trim();
    try {
      return JSON.parse(cleanedText);
    } catch (innerError) {
      console.error("Gemini raw response was:", responseText);
      throw new Error("Failed to parse Gemini response as JSON. Please try again.");
    }
  }
};

/**
 * 1. AI STARTUP IDEA GENERATOR
 * Generates a full startup concept based on form inputs or simple prompt.
 */
export const generateStartupIdea = async (options) => {
  const { industry, problem, targetAudience, location, budget, interests, additionalInstructions, simplePrompt } = options;

  let prompt = "";
  if (simplePrompt) {
    prompt = `Create a complete startup plan concept based on this simple prompt: "${simplePrompt}".`;
  } else {
    prompt = `Create a complete startup plan concept with the following specifications:
- Industry: ${industry || "Any"}
- Core Problem: ${problem || "Any"}
- Target Audience: ${targetAudience || "Any"}
- Location/Market: ${location || "Global"}
- Startup Budget Level: ${budget || "Flexible"}
- User Interests: ${interests || "None specified"}
- Additional Instructions: ${additionalInstructions || "None specified"}`;
  }

  prompt += `\n\nProvide the output in JSON format with the following keys:
- startupName: A catchy, modern name for the startup.
- tagline: A brief, punchy one-line pitch.
- problem: Description of the core problem being solved.
- solution: Description of the startup's solution.
- targetAudience: An array of strings representing key target customer segments.
- valueProposition: The unique value proposition of the startup.
- businessOpportunity: Why this is a good opportunity right now.
- industry: The classified industry vertical.
- features: An array of 4-6 key features of the product/service.
- revenueModel: Description of how the startup will make money (pricing model, streams).`;

  const systemInstruction = "You are an elite startup builder and venture developer. Generate highly creative, realistic, and commercially viable startup concepts in JSON.";
  return await generateJSON(prompt, systemInstruction);
};

/**
 * 2. BRANDING GENERATOR
 * Generates branding assets and story based on the generated startup idea.
 */
export const generateBranding = async (startup) => {
  if (!startup) throw new Error("No startup idea provided for branding generation.");

  const prompt = `Based on the following startup concept, generate complete branding guidelines:
Name: ${startup.startupName}
Tagline: ${startup.tagline}
Problem: ${startup.problem}
Solution: ${startup.solution}
Value Proposition: ${startup.valueProposition}
Industry: ${startup.industry}

Provide the output in JSON format with the following keys:
- brandName: The finalized brand name (usually matches startupName, but polished).
- tagline: A refined, professional tagline.
- story: A compelling 2-3 paragraph brand origin story.
- personality: An array of 4-5 adjectives representing the brand's voice and character.
- mission: A clear mission statement (what you do, who you serve).
- vision: A motivating vision statement (what the future looks like because of you).
- colors: An array of 4 objects representing the color palette. Each object must have keys: "name" (e.g., Primary Slate, Neon Teal), "hex" (HEX color code, e.g., #0F172A), and "usage" (how to use it in UI, e.g., Backgrounds, Accents).
- typography: An object with keys "headingFont" (e.g. Outfit), "bodyFont" (e.g. Inter), and "description" (how they pair together).
- logoConcept: A detailed written description of the logo mark, symbol, and wordmark layout.
- positioning: A one-sentence positioning statement (e.g., "The only [X] that [Y] for [Z]").`;

  const systemInstruction = "You are a creative brand director and corporate designer. Build unique, visually cohesive branding frameworks in JSON.";
  return await generateJSON(prompt, systemInstruction);
};

/**
 * 3. MARKET RESEARCH ENGINE
 * Generates SWOT analysis, customer profiles, competitor matrix, entry plan based on startup.
 */
export const generateMarketResearch = async (startup) => {
  if (!startup) throw new Error("No startup idea provided for market research.");

  const prompt = `Generate comprehensive, realistic market research insights for the following startup:
Name: ${startup.startupName}
Industry: ${startup.industry}
Problem: ${startup.problem}
Solution: ${startup.solution}
Target Audience: ${startup.targetAudience?.join(", ")}

Provide the output in JSON format with the following keys:
- targetMarket: Detailed description of the addressable market size, landscape, and potential.
- customerSegments: An array of objects. Each object should have keys "segment" (name of segment) and "characteristics" (demographics, behavior, psychographics).
- painPoints: An array of 4 key customer pain points this startup addresses.
- trends: An array of 4 current industry/technology trends backing this market.
- competitors: An array of 3 realistic competitor categories or direct competitor names with keys: "name", "category" (Direct/Indirect), "strengths", and "weaknesses".
- competitiveAdvantages: An array of 3 distinct competitive advantages for our startup.
- opportunities: An array of 3 future growth opportunities.
- risks: An array of 3 key market risks.
- swot: An object with keys "strengths" (array of 3-4), "weaknesses" (array of 3-4), "opportunities" (array of 3-4), and "threats" (array of 3-4).
- marketEntry: An array of 3 actionable market entry/go-to-market recommendations.`;

  const systemInstruction = "You are a senior market analyst and strategy consultant. Output grounded, professional, and logical market insights in JSON. Avoid making up hard statistics; explain dynamics qualitatively.";
  return await generateJSON(prompt, systemInstruction);
};

/**
 * 4. BUSINESS MODEL CANVAS
 * Generates all 9 fields of the Business Model Canvas.
 */
export const generateBusinessModel = async (startup, research) => {
  if (!startup) throw new Error("No startup idea provided for Business Model Canvas.");

  const prompt = `Based on the following startup concept and market research, generate a complete Business Model Canvas:
Startup Name: ${startup.startupName}
Concept: ${startup.solution}
Value Proposition: ${startup.valueProposition}
Industry: ${startup.industry}
Market Insights: ${research?.targetMarket || "Focus on target audience"}

Provide the output in JSON format with the following keys, containing arrays of detailed items (3-5 items each):
- keyPartners: Major partners, alliances, and suppliers needed.
- keyActivities: Crucial actions the company must perform to operate successfully.
- keyResources: Assets required to make the business model work (physical, intellectual, human).
- valuePropositions: Bundles of products/services that create value for segments.
- customerRelationships: Types of relationships established with customer segments.
- customerSegments: Specific communities or groups of customers targeted.
- channels: How the company communicates with and reaches customer segments.
- costStructure: Most important costs incurred under this business model.
- revenueStreams: How the company generates cash from each customer segment.`;

  const systemInstruction = "You are an expert business model architect. Create structured, clear, and highly operational Business Model Canvases in JSON.";
  return await generateJSON(prompt, systemInstruction);
};

/**
 * 5. LAUNCH PLANNER
 * Generates launch milestones, pricing strategy, KPIs, and mitigation steps.
 */
export const generateLaunchStrategy = async (startup, research, businessModel) => {
  if (!startup) throw new Error("No startup idea provided for launch strategy.");

  const prompt = `Generate a realistic startup launch strategy and timeline:
Startup Name: ${startup.startupName}
Concept: ${startup.solution}
Value Proposition: ${startup.valueProposition}
Key Channels: ${businessModel?.channels?.join(", ") || "Digital marketing"}
Target Audience: ${startup.targetAudience?.join(", ")}

Provide the output in JSON format with the following keys:
- preLaunch: An array of 4 key activities to perform before launch.
- launchWeek: An array of 4 key tasks to perform during launch week.
- first30Days: An array of 4 operational/marketing focus items for the first month.
- marketingChannels: An array of 3 main channels to leverage for customer acquisition.
- customerAcquisition: Clear strategy for getting the first 100 customers.
- pricingStrategy: Explanation of pricing tiers and strategy.
- socialMediaStrategy: An array of 3 action items for social media marketing.
- kpis: An array of 4 key performance indicators to track post-launch.
- milestones: An array of 4 milestone objects. Each object must have keys: "name" (milestone target) and "timeframe" (e.g. Month 1, Month 3, Month 6).
- risks: An array of 3 launch risk objects. Each object must have keys: "risk" and "mitigation".`;

  const systemInstruction = "You are a startup growth hacker and product launch director. Generate actionable, practical, high-impact launch plans in JSON.";
  return await generateJSON(prompt, systemInstruction);
};

/**
 * 6. PRESENTATION MODE
 * Generates slide contents for a 10-slide pitch deck.
 */
export const generatePresentation = async (project) => {
  if (!project || !project.idea) throw new Error("Incomplete startup project provided for presentation generation.");

  const { idea, branding, marketResearch, businessModel, launchPlanner } = project;

  const prompt = `Generate content for a professional 10-slide startup pitch presentation:
Startup Name: ${idea.startupName}
Tagline: ${idea.tagline}
Problem: ${idea.problem}
Solution: ${idea.solution}
Value Proposition: ${idea.valueProposition}
Target Market: ${marketResearch?.targetMarket || "Target customer segments"}
Business Model: ${idea.revenueModel}
Launch Plan: ${launchPlanner?.pricingStrategy || "Go-to-market plan"}
Vision: ${branding?.vision || "Transform industry"}

Provide the output in JSON format with an array of exactly 10 slide objects under the key "slides".
Each slide object must contain:
- slideNumber: Integer from 1 to 10.
- title: Header of the slide (corresponding to the standard slide topic).
- bullets: Array of 3-4 concise, high-impact bullet points or short texts.

Slide Topics (strictly keep this order):
1. Title / Startup Name
2. Problem (The pain in the market)
3. Solution (Our product/service)
4. Target Market (Segments and size)
5. Product (Core features and offering)
6. Business Model (How we make money)
7. Market Opportunity (Trends and timing)
8. Competition (Our unique advantages)
9. Launch Strategy (Acquisition and pricing)
10. Vision / Conclusion (Where we are going)`;

  const systemInstruction = "You are an expert pitch deck builder and venture capitalist advisor. Draft high-impact, concise, pitch-ready presentation slide decks in JSON.";
  return await generateJSON(prompt, systemInstruction);
};

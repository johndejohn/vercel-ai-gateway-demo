import { createGatewayProvider } from "@ai-sdk/gateway";

// Use Vercel AI Gateway with Groq support
const baseURL = process.env.AI_GATEWAY_BASE_URL || "https://gateway.ai.vercel.com/v1";
const apiKey = process.env.AI_GATEWAY_API_KEY || process.env.GROQ_API_KEY || process.env.OPENAI_API_KEY;

console.log("Gateway configuration:", { baseURL, hasApiKey: !!apiKey });

if (!apiKey) {
  throw new Error("No API key found. Please set AI_GATEWAY_API_KEY or GROQ_API_KEY environment variable.");
}

export const gateway = createGatewayProvider({
  baseURL,
  apiKey,
});

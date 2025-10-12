import { createGatewayProvider } from "@ai-sdk/gateway";

// Use Vercel AI Gateway if available, otherwise fall back to OpenAI directly
const baseURL = process.env.AI_GATEWAY_BASE_URL || 
  (process.env.OPENAI_API_KEY ? "https://api.openai.com/v1" : "https://gateway.ai.vercel.com/v1");

const apiKey = process.env.AI_GATEWAY_API_KEY || process.env.OPENAI_API_KEY;

console.log("Gateway configuration:", { baseURL, hasApiKey: !!apiKey });

if (!apiKey) {
  throw new Error("No API key found. Please set either AI_GATEWAY_API_KEY or OPENAI_API_KEY environment variable.");
}

export const gateway = createGatewayProvider({
  baseURL,
  apiKey,
});

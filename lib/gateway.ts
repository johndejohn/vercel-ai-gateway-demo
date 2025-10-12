import { createGatewayProvider } from "@ai-sdk/gateway";

// Create gateway provider with environment variables
const gateway = createGatewayProvider({
  baseURL: process.env.AI_GATEWAY_BASE_URL || "https://gateway.ai.vercel.com/v1",
  apiKey: process.env.AI_GATEWAY_API_KEY || process.env.GROQ_API_KEY || process.env.OPENAI_API_KEY,
});

export { gateway };

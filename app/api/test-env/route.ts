import { NextResponse } from "next/server";

export async function GET() {
  const baseURL = process.env.AI_GATEWAY_BASE_URL || 
    (process.env.OPENAI_API_KEY ? "https://api.openai.com/v1" : "https://gateway.ai.vercel.com/v1");
  
  return NextResponse.json({
    aiGatewayBaseUrl: process.env.AI_GATEWAY_BASE_URL || "not set",
    aiGatewayApiKey: process.env.AI_GATEWAY_API_KEY ? "set" : "not set",
    groqApiKey: process.env.GROQ_API_KEY ? "set" : "not set",
    openaiApiKey: process.env.OPENAI_API_KEY ? "set" : "not set",
    nodeEnv: process.env.NODE_ENV,
    selectedBaseUrl: baseURL,
    hasAnyApiKey: !!(process.env.AI_GATEWAY_API_KEY || process.env.GROQ_API_KEY || process.env.OPENAI_API_KEY),
    recommendation: !process.env.AI_GATEWAY_API_KEY && !process.env.GROQ_API_KEY && !process.env.OPENAI_API_KEY 
      ? "Please set AI_GATEWAY_API_KEY, GROQ_API_KEY, or OPENAI_API_KEY environment variable"
      : "Configuration looks good!"
  });
}

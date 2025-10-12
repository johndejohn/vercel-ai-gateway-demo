import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    aiGatewayBaseUrl: process.env.AI_GATEWAY_BASE_URL || "not set",
    aiGatewayApiKey: process.env.AI_GATEWAY_API_KEY ? "set" : "not set",
    openaiApiKey: process.env.OPENAI_API_KEY ? "set" : "not set",
    nodeEnv: process.env.NODE_ENV,
  });
}

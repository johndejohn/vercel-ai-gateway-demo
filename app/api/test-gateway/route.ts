import { NextResponse } from "next/server";
import { gateway } from "@/lib/gateway";

export async function GET() {
  try {
    // Test if the gateway can be created without errors
    const testModel = gateway("openai/gpt-3.5-turbo");
    
    return NextResponse.json({
      success: true,
      message: "Gateway created successfully",
      modelType: typeof testModel,
    });
  } catch (error) {
    console.error("Gateway test error:", error);
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
      stack: error instanceof Error ? error.stack : undefined,
    }, { status: 500 });
  }
}

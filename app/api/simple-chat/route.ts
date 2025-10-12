import { NextResponse } from "next/server";
import { streamText } from "ai";
import { DEFAULT_MODEL } from "@/lib/constants";
import { gateway } from "@/lib/gateway";

export async function POST(req: Request) {
  try {
    const { messages, modelId = DEFAULT_MODEL } = await req.json();

    console.log("Simple chat API called with modelId:", modelId);
    console.log("Messages:", messages);

    // Convert messages to the proper format
    const modelMessages = messages.map((msg: { role: string; content?: string; parts?: { text: string }[] }) => ({
      role: msg.role === 'user' ? 'user' as const : 'assistant' as const,
      content: msg.content || (msg.parts && msg.parts.length > 0 ? msg.parts[0].text : ''),
    }));

    console.log("Converted messages:", modelMessages);

    const model = gateway(modelId);
    console.log("Model created:", typeof model);

    const result = await streamText({
      model,
      system: "You are a helpful assistant.",
      messages: modelMessages,
    });

    // Collect the full text from the stream
    let fullText = '';
    for await (const chunk of result.textStream) {
      fullText += chunk;
    }

    console.log("StreamText result:", fullText);

    return NextResponse.json({
      content: fullText,
    });
  } catch (error) {
    console.error("Simple chat API error:", error);
    return NextResponse.json({ 
      error: "Internal server error", 
      details: error instanceof Error ? error.message : "Unknown error",
      stack: error instanceof Error ? error.stack : undefined
    }, { status: 500 });
  }
}

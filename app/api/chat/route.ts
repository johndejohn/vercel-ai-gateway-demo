import { convertToModelMessages, streamText, type UIMessage } from "ai";
import { DEFAULT_MODEL } from "@/lib/constants";
import { gateway } from "@/lib/gateway";

export const maxDuration = 60;

export async function POST(req: Request): Promise<Response> {
  try {
    const { messages, modelId = DEFAULT_MODEL }: { messages: UIMessage[]; modelId?: string } = await req.json();

    console.log("Chat API called with modelId:", modelId);
    console.log("Gateway base URL:", process.env.AI_GATEWAY_BASE_URL);
    console.log("Gateway API key exists:", !!process.env.AI_GATEWAY_API_KEY);

    // Test the gateway first
    const model = gateway(modelId);
    console.log("Model created:", typeof model);

    // Convert messages to the proper format for AI SDK
    const modelMessages = messages.map(msg => {
      if (msg.role === 'user') {
        return {
          role: 'user' as const,
          content: msg.content || (msg.parts && msg.parts.length > 0 ? msg.parts[0].text : ''),
        };
      } else if (msg.role === 'assistant') {
        return {
          role: 'assistant' as const,
          content: msg.content || (msg.parts && msg.parts.length > 0 ? msg.parts[0].text : ''),
        };
      }
      return {
        role: 'user' as const,
        content: msg.content || (msg.parts && msg.parts.length > 0 ? msg.parts[0].text : ''),
      };
    });

    console.log("Converted messages:", modelMessages);

    const result = await streamText({
      model,
      system: "You are a helpful assistant.",
      messages: modelMessages,
      onError: (e: unknown) => {
        console.error("Error while streaming:", e);
      },
    });

    console.log("StreamText result created successfully");
    return result.toTextStreamResponse();
  } catch (error) {
    console.error("Chat API error:", error);
    console.error("Error stack:", error instanceof Error ? error.stack : "No stack");
    return new Response(JSON.stringify({ 
      error: "Internal server error", 
      details: error instanceof Error ? error.message : "Unknown error",
      stack: error instanceof Error ? error.stack : undefined
    }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}

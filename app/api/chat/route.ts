import { streamText, type UIMessage } from "ai";
import { DEFAULT_MODEL } from "@/lib/constants";
import { gateway } from "@/lib/gateway";

export const maxDuration = 60;

export async function POST(req: Request): Promise<Response> {
  try {
    const { messages, modelId = DEFAULT_MODEL }: { messages: UIMessage[]; modelId?: string } = await req.json();

    console.log("Chat API called with modelId:", modelId);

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

    // Collect the full text from the stream
    let fullText = '';
    for await (const chunk of result.textStream) {
      fullText += chunk;
    }

    console.log("StreamText result:", fullText);
    console.log("Full text length:", fullText.length);

    if (!fullText || fullText.trim() === '') {
      console.error("Empty response from AI model");
      return new Response(JSON.stringify({
        content: "I apologize, but I'm having trouble generating a response right now. Please try again.",
        error: "Empty response from AI model"
      }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({
      content: fullText,
    }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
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

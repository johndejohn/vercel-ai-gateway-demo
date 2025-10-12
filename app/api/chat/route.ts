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

    const result = await streamText({
      model: gateway(modelId),
      system: "You are a software engineer exploring Generative AI.",
      messages: convertToModelMessages(messages),
      onError: (e: unknown) => {
        console.error("Error while streaming:", e);
      },
    });

    return result.toTextStreamResponse();
  } catch (error) {
    console.error("Chat API error:", error);
    return new Response(JSON.stringify({ error: "Internal server error", details: error instanceof Error ? error.message : "Unknown error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}

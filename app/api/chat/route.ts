import { convertToModelMessages, streamText, type UIMessage } from "ai";
import { DEFAULT_MODEL } from "@/lib/constants";
import { gateway } from "@/lib/gateway";

export const maxDuration = 60;

export async function POST(req: Request): Promise<Response> {
  const { messages, modelId = DEFAULT_MODEL }: { messages: UIMessage[]; modelId?: string } = await req.json();

  const result = await streamText({
    model: gateway(modelId),
    system: "You are a software engineer exploring Generative AI.",
    messages: convertToModelMessages(messages),
    onError: (e: unknown) => {
      console.error("Error while streaming.", e);
    },
  });

  return result.toTextStreamResponse();
}

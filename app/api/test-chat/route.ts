import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    console.log("Test chat API called with messages:", messages);
    
    // Return a simple streaming response
    const stream = new ReadableStream({
      start(controller) {
        const encoder = new TextEncoder();
        const chunks = [
          "Hello! ",
          "I'm ",
          "the ",
          "AI ",
          "assistant. ",
          "How ",
          "can ",
          "I ",
          "help ",
          "you ",
          "today?"
        ];
        
        let index = 0;
        const interval = setInterval(() => {
          if (index < chunks.length) {
            controller.enqueue(encoder.encode(`data: ${JSON.stringify({ content: chunks[index] })}\n\n`));
            index++;
          } else {
            controller.enqueue(encoder.encode(`data: [DONE]\n\n`));
            controller.close();
            clearInterval(interval);
          }
        }, 100);
      }
    });

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    });
  } catch (error) {
    console.error("Test chat API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

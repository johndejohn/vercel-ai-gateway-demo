import { NextResponse } from "next/server";
import { DEFAULT_MODEL } from "@/lib/constants";

export async function GET() {
  return NextResponse.json({
    models: [
      {
        id: DEFAULT_MODEL,
        name: "GPT-3.5 Turbo",
      },
    ],
  });
}

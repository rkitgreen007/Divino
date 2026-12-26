import { NextRequest, NextResponse } from "next/server";
import { borgoAgent } from "@/lib/borgo-agent";

type ChatTurn = { role: "user" | "assistant"; content: string };

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { messages?: ChatTurn[] };
    const messages = body.messages ?? [];
    if (!messages.length) {
      return NextResponse.json({ error: "Messaggio mancante" }, { status: 400 });
    }

    const result = await borgoAgent.invoke({ messages });
    const last = result.messages[result.messages.length - 1];
    const reply =
      typeof last?.content === "string"
        ? last.content
        : JSON.stringify(last?.content ?? "");

    return NextResponse.json({ reply });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Errore interno";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

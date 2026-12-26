"use client";

import { useState, type FormEvent } from "react";

type Turn = { role: "user" | "assistant"; content: string };

const STARTERS = [
  "Disponibilità in Toscana per 2 ospiti",
  "Degustazione in cantina alle 16:30 per 4",
  "Regole ZTL e check-in tardivo",
  "Gruppo di 10 con celiachia",
];

export function BorgoChat() {
  const [messages, setMessages] = useState<Turn[]>([
    { role: "assistant", content: "Ciao! Come posso aiutarti tra borghi, cantine e agriturismi?" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const next: Turn[] = [...messages, { role: "user", content: trimmed }];
    setMessages(next);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const data = await res.json();
      setMessages([...next, { role: "assistant", content: data.reply ?? data.error ?? "Errore" }]);
    } finally {
      setLoading(false);
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    void send(input);
  }

  return (
    <div className="rounded-2xl border border-blue-500/25 bg-[#0a1124] text-slate-100 max-w-xl">
      <div className="flex flex-wrap gap-2 p-3 border-b border-blue-500/20">
        {STARTERS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => void send(s)}
            className="text-xs px-2.5 py-1 rounded-full bg-blue-600/20 hover:bg-blue-600/35 text-blue-200"
          >
            {s}
          </button>
        ))}
      </div>
      <div className="p-4 space-y-2.5 max-h-80 overflow-y-auto text-sm">
        {messages.map((m, i) => (
          <div
            key={i}
            className={
              m.role === "user"
                ? "ml-auto max-w-[85%] rounded-xl bg-slate-800 px-3 py-2"
                : "mr-auto max-w-[85%] rounded-xl bg-blue-600/20 border border-blue-500/30 px-3 py-2"
            }
          >
            {m.content}
          </div>
        ))}
        {loading && <div className="text-xs text-slate-400">L&apos;agente sta verificando...</div>}
      </div>
      <form onSubmit={onSubmit} className="flex gap-2 p-3 border-t border-blue-500/20 bg-[#0f172a]">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Scrivi una richiesta..."
          className="flex-1 rounded-lg bg-[#050811] border border-blue-500/25 px-3 py-2 text-sm outline-none"
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-blue-600 hover:bg-blue-500 px-4 py-2 text-sm font-semibold disabled:opacity-50"
        >
          Invia
        </button>
      </form>
    </div>
  );
}

"use client";
import { useEffect, useRef, useState } from "react";
import { sendChat, ChatError } from "@/lib/groq";
import { EMPTY, clear, load, save } from "@/lib/storage";
import type { Message, Metrics, Usage } from "@/lib/types";
import { StatsPanel } from "./StatsPanel";

export function Chat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [totals, setTotals] = useState<Usage>(EMPTY.totals);
  const [metrics, setMetrics] = useState<Metrics | null>(null);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  // Cargar al montar
  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect -- hidratar desde localStorage solo es posible en el cliente */
    const s = load();
    setMessages(s.messages);
    setTotals(s.totals);
    setMetrics(s.metrics);
    setHydrated(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  // Guardar tras cada cambio (solo después de hidratar, para no pisar con vacío)
  useEffect(() => {
    if (!hydrated) return;
    if (messages.length) save({ messages, totals, metrics });
    else clear(); // conversación vacía = localStorage limpio
  }, [messages, totals, metrics, hydrated]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function send() {
    const text = input.trim();
    if (!text || loading) return;
    const history = [...messages, { role: "user" as const, content: text, ts: Date.now() }];
    setMessages(history);
    setInput("");
    setError(null);
    setLoading(true);
    try {
      const r = await sendChat(history);
      setMessages([...history, { role: "assistant", content: r.content, ts: Date.now() }]);
      setTotals((t) => ({
        prompt: t.prompt + r.usage.prompt,
        completion: t.completion + r.usage.completion,
        total: t.total + r.usage.total,
      }));
      setMetrics(r.metrics);
    } catch (e) {
      setError(e instanceof ChatError ? e.message : "Ocurrió un error inesperado. Inténtalo de nuevo.");
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setMessages([]);
    setTotals(EMPTY.totals);
    setMetrics(null);
    setError(null);
    clear();
  }

  return (
    <div className="mx-auto flex h-screen max-w-5xl gap-4 p-4">
      <section className="flex min-w-0 flex-1 flex-col rounded-lg border border-neutral-300 dark:border-neutral-700">
        <div className="flex-1 space-y-3 overflow-y-auto p-4" aria-live="polite">
          {messages.length === 0 && <p className="text-neutral-500">Escribe un mensaje para empezar.</p>}
          {messages.map((m) => (
            <div key={m.ts} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
              <div
                className={`max-w-[80%] whitespace-pre-wrap rounded-lg px-3 py-2 ${
                  m.role === "user" ? "bg-blue-600 text-white" : "bg-neutral-200 text-black dark:bg-neutral-800 dark:text-white"
                }`}
              >
                <div className="mb-1 text-xs opacity-70">{m.role === "user" ? "Tú" : "IA"}</div>
                {m.content}
              </div>
            </div>
          ))}
          {loading && <p className="animate-pulse text-neutral-500">Pensando…</p>}
          {error && (
            <p role="alert" className="rounded border border-red-400 bg-red-50 p-2 text-red-700">
              {error}
            </p>
          )}
          <div ref={endRef} />
        </div>
        <form
          className="flex gap-2 border-t border-neutral-300 p-3 dark:border-neutral-700"
          onSubmit={(e) => {
            e.preventDefault();
            send();
          }}
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Escribe tu mensaje…"
            className="flex-1 rounded border border-neutral-400 bg-transparent px-3 py-2"
          />
          <button disabled={loading || !input.trim()} className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50">
            Enviar
          </button>
        </form>
      </section>
      <StatsPanel totals={totals} metrics={metrics} onReset={reset} />
    </div>
  );
}

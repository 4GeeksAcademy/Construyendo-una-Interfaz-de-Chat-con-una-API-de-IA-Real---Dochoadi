import type { Message, Metrics, Usage } from "./types";

const URL = "https://api.groq.com/openai/v1/chat/completions";
export const MODEL = process.env.NEXT_PUBLIC_GROQ_MODEL || "qwen/qwen3.6-27b";

export class ChatError extends Error {}

function friendly(status: number): string {
  if (status === 401) return "La API Key no es válida o falta. Revisa NEXT_PUBLIC_GROQ_API_KEY en .env.local y reinicia el servidor.";
  if (status === 404) return `El modelo "${MODEL}" no está disponible en tu cuenta de Groq.`;
  if (status === 429) return "Demasiadas peticiones o límite del plan gratuito alcanzado. Espera un momento e inténtalo de nuevo.";
  if (status >= 500) return "El servicio de Groq tiene problemas ahora mismo. Inténtalo de nuevo en unos segundos.";
  return `No se pudo completar la petición (código ${status}).`;
}

/** Envía el historial COMPLETO (API stateless) y devuelve respuesta + usage + métricas. */
export async function sendChat(history: Message[]) {
  const apiKey = process.env.NEXT_PUBLIC_GROQ_API_KEY;
  if (!apiKey) throw new ChatError("Falta NEXT_PUBLIC_GROQ_API_KEY. Créala en .env.local y reinicia el servidor.");

  const t0 = performance.now();
  let res: Response;
  try {
    res = await fetch(URL, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: MODEL,
        messages: history.map(({ role, content }) => ({ role, content })),
        reasoning_format: "hidden", // Qwen: no devolver <think>
      }),
    });
  } catch {
    throw new ChatError("No hay conexión con Groq. Revisa tu red e inténtalo de nuevo.");
  }
  const latencyMs = Math.round(performance.now() - t0);
  if (!res.ok) throw new ChatError(friendly(res.status)); // no 2xx → mensaje legible

  const data = await res.json();
  const content: string = (data.choices?.[0]?.message?.content ?? "")
    .replace(/<think>[\s\S]*?<\/think>/g, "")
    .trim();
  const u = data.usage ?? {};
  const usage: Usage = {
    prompt: u.prompt_tokens ?? 0,
    completion: u.completion_tokens ?? 0,
    total: u.total_tokens ?? (u.prompt_tokens ?? 0) + (u.completion_tokens ?? 0),
  };
  const metrics: Metrics = {
    model: data.model ?? MODEL,
    latencyMs,
    tokensPerSec: u.completion_time > 0 ? Math.round((usage.completion / u.completion_time) * 10) / 10 : null,
  };
  return { content: content || "(respuesta vacía)", usage, metrics };
}

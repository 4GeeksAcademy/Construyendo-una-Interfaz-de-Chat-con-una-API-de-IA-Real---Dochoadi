export type Role = "user" | "assistant";
export type Message = { role: Role; content: string; ts: number };
export type Usage = { prompt: number; completion: number; total: number };
export type Metrics = { model: string; latencyMs: number; tokensPerSec: number | null };
export type Saved = { messages: Message[]; totals: Usage; metrics: Metrics | null };

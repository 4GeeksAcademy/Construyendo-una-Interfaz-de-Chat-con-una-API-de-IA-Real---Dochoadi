# SPEC — Habla con la Máquina (chat con Groq)

## 1. Objetivo
Prototipo Next.js/React de chat que habla con `qwen/qwen3.6-27b` vía API de Groq usando **`fetch` directo** (sin SDK), haciendo visibles tokens y métricas, y persistiendo la sesión. El diseño visual NO se evalúa; los 8 criterios de `Evaluar.md` son **eliminatorios**.

## 2. Alcance
Dentro: chat, historial completo por petición, loading, errores legibles, panel de tokens acumulados, ≥1 métrica extra, persistencia `localStorage`, botón borrar.
Fuera: streaming, auth de usuarios, backend propio, multi-conversación, tests e2e automatizados.

## 3. Stack
Next.js (App Router) + React + TypeScript + Tailwind. Cero dependencias extra. Layout inicial sugerido con v0.dev (ver `PROMPTS.md`).

## 4. Modelo de datos (`lib/types.ts`)
- `Message { role: "user"|"assistant"; content: string; ts: number }`
- `Usage { prompt; completion; total }` — acumulado de sesión
- `Metrics { model; latencyMs; tokensPerSec|null }` — última respuesta
- `Saved { messages; totals; metrics }` — lo que se persiste

## 5. Contrato API (`lib/groq.ts`)
`POST https://api.groq.com/openai/v1/chat/completions`
Headers (manuales, en CADA petición): `Authorization: Bearer ${NEXT_PUBLIC_GROQ_API_KEY}`, `Content-Type: application/json`.
Body: `{ model, messages: [todo el historial + nuevo mensaje], reasoning_format: "hidden" }`.
Respuesta usada: `choices[0].message.content`, `usage.{prompt_tokens, completion_tokens, total_tokens, completion_time}`, `model`.
- Latencia = `performance.now()` antes/después del fetch.
- Tokens/seg = `completion_tokens / usage.completion_time` (si existe).
- `<think>…</think>` se elimina como respaldo.

## 6. Estado (`components/Chat.tsx`, solo `useState`)
`messages, totals, metrics, input, loading, error, hydrated`.

Flujo `send()`: validar input → añadir mensaje usuario → `loading=true` → `await sendChat(historyCompleto)` → añadir respuesta, **sumar** usage a `totals`, guardar `metrics` → `catch` muestra mensaje legible → `finally loading=false`.

## 7. Persistencia (`lib/storage.ts`)
Clave `chat:v1`. `useEffect([])` carga al montar y marca `hydrated`. Un 2º `useEffect` guarda tras cada cambio **solo si `hydrated`** (evita pisar con vacío). Con conversación vacía hace `removeItem`. "Borrar conversación" resetea estado + limpia storage. JSON corrupto → estado vacío.

## 8. Errores
Red caída, 401 (key), 404 (modelo), 429 (límite), 5xx, otros no-2xx → mensaje en español en `role="alert"`. Nunca stack traces ni fallos silenciosos. Falta de key → mensaje explícito.

## 9. Seguridad
Key solo en `.env.local` (ignorado por git); `.env.example` sin valor. Aviso: `NEXT_PUBLIC_` expone la key en el navegador → aceptable en prototipo local; producción = Route Handler server-side.

## 10. Criterios de aceptación
Idénticos a los 8 de `Evaluar.md` (mapeo 1:1).

## 11. Riesgos
Ver `Error.md` (modelo inexistente, key no cargada, `<think>`, hidratación, 429).

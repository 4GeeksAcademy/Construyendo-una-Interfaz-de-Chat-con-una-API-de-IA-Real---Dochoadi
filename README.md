# Habla con la Máquina — Chat con Groq

Prototipo Next.js/React que conversa con `qwen/qwen3.8-27b` vía API de Groq (`fetch` directo, sin SDK) y muestra el consumo de tokens y métricas en vivo.

## Funcionalidades
- Chat con historial completo enviado en cada turno (API stateless).
- Estado "Pensando…" y errores legibles (401, 404, 429, 5xx, red).
- Panel: tokens de prompt, completado y total acumulados + modelo, tiempo (ms) y tokens/seg.
- Persistencia en `localStorage` (sobrevive a recargas) y botón "Borrar conversación".

## Puesta en marcha
1. Crea cuenta y API Key gratuita en https://console.groq.com/keys
2. ```bash
   cp .env.example .env.local   # pega tu key en NEXT_PUBLIC_GROQ_API_KEY
   npm install
   npm run dev
   ```
3. Abre http://localhost:3000 (reinicia `npm run dev` si cambias `.env.local`).

## Seguridad
La key va en `.env.local` (ignorado por git). Al usar `NEXT_PUBLIC_` queda visible en el navegador: válido para un prototipo local; en producción mueve la llamada a un Route Handler.

## Estructura
`lib/groq.ts` (fetch + métricas) · `lib/storage.ts` (localStorage) · `components/Chat.tsx` (estado) · `components/StatsPanel.tsx` · docs: `SPEC.md`, `Evaluar.md`, `Error.md`, `CONTEXT.md`, `PROMPTS.md` · `.claude/` agentes y skills.

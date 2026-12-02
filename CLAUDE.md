# CLAUDE.md
Lee `CONTEXT.md` y `SPEC.md` antes de tocar código. Reglas:
- Llamar a Groq SOLO con `fetch` (sin SDK), headers `Authorization: Bearer` y `Content-Type` manuales.
- Nunca escribir la API key en código ni commitear `.env.local`.
- Enviar siempre el historial completo; acumular `usage` en el cliente.
- Errores de API: mensaje legible en español, nunca stack ni fallo silencioso.
- Cada bug resuelto → entrada en `Error.md`. Cada criterio verificado → `[x]` en `Evaluar.md`.
- Next.js aquí es una versión nueva: consulta `node_modules/next/dist/docs/` ante dudas (ver `AGENTS.md`).

# CONTEXT — para retomar la sesión

**Reto:** 4Geeks "Habla con la Máquina". Chat Next.js ↔ Groq (`qwen/qwen3.8-27b`) con `fetch` manual, tokens (`usage`) acumulados, ≥1 métrica extra, persistencia localStorage. Diseño no se evalúa; los 8 criterios de `Evaluar.md` son eliminatorios.
**Repo:** https://github.com/4GeeksAcademy/Construyendo-una-Interfaz-de-Chat-con-una-API-de-IA-Real---Dochoadi
**Docs:** `SPEC.md` (qué construir) · `Evaluar.md` (checklist) · `Error.md` (bitácora) · `PROMPTS.md` (prompts) · `.claude/` (agentes y skills)

## Decisiones
- `fetch` en cliente con `NEXT_PUBLIC_GROQ_API_KEY` (literal a la rúbrica); riesgo documentado.
- Sin dependencias extra. `reasoning_format:"hidden"` + regex para `<think>`.
- Persistencia: clave `chat:v1`, flag `hydrated`, vacío ⇒ `removeItem`.

## Comandos
`npm run dev` · `npm run build` · `npm run lint` · `npx tsc --noEmit`

## Estado
- [x] Scaffold, lib, componentes, docs, agentes/skills; build y lint OK
- [x] Key en `.env.local` y prueba real contra Groq (E1–E9 OK)
- [ ] Push al repo

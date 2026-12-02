# Evaluar — checklist eliminatorio (todos deben estar en [x] para entregar)

Prueba manual: `npm run dev`, abrir http://localhost:3000 con key válida en `.env.local`.

## Criterios de evaluación
- [x] **E1 fetch + headers** — `lib/groq.ts` `sendChat()`: `fetch` con `Authorization: Bearer` y `Content-Type: application/json` en cada petición. *Verificar:* DevTools → Network → Request Headers.
- [x] **E2 historial completo** — `Chat.tsx send()` pasa `history` entero. *Verificar:* 2º mensaje → Payload `messages` contiene los turnos previos.
- [x] **E3 async/await + loading** — `sendChat` es `async`, `send()` usa `await`; "Pensando…" visible mientras espera.
- [x] **E4 errores legibles** — key inválida → mensaje en español, sin stack ni pantalla rota. *Verificar:* poner key falsa; apagar red.
- [x] **E5 useState** — mensajes, loading, error, totales, métricas en `useState` (`Chat.tsx`).
- [x] **E6 useEffect + localStorage** — carga al montar + sincroniza tras cambios (`Chat.tsx`, `lib/storage.ts`).
- [x] **E7 usage acumulado** — `StatsPanel` muestra prompt, completado y total sumados en toda la sesión. *Verificar:* suma manual de 2 respuestas.
- [x] **E8 persistencia + borrar** — recargar (F5) conserva chat y totales; "Borrar conversación" vacía UI y `localStorage` (`chat:v1` desaparece).
- [x] **E9 métrica extra** — modelo, ms y tokens/seg visibles en "Última respuesta".

## Tareas del reto (README)
**Cuenta y config**
- [x] Cuenta Groq creada
- [x] API Key en `.env.local` (`NEXT_PUBLIC_GROQ_API_KEY`), nunca en código/GitHub
- [x] Llamada de prueba (`curl` o app) responde 200
**Interfaz**
- [x] Layout (v0.dev o equivalente) en Next.js
- [x] Campo de texto + botón disparan la API
- [x] Historial con mensajes usuario/IA diferenciados
- [x] `useState` para mensajes e input
- [x] Historial completo enviado en cada turno; modelo qwen/qwen3.8-27b
**Async**
- [x] async/await · [x] indicador de carga · [x] error no-2xx capturado
**Tokens y métricas**
- [x] Lee `usage` · [x] prompt acumulado · [x] completado acumulado · [x] total combinado · [x] ≥1 métrica extra
**Persistencia**
- [x] `useEffect` carga · [x] guarda tras cada mensaje · [x] botón "Borrar conversación"
**Entrega**
- [x] `.env.local` NO en git (`git ls-files | grep env` solo muestra `.env.example`)
- [ ] Repo público subido y enlace compartido

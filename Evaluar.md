# Evaluar — checklist eliminatorio (todos deben estar en [x] para entregar)

Prueba manual: `npm run dev`, abrir http://localhost:3000 con key válida en `.env.local`.

## Criterios de evaluación
- [ ] **E1 fetch + headers** — `lib/groq.ts` `sendChat()`: `fetch` con `Authorization: Bearer` y `Content-Type: application/json` en cada petición. *Verificar:* DevTools → Network → Request Headers.
- [ ] **E2 historial completo** — `Chat.tsx send()` pasa `history` entero. *Verificar:* 2º mensaje → Payload `messages` contiene los turnos previos.
- [ ] **E3 async/await + loading** — `sendChat` es `async`, `send()` usa `await`; "Pensando…" visible mientras espera.
- [ ] **E4 errores legibles** — key inválida → mensaje en español, sin stack ni pantalla rota. *Verificar:* poner key falsa; apagar red.
- [ ] **E5 useState** — mensajes, loading, error, totales, métricas en `useState` (`Chat.tsx`).
- [ ] **E6 useEffect + localStorage** — carga al montar + sincroniza tras cambios (`Chat.tsx`, `lib/storage.ts`).
- [ ] **E7 usage acumulado** — `StatsPanel` muestra prompt, completado y total sumados en toda la sesión. *Verificar:* suma manual de 2 respuestas.
- [ ] **E8 persistencia + borrar** — recargar (F5) conserva chat y totales; "Borrar conversación" vacía UI y `localStorage` (`chat:v1` desaparece).
- [ ] **E9 métrica extra** — modelo, ms y tokens/seg visibles en "Última respuesta".

## Tareas del reto (README)
**Cuenta y config**
- [ ] Cuenta Groq creada
- [ ] API Key en `.env.local` (`NEXT_PUBLIC_GROQ_API_KEY`), nunca en código/GitHub
- [ ] Llamada de prueba (`curl` o app) responde 200
**Interfaz**
- [ ] Layout (v0.dev o equivalente) en Next.js
- [ ] Campo de texto + botón disparan la API
- [ ] Historial con mensajes usuario/IA diferenciados
- [ ] `useState` para mensajes e input
- [ ] Historial completo enviado en cada turno; modelo qwen/qwen3.6-27b
**Async**
- [ ] async/await · [ ] indicador de carga · [ ] error no-2xx capturado
**Tokens y métricas**
- [ ] Lee `usage` · [ ] prompt acumulado · [ ] completado acumulado · [ ] total combinado · [ ] ≥1 métrica extra
**Persistencia**
- [ ] `useEffect` carga · [ ] guarda tras cada mensaje · [ ] botón "Borrar conversación"
**Entrega**
- [ ] `.env.local` NO en git (`git ls-files | grep env` solo muestra `.env.example`)
- [ ] Repo público subido y enlace compartido

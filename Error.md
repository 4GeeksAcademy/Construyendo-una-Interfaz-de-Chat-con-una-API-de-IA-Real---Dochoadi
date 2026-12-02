# Error.md — registro de errores

Formato: **Fecha · Síntoma · Causa raíz · Fix · Prevención**. Añadir arriba lo más reciente.

## Registro
### 2026-12-02 · `create-next-app` rechaza el nombre
- Síntoma: "name can no longer contain capital letters" (carpeta `CHAT_Interfaz`).
- Causa: nombre de paquete npm con mayúsculas.
- Fix: scaffold en carpeta temporal `chat-groq` y copiar el contenido.
- Prevención: `name` del `package.json` en minúsculas.

### 2026-12-02 · `.gitignore` ocultaba `.env.example`
- Causa: plantilla Next ignora `.env*`.
- Fix: `!.env.example` al final de `.gitignore`.

### 2026-12-02 · Lint `react-hooks/set-state-in-effect`
- Síntoma: error de lint al cargar localStorage dentro de `useEffect`.
- Causa: regla de React 19; el brief exige `useEffect` para cargar.
- Fix: `eslint-disable` acotado con justificación (hidratar solo es posible en cliente).

## Riesgos conocidos (pendientes de ocurrir)
| Síntoma | Causa | Fix |
|---|---|---|
| "Falta NEXT_PUBLIC_GROQ_API_KEY" aunque está en `.env.local` | Next lee env solo al arrancar | Reiniciar `npm run dev` |
| 401 | Key mal copiada/revocada | Regenerar en console.groq.com |
| 404 / model_not_found | ID de modelo no existe en cuenta | `curl -H "Authorization: Bearer $KEY" https://api.groq.com/openai/v1/models`, usar ID listado, cambiar `NEXT_PUBLIC_GROQ_MODEL` |
| Respuesta con `<think>…</think>` | Modelo de razonamiento | `reasoning_format:"hidden"` + regex (ya aplicado). Si 400 por parámetro no soportado, quitarlo y dejar solo el regex |
| Chat se vacía al recargar | Guardar antes de hidratar | Flag `hydrated` (ya aplicado) |
| 429 | Límite plan gratuito | Esperar; mensaje ya mostrado |
| Key visible en bundle | `NEXT_PUBLIC_` | Solo prototipo; producción → Route Handler |

### 2026-12-02 · Modelo del brief no existe en la cuenta
- Síntoma: `GET /openai/v1/models` no lista `qwen/qwen3.6-27b`; solo `qwen/qwen3.8-27b`.
- Causa: Groq renombró/actualizó el modelo Qwen del plan gratuito.
- Fix: default y `.env` apuntan a `qwen/qwen3.8-27b` (sustituye al del brief).

### 2026-12-02 · "useEffect must not return anything… destroy is not a function"
- Síntoma: pantalla rota al cargar; consola: `Uncaught TypeError: destroy is not a function`.
- Causa: `useEffect(() => ref.current?.scrollIntoView(...))` — la flecha de una línea devuelve un valor que React interpreta como cleanup.
- Fix: cuerpo con llaves `{ ... }` sin `return`.
- Prevención: en `useEffect` usar siempre bloque `{}`; nunca flecha de expresión.

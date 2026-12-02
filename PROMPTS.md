# PROMPTS

## v0.dev (layout inicial)
> Interfaz de chat en React/Next.js con Tailwind: columna central con historial de mensajes (burbujas azules a la derecha para el usuario, grises a la izquierda para la IA), campo de texto y botón "Enviar" abajo, indicador "Pensando…", y una barra lateral derecha con "Consumo de la sesión" (tokens de prompt, completado y total), "Última respuesta" (modelo, tiempo en ms, tokens/seg) y un botón rojo "Borrar conversación". Sin lógica de API, solo estado local con props.

## Fases (agentes)
1. **groq-integrator:** "Implementa `lib/groq.ts` con fetch, headers Authorization Bearer y Content-Type manuales, historial completo, parseo de `usage`, latencia y tokens/seg; errores no-2xx → mensajes en español."
2. **frontend-builder:** "Conecta `Chat.tsx` con `useState`; suma `usage` a totales; muestra loading y error."
3. **frontend-builder:** "Añade `useEffect` de carga/guardado con flag `hydrated` y botón Borrar que limpia `localStorage`."
4. **qa-evaluator:** "Recorre `Evaluar.md` E1–E9, verifica cada uno en el navegador, marca [x] y registra fallos en `Error.md`."
5. **docs-keeper:** "Actualiza `CONTEXT.md` (estado) y `Error.md` con lo ocurrido."

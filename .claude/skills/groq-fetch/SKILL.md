---
name: groq-fetch
description: Plantilla de llamada fetch a Groq y parseo de usage/métricas.
---

Endpoint: POST https://api.groq.com/openai/v1/chat/completions
Headers: Authorization: Bearer <key>, Content-Type: application/json
Body: {model, messages:[historial completo], reasoning_format:"hidden"}
Lee: choices[0].message.content, usage.prompt_tokens/completion_tokens/total_tokens/completion_time.
tokens/seg = completion_tokens / completion_time. Si !res.ok -> mensaje legible por status (401,404,429,5xx).
Referencia: lib/groq.ts. Listar modelos: GET /openai/v1/models.

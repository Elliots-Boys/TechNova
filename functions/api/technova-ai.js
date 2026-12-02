const MODEL = '@cf/zai-org/glm-4.7-flash';
const MAX_MESSAGES = 12;
const MAX_MESSAGE_CHARS = 4000;
const MAX_TOTAL_CHARS = 14000;

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'x-content-type-options': 'nosniff'
    }
  });
}

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get('Origin');
  const requestUrl = new URL(request.url);
  if (origin) {
    try {
      if (new URL(origin).origin !== requestUrl.origin) return json({ error: 'Cross-origin requests are not allowed.' }, 403);
    } catch (_) {
      return json({ error: 'Invalid request origin.' }, 403);
    }
  }
  if (request.headers.get('sec-fetch-site') === 'cross-site') {
    return json({ error: 'Cross-origin requests are not allowed.' }, 403);
  }
  if (!request.headers.get('content-type')?.toLowerCase().includes('application/json')) {
    return json({ error: 'Send a JSON request.' }, 415);
  }
  if (!env.AI || typeof env.AI.run !== 'function') {
    return json({ error: 'TechNova AI is not configured yet. The Cloudflare Workers AI binding named AI must be enabled for this Pages environment.' }, 503);
  }

  let body;
  try {
    const raw = await request.text();
    if (raw.length > 18000) return json({ error: 'Your request is too large. Shorten the conversation and try again.' }, 413);
    body = JSON.parse(raw);
  } catch (_) {
    return json({ error: 'The request body is not valid JSON.' }, 400);
  }

  if (!body || !Array.isArray(body.messages) || body.messages.length < 1 || body.messages.length > MAX_MESSAGES) {
    return json({ error: 'Send between 1 and 12 chat messages.' }, 400);
  }

  let totalChars = 0;
  const messages = [];
  for (const item of body.messages) {
    if (!item || !['user', 'assistant'].includes(item.role) || typeof item.content !== 'string') {
      return json({ error: 'A chat message has an invalid format.' }, 400);
    }
    const content = item.content.trim();
    if (!content || content.length > MAX_MESSAGE_CHARS) {
      return json({ error: 'Each message must contain between 1 and 4,000 characters.' }, 400);
    }
    totalChars += content.length;
    messages.push({ role: item.role, content });
  }
  if (messages[messages.length - 1].role !== 'user' || totalChars > MAX_TOTAL_CHARS) {
    return json({ error: 'The conversation is too long or does not end with a user message.' }, 400);
  }

  const prompt = [
    {
      role: 'system',
      content: 'You are TechNova AI, a helpful assistant on a technology learning and community website. Give clear, accurate, age-appropriate explanations. Be honest about uncertainty and never claim to have browsed the web, inspected a repository, or accessed live data unless the user provides that information in the conversation. For coding, explain changes and favour safe, defensive examples. Do not ask for passwords, API keys, or sensitive personal information. Keep answers readable and practical.'
    },
    ...messages
  ];

  try {
    const result = await env.AI.run(MODEL, {
      messages: prompt,
      max_completion_tokens: 1200,
      chat_template_kwargs: { enable_thinking: false, clear_thinking: true }
    });
    const reply = result?.response || result?.choices?.[0]?.message?.content;
    if (typeof reply !== 'string' || !reply.trim()) {
      return json({ error: 'The AI model returned an unexpected response. Please try again.' }, 502);
    }
    return json({ reply: reply.trim().slice(0, 12000) });
  } catch (error) {
    const message = String(error?.message || '');
    const safeMessage = /limit|quota|neurons|billing|capacity|rate/i.test(message)
      ? 'The free AI allowance or current capacity may have been reached. Please try again later.'
      : 'The AI service is temporarily unavailable. Please try again shortly.';
    return json({ error: safeMessage }, 502);
  }
}

export async function onRequest({ request }) {
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: { 'allow': 'POST, OPTIONS' } });
  return json({ error: 'Method not allowed.' }, 405);
}

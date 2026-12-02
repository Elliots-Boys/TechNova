const MODEL = 'gemini-2.5-flash-lite';
const MAX_MESSAGES = 12;
const MAX_MESSAGE_CHARS = 4000;
const SYSTEM_INSTRUCTION = `You are Gemini, the experimental AI assistant inside TechNova, a technology community website. Be friendly, clear and useful. Help with technology, programming, learning and project ideas. Explain concepts at an appropriate level, ask a concise clarifying question when needed, and be honest when uncertain. Do not claim to have accessed TechNova accounts, databases, live events or private site data unless that information is included in the conversation. Never ask users to share passwords, API keys or other secrets.`;

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get('Origin');
  const requestUrl = new URL(request.url);
  if (origin && origin !== requestUrl.origin) {
    return Response.json({ error: 'Cross-origin requests are not accepted.' }, { status: 403 });
  }
  if (!env.GEMINI_API_KEY) {
    return Response.json({ error: 'Gemini is not configured for this environment.' }, { status: 503 });
  }
  if (!request.headers.get('content-type')?.toLowerCase().includes('application/json')) {
    return Response.json({ error: 'Send a JSON request.' }, { status: 415 });
  }

  let payload;
  try {
    payload = await request.json();
  } catch (_) {
    return Response.json({ error: 'The request body must be valid JSON.' }, { status: 400 });
  }

  if (!payload || !Array.isArray(payload.messages) || payload.messages.length < 1 || payload.messages.length > MAX_MESSAGES) {
    return Response.json({ error: 'Send between 1 and 12 recent chat messages.' }, { status: 400 });
  }

  let totalChars = 0;
  const contents = [];
  for (const item of payload.messages) {
    if (!item || !['user', 'model'].includes(item.role) || typeof item.text !== 'string') {
      return Response.json({ error: 'A chat message has an invalid format.' }, { status: 400 });
    }
    const text = item.text.trim();
    if (!text || text.length > MAX_MESSAGE_CHARS) {
      return Response.json({ error: 'Each message must contain 1–4000 characters.' }, { status: 400 });
    }
    totalChars += text.length;
    contents.push({ role: item.role, parts: [{ text }] });
  }
  const rolesAlternate = contents.every((item, index) => index === 0 ? item.role === 'user' : item.role !== contents[index - 1].role);\n  if (totalChars > 16000 || contents[0].role !== 'user' || contents[contents.length - 1].role !== 'user' || !rolesAlternate) {
    return Response.json({ error: 'The conversation is too large or does not end with a user message.' }, { status: 400 });
  }

  try {
    const upstream = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + MODEL + ':generateContent', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': env.GEMINI_API_KEY
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
        contents,
        generationConfig: { temperature: 0.7, maxOutputTokens: 700 }
      }),
      signal: AbortSignal.timeout(25000)
    });

    const result = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      if (upstream.status === 429) {
        return Response.json({ error: 'The Gemini free-tier rate limit has been reached. Try again later.' }, { status: 429 });
      }
      console.error('Gemini API request failed with status:', upstream.status);
      return Response.json({ error: 'Google Gemini could not complete the request.' }, { status: 502 });
    }

    const reply = (result.candidates?.[0]?.content?.parts || [])
      .map(part => typeof part.text === 'string' ? part.text : '')
      .join('')
      .trim();
    if (!reply) {
      return Response.json({ error: 'Gemini did not return a text response.' }, { status: 502 });
    }

    return Response.json({ reply }, {
      headers: { 'Cache-Control': 'no-store' }
    });
  } catch (error) {
    console.error('Gemini request failed:', error?.name || 'Unknown error');
    return Response.json({ error: 'Gemini is temporarily unavailable. Please try again.' }, { status: 502 });
  }
}

export async function onRequestGet() {
  return Response.json({ error: 'Use POST to send a chat message.' }, { status: 405, headers: { Allow: 'POST' } });
}
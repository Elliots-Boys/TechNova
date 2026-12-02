// Change this one value to switch to the lighter model if needed.
const MODEL = 'gemini-3.8-flash';
// Alternative: const MODEL = 'gemini-3.5-flash-lite';
const MAX_MESSAGES = 12;
const MAX_MESSAGE_CHARS = 4000;
const MAX_TOTAL_CHARS = 16000;
const SYSTEM_INSTRUCTION = `You are Gemini, the AI assistant inside TechNova, a technology community website. Be friendly, clear and useful. Help with technology, programming, learning, troubleshooting and project ideas. Explain concepts in an accessible way, give practical examples, and ask a concise clarifying question when needed. Be honest about uncertainty. Do not claim to access TechNova accounts, databases, private site data or live events unless that information is provided in the conversation. Never ask users to share passwords, API keys or other secrets.`;

function jsonError(message, status) {
  return Response.json({ error: message }, {
    status,
    headers: { 'Cache-Control': 'no-store' }
  });
}

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get('Origin');
  const requestUrl = new URL(request.url);

  // This endpoint is intentionally same-origin with the TechNova Pages site.
  if (origin && origin !== requestUrl.origin) {
    return jsonError('Requests must come from the TechNova website.', 403);
  }

  if (!env.GEMINI_API_KEY) {
    return jsonError('Gemini is not configured for this environment.', 503);
  }

  const contentType = request.headers.get('content-type') || '';
  if (!contentType.toLowerCase().includes('application/json')) {
    return jsonError('Send a JSON request.', 415);
  }

  const declaredLength = Number(request.headers.get('content-length') || 0);
  if (declaredLength > 24000) {
    return jsonError('The request is too large.', 413);
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return jsonError('The request body must be valid JSON.', 400);
  }

  if (!payload || !Array.isArray(payload.messages) ||
      payload.messages.length < 1 || payload.messages.length > MAX_MESSAGES) {
    return jsonError('Send between 1 and 12 recent chat messages.', 400);
  }

  let totalChars = 0;
  const contents = [];

  for (const item of payload.messages) {
    if (!item || !['user', 'model'].includes(item.role) || typeof item.text !== 'string') {
      return jsonError('A chat message has an invalid format.', 400);
    }

    const messageText = item.text.trim();
    if (!messageText || messageText.length > MAX_MESSAGE_CHARS) {
      return jsonError('Each message must contain 1–4000 characters.', 400);
    }

    totalChars += messageText.length;
    contents.push({ role: item.role, parts: [{ text: messageText }] });
  }

  const rolesAlternate = contents.every((item, index) =>
    index === 0 ? item.role === 'user' : item.role !== contents[index - 1].role
  );

  if (totalChars > MAX_TOTAL_CHARS ||
      contents[0].role !== 'user' ||
      contents[contents.length - 1].role !== 'user' ||
      !rolesAlternate) {
    return jsonError('The conversation is too large or is not in a valid chat order.', 400);
  }

  try {
    const upstream = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/models/' + MODEL + ':generateContent',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': env.GEMINI_API_KEY
        },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
          contents,
          generationConfig: { temperature: 0.7, maxOutputTokens: 1200 }
        }),
        signal: AbortSignal.timeout(25000)
      }
    );

    const result = await upstream.json().catch(() => ({}));

    if (!upstream.ok) {
      if (upstream.status === 429) {
        return jsonError('The Gemini free-tier rate limit has been reached. Please try again later.', 429);
      }
      if (upstream.status === 400 || upstream.status === 404) {
        console.error('Gemini rejected the configured model or request:', upstream.status);
        return jsonError('Google Gemini rejected the request. Check the selected model and API access.', 502);
      }
      console.error('Gemini API request failed with status:', upstream.status);
      return jsonError('Google Gemini could not complete the request.', 502);
    }

    const reply = (result.candidates?.[0]?.content?.parts || [])
      .map(part => typeof part.text === 'string' ? part.text : '')
      .join('')
      .trim();

    if (!reply) {
      return jsonError('Gemini did not return a text response.', 502);
    }

    return Response.json({ reply }, {
      headers: { 'Cache-Control': 'no-store' }
    });
  } catch (error) {
    console.error('Gemini request failed:', error?.name || 'Unknown error');
    return jsonError('Gemini is temporarily unavailable. Please try again.', 502);
  }
}

export async function onRequestGet() {
  return jsonError('Use POST to send a chat message.', 405);
}

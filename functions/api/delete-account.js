const SUPABASE_URL = 'https://maxlbgiomkdfynnjoghs.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_3amRIAMooV9mO3sMzFTk4w_abOAuGX4';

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
  const url = new URL(request.url);
  const origin = request.headers.get('Origin');
  if (origin) {
    try {
      if (new URL(origin).origin !== url.origin) return json({ error: 'Cross-origin requests are not allowed.' }, 403);
    } catch (_) { return json({ error: 'Invalid request origin.' }, 403); }
  }
  if (request.headers.get('sec-fetch-site') === 'cross-site') return json({ error: 'Cross-origin requests are not allowed.' }, 403);
  if (!request.headers.get('content-type')?.toLowerCase().includes('application/json')) return json({ error: 'Send a JSON request.' }, 415);

  const token = (request.headers.get('authorization') || '').match(/^Bearer\s+(.+)$/i)?.[1]?.trim();
  if (!token || token.length > 10000) return json({ error: 'Sign in again before deleting your account.' }, 401);

  const adminKey = env.SUPABASE_SERVICE_ROLE_KEY || env.SUPABASE_SECRET_KEY;
  if (!adminKey) return json({ error: 'Account deletion is not configured for this environment yet.' }, 503);

  let body;
  try { body = await request.json(); } catch (_) { return json({ error: 'The confirmation details are invalid.' }, 400); }
  if (!body || typeof body.email !== 'string' || typeof body.password !== 'string' || !body.password || body.password.length > 1024 || body.confirmation !== 'DELETE') {
    return json({ error: 'Enter your account email, current password and DELETE to confirm.' }, 400);
  }
  if (typeof body.captchaToken !== 'string' || !body.captchaToken || body.captchaToken.length > 10000) {
    return json({ error: 'Complete the human verification check before confirming your password.' }, 400);
  }

  let authResponse;
  try {
    authResponse = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
      headers: { apikey: SUPABASE_PUBLISHABLE_KEY, authorization: `Bearer ${token}` },
      cache: 'no-store'
    });
  } catch (_) { return json({ error: 'TechNova could not verify your sign-in. Please try again.' }, 502); }
  if (!authResponse.ok) return json({ error: 'Your sign-in session is invalid. Please sign in again.' }, 401);

  let user;
  try { user = await authResponse.json(); } catch (_) { return json({ error: 'TechNova received an invalid account response.' }, 502); }
  if (!user?.id || !user.email || body.email.trim().toLowerCase() !== user.email.toLowerCase()) {
    return json({ error: 'The email address does not match your signed-in account.' }, 403);
  }

  // Re-authenticate with the current password; the temporary token is never returned to the browser.
  let passwordResponse;
  try {
    passwordResponse = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
      method: 'POST',
      headers: { apikey: SUPABASE_PUBLISHABLE_KEY, 'content-type': 'application/json' },
      body: JSON.stringify({
        email: user.email,
        password: body.password,
        gotrue_meta_security: { captcha_token: body.captchaToken }
      }),
      cache: 'no-store'
    });
  } catch (_) { return json({ error: 'TechNova could not verify your password. Please try again.' }, 502); }
  if (!passwordResponse.ok) {
    return json({ error: 'Your password or human verification could not be verified. Check your password and complete the verification again.' }, 403);
  }

  let verified;
  try { verified = await passwordResponse.json(); } catch (_) { return json({ error: 'TechNova received an invalid password-verification response.' }, 502); }
  if (verified?.user?.id !== user.id) return json({ error: 'Password verification did not match this account.' }, 403);

  let deletionResponse;
  try {
    deletionResponse = await fetch(`${SUPABASE_URL}/auth/v1/admin/users/${encodeURIComponent(user.id)}`, {
      method: 'DELETE',
      headers: { apikey: adminKey, authorization: `Bearer ${adminKey}` },
      cache: 'no-store'
    });
  } catch (_) { return json({ error: 'TechNova could not reach the account service. No deletion was confirmed; please try again.' }, 502); }
  if (!deletionResponse.ok) {
    return json({ error: 'Supabase could not complete the deletion. Related records or uploaded files may need attention. Your account has not been confirmed as deleted.' }, 409);
  }
  return json({ success: true });
}

export async function onRequest({ request }) {
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: { allow: 'POST, OPTIONS' } });
  return json({ error: 'Method not allowed.' }, 405);
}

const SUPABASE_URL = 'https://maxlbgiomkdfynnjoghs.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_3amRIAMooV9mO3sMzFTk4w_abOAuGX4';
const EMAIL_WORKER_URL = 'https://technova-email.elliotbranwood-7b9.workers.dev/send';
const NEW_ACCOUNT_WINDOW_MS = 7 * 24 * 60 * 60 * 1000;
const SENDING_LOCK_MS = 10 * 60 * 1000;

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

async function updateUserMetadata(accessToken, metadata) {
  return fetch(`${SUPABASE_URL}/auth/v1/user`, {
    method: 'PUT',
    headers: {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      authorization: `Bearer ${accessToken}`,
      'content-type': 'application/json'
    },
    body: JSON.stringify({ data: metadata }),
    cache: 'no-store'
  });
}

export async function onRequestPost({ request, env }) {
  const url = new URL(request.url);
  const origin = request.headers.get('Origin');

  if (origin) {
    try {
      if (new URL(origin).origin !== url.origin) {
        return json({ error: 'Cross-origin requests are not allowed.' }, 403);
      }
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

  const authorization = request.headers.get('authorization') || '';
  const accessToken = authorization.match(/^Bearer\s+(.+)$/i)?.[1]?.trim();
  if (!accessToken || accessToken.length > 10000) {
    return json({ error: 'A valid TechNova sign-in session is required.' }, 401);
  }

  if (!env.TECHNOVA_EMAIL_API_KEY) {
    return json({ error: 'The email service is not configured for this Pages environment.' }, 503);
  }

  let authResponse;
  try {
    authResponse = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
      headers: {
        apikey: SUPABASE_PUBLISHABLE_KEY,
        authorization: `Bearer ${accessToken}`
      },
      cache: 'no-store'
    });
  } catch (_) {
    return json({ error: 'TechNova could not verify your account right now.' }, 502);
  }

  if (!authResponse.ok) {
    return json({ error: 'Your sign-in session could not be verified.' }, 401);
  }

  let user;
  try {
    user = await authResponse.json();
  } catch (_) {
    return json({ error: 'TechNova received an invalid account response.' }, 502);
  }

  let requestBody;
  try {
    requestBody = await request.json();
  } catch (_) {
    return json({ error: 'A valid signup confirmation reference is required.' }, 400);
  }

  const signupNonce = user?.user_metadata?.technova_signup_nonce;
  const onboardingComplete = user?.user_metadata?.technova_onboarding_completed === true;
  if (
    !user?.id ||
    !requestBody?.signupNonce ||
    typeof signupNonce !== 'string' ||
    requestBody.signupNonce !== signupNonce
  ) {
    return json({ error: 'This session does not match the pending signup.' }, 403);
  }

  if (!onboardingComplete) {
    return json({ error: 'Complete your TechNova profile before requesting the welcome email.' }, 403);
  }

  if (!user.email || !(user.email_confirmed_at || user.confirmed_at)) {
    return json({ success: true, skipped: 'email_not_confirmed' });
  }

  const createdAt = Date.parse(user.created_at || '');
  const accountAge = Date.now() - createdAt;
  if (!Number.isFinite(createdAt) || accountAge < 0 || accountAge > NEW_ACCOUNT_WINDOW_MS) {
    return json({ success: true, skipped: 'account_not_new' });
  }

  const metadata = user.user_metadata && typeof user.user_metadata === 'object'
    ? user.user_metadata
    : {};
  if (!metadata.technova_onboarding_completed_at) {
    return json({ error: 'Complete your TechNova profile before requesting the welcome email.' }, 403);
  }

  const welcomeStatus = metadata.technova_welcome_email_status;
  const startedAt = Date.parse(metadata.technova_welcome_email_started_at || '');

  if (welcomeStatus === 'sent') {
    return json({ success: true, alreadySent: true });
  }

  if (welcomeStatus === 'sending' && Number.isFinite(startedAt) && Date.now() - startedAt < SENDING_LOCK_MS) {
    return json({ success: true, alreadyInProgress: true });
  }

  const sendingMetadata = {
    ...metadata,
    technova_welcome_email_status: 'sending',
    technova_welcome_email_started_at: new Date().toISOString()
  };

  let claimResponse;
  try {
    claimResponse = await updateUserMetadata(accessToken, sendingMetadata);
  } catch (_) {
    return json({ error: 'TechNova could not prepare your welcome email.' }, 502);
  }

  if (!claimResponse.ok) {
    return json({ error: 'TechNova could not safely prepare your welcome email.' }, 502);
  }

  const displayName = String(
    metadata.display_name ||
    metadata.full_name ||
    metadata.name ||
    user.email.split('@')[0]
  ).trim().slice(0, 100);

  let deliveryResponse;
  try {
    deliveryResponse = await fetch(EMAIL_WORKER_URL, {
      method: 'POST',
      headers: {
        authorization: `Bearer ${env.TECHNOVA_EMAIL_API_KEY}`,
        'content-type': 'application/json'
      },
      body: JSON.stringify({
        template: 'welcome',
        to: user.email,
        name: displayName
      })
    });
  } catch (_) {
    deliveryResponse = null;
  }

  let delivery;
  if (deliveryResponse?.ok) {
    try {
      delivery = await deliveryResponse.json();
    } catch (_) {
      delivery = null;
    }
  }

  if (!deliveryResponse?.ok || delivery?.success !== true) {
    try {
      await updateUserMetadata(accessToken, {
        ...sendingMetadata,
        technova_welcome_email_status: 'failed'
      });
    } catch (_) {
      // Keep the sending marker if the status update itself is unavailable.
    }
    return json({ error: 'The welcome email could not be sent. It can be retried on a later sign-in.' }, 502);
  }

  const sentMetadata = {
    ...sendingMetadata,
    technova_welcome_email_status: 'sent',
    technova_welcome_email_sent_at: new Date().toISOString()
  };

  let trackingSaved = false;
  try {
    const sentResponse = await updateUserMetadata(accessToken, sentMetadata);
    trackingSaved = sentResponse.ok;
  } catch (_) {
    trackingSaved = false;
  }

  return json({
    success: true,
    sent: true,
    trackingSaved
  });
}

export async function onRequest({ request }) {
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: { allow: 'POST, OPTIONS' } });
  }
  return json({ error: 'Method not allowed.' }, 405);
}

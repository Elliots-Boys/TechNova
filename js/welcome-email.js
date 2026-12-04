(() => {
  if (window.TechNovaWelcomeEmail) return;
  const client = window.supabaseClient;
  if (!client?.auth?.getSession) return;

  async function sendAfterOnboarding(sessionOverride = null) {
    let session = sessionOverride;
    if (!session) {
      const { data, error } = await client.auth.getSession();
      if (error) return { ok: false, error: error.message };
      session = data?.session;
    }
    const user = session?.user;
    const accessToken = session?.access_token;
    const params = new URLSearchParams(window.location.search);
    const signupNonce = params.get('technova_welcome_nonce') || user?.user_metadata?.technova_signup_nonce;

    if (!user?.id || !accessToken || !signupNonce ||
        user.user_metadata?.technova_signup_nonce !== signupNonce ||
        !user.user_metadata?.technova_onboarding_completed_at) {
      return { ok: false, error: 'The confirmed signup has not completed onboarding.' };
    }

    try {
      const response = await fetch('/api/welcome-email', {
        method: 'POST',
        headers: {
          authorization: 'Bearer ' + accessToken,
          'content-type': 'application/json'
        },
        credentials: 'same-origin',
        cache: 'no-store',
        body: JSON.stringify({ signupNonce })
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !(result.sent || result.alreadySent || result.alreadyInProgress)) {
        return { ok: false, error: result.error || 'The welcome email could not be sent.' };
      }
      const cleanUrl = new URL(window.location.href);
      cleanUrl.searchParams.delete('technova_welcome_nonce');
      window.history.replaceState(window.history.state, '', cleanUrl);
      return { ok: true, result };
    } catch (error) {
      console.warn('TechNova welcome email request failed:', error);
      return { ok: false, error: error.message || 'The welcome email request failed.' };
    }
  }

  window.TechNovaWelcomeEmail = { sendAfterOnboarding };
})();
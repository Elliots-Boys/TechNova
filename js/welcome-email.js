/* Welcome email is deliberately sent only after successful onboarding. */
(() => {
  'use strict';

  const client = window.supabaseClient;
  if (!client?.auth) return;

  let sending = false;

  async function sendAfterOnboarding(signupNonce) {
    if (sending) return { success: false, error: 'A welcome email request is already running.' };
    if (typeof signupNonce !== 'string' || !signupNonce) {
      return { success: false, error: 'The signup confirmation reference is missing.' };
    }

    sending = true;
    try {
      const { data, error } = await client.auth.getSession();
      if (error) throw error;
      const session = data?.session;
      const user = session?.user;
      if (!session?.access_token || !user?.id) throw new Error('Your sign-in session is not ready.');
      if (user.user_metadata?.technova_signup_nonce !== signupNonce) {
        throw new Error('This onboarding session does not match the confirmed signup.');
      }
      if (user.user_metadata?.technova_onboarding_completed !== true) {
        throw new Error('Complete your profile before requesting the welcome email.');
      }

      const response = await fetch('/api/welcome-email', {
        method: 'POST',
        headers: {
          authorization: `Bearer ${session.access_token}`,
          'content-type': 'application/json'
        },
        credentials: 'same-origin',
        cache: 'no-store',
        body: JSON.stringify({ signupNonce })
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || 'The welcome email could not be sent.');
      return { success: true, ...result };
    } catch (error) {
      console.warn('TechNova welcome email was not sent:', error);
      return { success: false, error: error.message || 'The welcome email could not be sent.' };
    } finally {
      sending = false;
    }
  }

  window.TechNovaWelcomeEmail = { sendAfterOnboarding };
})();

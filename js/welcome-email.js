(() => {
  const client = window.supabaseClient;
  if (!client?.auth?.onAuthStateChange) return;

  const params = new URLSearchParams(window.location.search);
  const pendingSignupNonce = params.get('technova_welcome_nonce');
  if (!pendingSignupNonce) return;

  let requestInFlight = false;
  let completed = false;

  function clearSignupMarker() {
    const nextUrl = new URL(window.location.href);
    nextUrl.searchParams.delete('technova_welcome_nonce');
    window.history.replaceState(window.history.state, '', nextUrl);
  }

  async function queueWelcomeEmail(session) {
    const user = session?.user;
    const accessToken = session?.access_token;

    // A restored session only qualifies if it carries this signup's nonce.
    if (
      completed ||
      requestInFlight ||
      !user?.id ||
      !accessToken ||
      user.user_metadata?.technova_signup_nonce !== pendingSignupNonce
    ) return;

    requestInFlight = true;
    try {
      const response = await fetch('/api/welcome-email', {
        method: 'POST',
        headers: {
          authorization: `Bearer ${accessToken}`,
          'content-type': 'application/json'
        },
        credentials: 'same-origin',
        cache: 'no-store',
        body: JSON.stringify({ signupNonce: pendingSignupNonce })
      });

      const result = await response.json().catch(() => ({}));
      if (response.ok && (result.sent || result.alreadySent || result.alreadyInProgress)) {
        completed = true;
        clearSignupMarker();
      } else {
        console.warn('TechNova welcome email was not sent:', result.error || response.status || result.skipped);
      }
    } catch (error) {
      console.warn('TechNova welcome email request failed:', error);
    } finally {
      requestInFlight = false;
    }
  }

  client.auth.onAuthStateChange((event, session) => {
    if (event === 'INITIAL_SESSION' || event === 'SIGNED_IN') {
      queueWelcomeEmail(session);
    }
  });

  // Covers a listener loaded after INITIAL_SESSION without accepting unrelated sessions.
  client.auth.getSession()
    .then(({ data, error }) => {
      if (error) {
        console.warn('TechNova could not inspect the confirmation session:', error.message);
        return;
      }
      queueWelcomeEmail(data?.session);
    })
    .catch(error => console.warn('TechNova confirmation session check failed:', error));
})();

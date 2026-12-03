(() => {
  const client = window.supabaseClient;
  if (!client?.auth?.onAuthStateChange) return;

  let requestInFlight = false;
  let lastAttemptedUserId = null;

  function queueWelcomeEmail(session) {
    const userId = session?.user?.id;
    const accessToken = session?.access_token;
    if (!userId || !accessToken || requestInFlight || lastAttemptedUserId === userId) return;

    requestInFlight = true;
    lastAttemptedUserId = userId;

    // Defer network work until after the Supabase auth callback has returned.
    window.setTimeout(async () => {
      try {
        const response = await fetch('/api/welcome-email', {
          method: 'POST',
          headers: {
            authorization: `Bearer ${accessToken}`,
            'content-type': 'application/json'
          },
          credentials: 'same-origin',
          cache: 'no-store',
          body: JSON.stringify({})
        });

        if (!response.ok) {
          const result = await response.json().catch(() => ({}));
          console.warn('TechNova welcome email was not sent:', result.error || response.status);
        }
      } catch (error) {
        console.warn('TechNova welcome email request failed:', error);
      } finally {
        requestInFlight = false;
      }
    }, 0);
  }

  client.auth.onAuthStateChange((event, session) => {
    if (event === 'INITIAL_SESSION' || event === 'SIGNED_IN') {
      queueWelcomeEmail(session);
    }

    if (event === 'SIGNED_OUT') {
      lastAttemptedUserId = null;
    }
  });

  // Also check the current session in case INITIAL_SESSION fired before this
  // dynamically loaded listener was ready.
  client.auth.getSession()
    .then(({ data, error }) => {
      if (error) {
        console.warn('TechNova could not inspect the current session for welcome email:', error.message);
        return;
      }
      queueWelcomeEmail(data?.session);
    })
    .catch(error => console.warn('TechNova session check for welcome email failed:', error));
})();

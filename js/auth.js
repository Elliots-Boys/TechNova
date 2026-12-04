const supabaseClient = window.supabase.createClient(
  window.TECHNOVA_SUPABASE_URL,
  window.TECHNOVA_SUPABASE_PUBLISHABLE_KEY
);

/*
  Make the client available globally as well.
*/
window.supabaseClient = supabaseClient;

let technovaPasswordRecoveryReady = false;



/* hCaptcha integration for Supabase email authentication. */
const TECHNOVA_HCAPTCHA_SITEKEY = '3e4a23f2-aad4-4ed4-9320-90e0d6d23304';
let technovaCaptchaToken = null;
let technovaCaptchaWidgetId = null;

function renderTechNovaHCaptcha() {
  const container = document.getElementById('hcaptcha-container');
  if (!container || !window.hcaptcha || technovaCaptchaWidgetId !== null) return;
  try {
    technovaCaptchaWidgetId = window.hcaptcha.render(container, {
      sitekey: TECHNOVA_HCAPTCHA_SITEKEY,
      theme: 'dark',
      callback: token => {
        technovaCaptchaToken = token;
        showAuthMessage('Verification completed.', true);
      },
      'expired-callback': () => {
        technovaCaptchaToken = null;
        showAuthMessage('Your verification expired. Please complete it again.');
      },
      'error-callback': () => {
        technovaCaptchaToken = null;
        showAuthMessage('hCaptcha could not load. Check that this domain is allowed in your hCaptcha site settings, then refresh.');
      }
    });
  } catch (error) {
    console.error('TechNova hCaptcha render error:', error);
    showAuthMessage('hCaptcha could not be displayed. Please refresh the page.');
  }
}

window.onTechNovaHCaptchaLoad = renderTechNovaHCaptcha;

window.addEventListener('load', renderTechNovaHCaptcha);

document.addEventListener('DOMContentLoaded', () => {
  if (window.hcaptcha) renderTechNovaHCaptcha();
});

function getTechNovaCaptchaToken() {
  if (!technovaCaptchaToken) {
    showAuthMessage('Please complete the hCaptcha challenge before continuing.');
    return null;
  }
  return technovaCaptchaToken;
}

function resetTechNovaCaptcha() {
  technovaCaptchaToken = null;
  if (window.hcaptcha && technovaCaptchaWidgetId !== null) {
    window.hcaptcha.reset(technovaCaptchaWidgetId);
  }
}


/*
  Google provider token
*/
window.__technovaGoogleProviderToken = null;

async function sendTechNovaSecurityAlert(eventType, session) {
  if (!session?.access_token || !['sign_in', 'password_changed'].includes(eventType)) return;
  try {
    await fetch('/api/security-alert', {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${session.access_token}` },
      body: JSON.stringify({ event: eventType }),
      cache: 'no-store',
      credentials: 'same-origin'
    });
  } catch (error) {
    console.warn('TechNova security notification could not be requested:', error);
  }
}

supabaseClient.auth.onAuthStateChange((event, session) => {
  if (event === 'SIGNED_IN' && session?.access_token) {
    void sendTechNovaSecurityAlert('sign_in', session);
  }


  if (event === 'PASSWORD_RECOVERY') {
    technovaPasswordRecoveryReady = true;
    updatePasswordResetPageState();
    showAuthMessage('Password reset link verified. You can now choose a new password.', true);
  }

  if (
    session?.provider_token &&
    session?.user?.app_metadata?.provider === 'google'
  ) {
    window.__technovaGoogleProviderToken =
      session.provider_token;
  }

  if (event === 'SIGNED_OUT') {
    window.__technovaGoogleProviderToken = null;
  }

});


/*
  Display authentication messages
*/
function showAuthMessage(message, good = false) {

  const el = document.querySelector('#authMessage');

  if (!el) return;

  el.textContent = message;

  el.className =
    `auth-message show${good ? ' good' : ''}`;
}


/*
  Button loading state
*/
function setBusy(button, busy, label) {

  if (!button) return;

  button.disabled = busy;

  button.textContent =
    busy ? 'Please wait…' : label;
}


/*
  Google Drive scope
*/
const GOOGLE_DRIVE_SCOPE =
  'openid email profile https://www.googleapis.com/auth/drive.file';


/*
  Resolve where the user should return after authentication.

  OAuth consent requests use ?redirect=/pages/oauth-consent.html?authorization_id=...
  Only same-origin destinations are accepted so this cannot become an open redirect.
*/
function getAuthReturnPath() {

  const params =
    new URLSearchParams(location.search);

  const redirect =
    params.get('redirect');

  if (redirect) {

    try {

      const target =
        new URL(
          redirect,
          location.origin
        );

      if (
        target.origin ===
        location.origin
      ) {

        return (
          target.pathname +
          target.search +
          target.hash
        );

      }

    } catch (error) {

      console.warn(
        'Ignored invalid TechNova auth redirect:',
        error
      );

    }

  }


  const next =
    params.get('next');

  if (next === 'events.html') {
    return '/pages/events.html';
  }

  if (next === 'google-drive.html') {
    return '/pages/google-drive.html';
  }

  if (next === 'support-tickets.html') {
    return '/pages/support-tickets.html';
  }

  if (next === 'admin-tickets.html') {
    return '/pages/admin-tickets.html';
  }

  return '/pages/dashboard.html';
}


function getAuthReturnUrl() {

  return (
    location.origin +
    getAuthReturnPath()
  );

}


/*
  GOOGLE LOGIN
*/
async function signInWithGoogle(event) {

  event?.preventDefault();

  const button =
    document.querySelector('#googleLoginBtn, #googleSignupBtn');

  setBusy(
    button,
    true,
    'Continue with Google'
  );

  const destination =
    getAuthReturnUrl();


  const { error } =
    await supabaseClient.auth.signInWithOAuth({

      provider: 'google',

      options: {

        redirectTo: destination,

        scopes: GOOGLE_DRIVE_SCOPE,

        queryParams: {
          access_type: 'offline',
          prompt: 'consent',
          include_granted_scopes: 'true'
        }

      }

    });


  if (error) {

    setBusy(
      button,
      false,
      'Continue with Google'
    );

    showAuthMessage(
      error.message ||
      'Google sign-in could not be started.'
    );

  }

}


/*
  GITHUB LOGIN
*/
async function signInWithGitHub(event) {

  event?.preventDefault();

  const button =
    document.querySelector('#github-login');

  setBusy(
    button,
    true,
    'Continue with GitHub'
  );


  const destination =
    getAuthReturnUrl();


  const { error } =
    await supabaseClient.auth.signInWithOAuth({

      provider: 'github',

      options: {
        redirectTo: destination
      }

    });


  if (error) {

    console.error(
      'GitHub OAuth error:',
      error
    );

    setBusy(
      button,
      false,
      'Continue with GitHub'
    );

    showAuthMessage(
      error.message ||
      'GitHub login could not be started.'
    );

  }

}


/*
  DISCORD LOGIN
*/
async function signInWithDiscord(event) {

  event?.preventDefault();

  const button =
    document.querySelector('#discord-login');

  setBusy(
    button,
    true,
    'Continue with Discord'
  );

  const destination =
    getAuthReturnUrl();

  const { error } =
    await supabaseClient.auth.signInWithOAuth({

      provider: 'discord',

      options: {
        redirectTo: destination,
        scopes: 'identify email'
      }

    });

  if (error) {

    console.error(
      'Discord OAuth error:',
      error
    );

    setBusy(
      button,
      false,
      'Continue with Discord'
    );

    showAuthMessage(
      error.message ||
      'Discord login could not be started.'
    );

  }

}


/*
  SPOTIFY LOGIN
*/
async function signInWithSpotify(event) {

  event?.preventDefault();

  const button =
    document.querySelector('#spotify-login, #spotify-signup');

  setBusy(
    button,
    true,
    'Continue with Spotify'
  );

  const destination =
    getAuthReturnUrl();

  const { error } =
    await supabaseClient.auth.signInWithOAuth({

      provider: 'spotify',

      options: {
        redirectTo: destination
      }

    });

  if (error) {

    console.error(
      'Spotify OAuth error:',
      error
    );

    setBusy(
      button,
      false,
      'Continue with Spotify'
    );

    showAuthMessage(
      error.message ||
      'Spotify login could not be started.'
    );

  }

}


/*
  TWITCH LOGIN
*/
async function signInWithTwitch(event) {

  event?.preventDefault();

  const button =
    document.querySelector('#twitch-login');

  setBusy(
    button,
    true,
    'Continue with Twitch'
  );

  const destination =
    getAuthReturnUrl();

  const { error } =
    await supabaseClient.auth.signInWithOAuth({

      provider: 'twitch',

      options: {
        redirectTo: destination
      }

    });

  if (error) {

    console.error(
      'Twitch OAuth error:',
      error
    );

    setBusy(
      button,
      false,
      'Continue with Twitch'
    );

    showAuthMessage(
      error.message ||
      'Twitch login could not be started.'
    );

  }

}


/*
  ROBLOX LOGIN
*/
async function signInWithRoblox(event) {

  event?.preventDefault();

  const button =
    document.querySelector('#roblox-login, #roblox-signup');

  setBusy(
    button,
    true,
    'Continue with Roblox'
  );

  const destination =
    getAuthReturnUrl();

  const { error } =
    await supabaseClient.auth.signInWithOAuth({

      provider: 'custom:roblox',

      options: {
        redirectTo: destination
      }

    });

  if (error) {

    console.error(
      'Roblox OAuth error:',
      error
    );

    setBusy(
      button,
      false,
      'Continue with Roblox'
    );

    showAuthMessage(
      error.message ||
      'Roblox login could not be started.'
    );

  }

}


/*
  GOOGLE DRIVE CONNECTION
*/
async function connectGoogleDrive(event) {

  event?.preventDefault();


  const {
    data: { user }
  } = await supabaseClient.auth.getUser();


  if (!user) {

    location.href =
      'login.html?next=google-drive.html';

    return;

  }


  const button =
    document.querySelector('#connectDriveBtn');


  setBusy(
    button,
    true,
    'Connect Google Drive'
  );


  const destination =
    `${location.origin}/pages/google-drive.html?connected=1`;


  const { error } =
    await supabaseClient.auth.signInWithOAuth({

      provider: 'google',

      options: {

        redirectTo: destination,

        scopes: GOOGLE_DRIVE_SCOPE,

        queryParams: {
          access_type: 'offline',
          prompt: 'consent',
          include_granted_scopes: 'true'
        }

      }

    });


  if (error) {

    setBusy(
      button,
      false,
      'Connect Google Drive'
    );


    const el =
      document.querySelector('#driveMessage');


    if (el) {

      el.textContent =
        error.message ||
        'Google Drive could not be connected.';

      el.classList.add('show');

    }

  }

}


/*
  EMAIL SIGN UP
*/
async function signUp(event) {

  event?.preventDefault();


  const name =
    document.querySelector('#name')?.value.trim() || '';

  const email =
    document.querySelector('#email')?.value.trim() || '';

  const password =
    document.querySelector('#password')?.value || '';


  const button =
    document.querySelector('#signupBtn');


  if (!email || password.length < 8) {

    showAuthMessage(
      'Enter a valid email and a password of at least 8 characters.'
    );

    return;

  }


  const captchaToken = getTechNovaCaptchaToken();
  if (!captchaToken) return;

  setBusy(
    button,
    true,
    'Create account'
  );

  const pendingWelcomeNonce = crypto.randomUUID();
  const confirmationUrl = new URL('onboarding.html', window.location.href);
  confirmationUrl.pathname = '/pages/onboarding.html';
  confirmationUrl.searchParams.set('technova_welcome_nonce', pendingWelcomeNonce);

  const { error } =
    await supabaseClient.auth.signUp({

      email,
      password,

      options: {

        data: {
          display_name:
            name ||
            email.split('@')[0],
          technova_signup_nonce: pendingWelcomeNonce
        },

        emailRedirectTo: confirmationUrl.toString(),

        captchaToken

      }

    });

  resetTechNovaCaptcha();


  setBusy(
    button,
    false,
    'Create account'
  );


  if (error) {

    showAuthMessage(
      error.message
    );

    return;

  }


  showAuthMessage(
    'Account created. Check your email to confirm your address, then log in.',
    true
  );


  document
    .querySelector('#signupForm')
    ?.reset();

}


/*
  EMAIL LOGIN
*/
async function signIn(event) {

  event?.preventDefault();


  const email =
    document.querySelector('#email')
      ?.value.trim() || '';


  const password =
    document.querySelector('#password')
      ?.value || '';


  const button =
    document.querySelector('#loginBtn');


  if (!email || !password) {

    showAuthMessage(
      'Enter your email address and password.'
    );

    return;

  }


  const captchaToken = getTechNovaCaptchaToken();
  if (!captchaToken) return;

  setBusy(
    button,
    true,
    'Log in'
  );

  const { error } =
    await supabaseClient.auth.signInWithPassword({
      email,
      password,
      options: { captchaToken }
    });

  resetTechNovaCaptcha();


  setBusy(
    button,
    false,
    'Log in'
  );


  if (error) {

    showAuthMessage(
      error.message
    );

    return;

  }


  location.href =
    getAuthReturnPath();

}


/*
  PASSWORD RESET EMAIL
*/
async function resetPassword(event) {
  event?.preventDefault();

  const email = document.querySelector('#email')?.value.trim() || '';
  if (!email) {
    showAuthMessage('Enter your email address first, then choose Forgot password.');
    return;
  }

  const captchaToken = getTechNovaCaptchaToken();
  if (!captchaToken) return;

  const { error } = await supabaseClient.auth.resetPasswordForEmail(email, {
    redirectTo: `${location.origin}/pages/password-reset.html`,
    captchaToken
  });

  resetTechNovaCaptcha();

  if (error) {
    showAuthMessage(error.message || 'A password reset email could not be sent.');
    return;
  }

  showAuthMessage('If an account exists for that email, password reset instructions have been sent.', true);
}


/*
  PASSWORD RESET PAGE
*/

function updatePasswordResetPageState() {
  const form = document.querySelector('#passwordResetForm');
  const notice = document.querySelector('#passwordResetNotice');
  if (!form || !notice) return;

  form.hidden = !technovaPasswordRecoveryReady;
  notice.textContent = technovaPasswordRecoveryReady
    ? 'Choose a new password for your TechNova account.'
    : 'Open the password reset link from your email to continue.';
}

async function submitPasswordReset(event) {
  event?.preventDefault();

  if (!technovaPasswordRecoveryReady) {
    showAuthMessage('This reset link is not active. Request a new password reset email and open its link.');
    return;
  }

  const password = document.querySelector('#newPassword')?.value || '';
  const confirmation = document.querySelector('#confirmPassword')?.value || '';
  const button = document.querySelector('#passwordResetBtn');

  if (password.length < 8) {
    showAuthMessage('Your new password must be at least 8 characters.');
    return;
  }

  if (password !== confirmation) {
    showAuthMessage('The passwords do not match. Please check both fields.');
    return;
  }

  setBusy(button, true, 'Update password');

  const { error } = await supabaseClient.auth.updateUser({ password });

  if (error) {
    setBusy(button, false, 'Update password');
    showAuthMessage(error.message || 'Your password could not be updated.');
    return;
  }

  const { data: { session: updatedSession } } = await supabaseClient.auth.getSession();
  await sendTechNovaSecurityAlert('password_changed', updatedSession);
  technovaPasswordRecoveryReady = false;
  await supabaseClient.auth.signOut();
  document.querySelector('#passwordResetForm')?.setAttribute('hidden', '');
  document.querySelector('#passwordResetSuccessLink')?.removeAttribute('hidden');
  showAuthMessage('Your password has been updated successfully. You can now log in using your new password.', true);
  updatePasswordResetPageState();
}


/*
  SIGN OUT
*/
async function signOut(event) {

  event?.preventDefault();

  window.__technovaGoogleProviderToken = null;

  await supabaseClient.auth.signOut();

  location.href =
    '../index.html';

}


/*
  ACCOUNT MESSAGE
*/
function setAccountMessage(message) {

  const el =
    document.querySelector('#accountMessage');

  if (!el) {
    return;
  }

  el.textContent = message;

  el.classList.add('show');

}


/*
  LOAD ACCOUNT
*/
async function loadAccount() {

  const list =
    document.querySelector('#myEvents');


  try {

    const {
      data: { user },
      error: userError
    } =
      await supabaseClient.auth.getUser();


    if (userError) {

      const params =
        new URLSearchParams(location.search);

      const hashParams =
        new URLSearchParams(
          location.hash.replace(/^#/, '')
        );

      const oauthDescription =
        params.get('error_description') ||
        hashParams.get('error_description') ||
        '';

      const sessionMissing =
        /auth session missing/i.test(
          userError.message || ''
        );

      if (sessionMissing) {

        document
          .querySelector('#accountStatus')
          ?.replaceChildren(
            document.createTextNode(
              'You are not signed in.'
            )
          );

        if (
          /premium subscription required/i.test(
            oauthDescription
          )
        ) {

          setAccountMessage(
            'Spotify sign-in could not finish because Spotify requires an active Premium subscription for the owner of this developer app.'
          );

        } else {

          setAccountMessage(
            oauthDescription
              ? `Sign-in could not be completed: ${oauthDescription}`
              : 'Your sign-in did not complete. Please return to the login page and try again.'
          );

        }

        return;

      }

      throw userError;

    }


    if (!user) {

      location.href =
        'login.html';

      return;

    }


    const nameFallback =
      user.email?.split('@')[0] ||
      'TechNova member';


    document
      .querySelector('#accountEmail')
      ?.replaceChildren(
        document.createTextNode(
          user.email || ''
        )
      );


    document
      .querySelector('#accountName')
      ?.replaceChildren(
        document.createTextNode(
          nameFallback
        )
      );


    const {
      data: profile,
      error: profileError
    } =
      await supabaseClient
        .from('profiles')
        .select(
          'display_name,bio,created_at'
        )
        .eq('id', user.id)
        .maybeSingle();


    if (profileError) {

      console.warn(
        'Profile could not be loaded:',
        profileError.message
      );

    }


    const displayName =
      profile?.display_name ||
      user.user_metadata?.display_name ||
      user.user_metadata?.full_name ||
      user.user_metadata?.name ||
      user.user_metadata?.preferred_username ||
      user.user_metadata?.nickname ||
      nameFallback;


    document
      .querySelector('#accountName')
      ?.replaceChildren(
        document.createTextNode(
          displayName
        )
      );


    document
      .querySelector('#accountBio')
      ?.replaceChildren(
        document.createTextNode(
          profile?.bio ||
          'No bio added yet.'
        )
      );


    const status =
      document.querySelector('#accountStatus');


    if (status) {

      const joined =
        profile?.created_at
          ? new Date(
              profile.created_at
            ).toLocaleDateString(
              undefined,
              {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
              }
            )
          : '';


      status.textContent =
        joined
          ? `Signed in · Member since ${joined}`
          : 'Signed in successfully';

    }


    if (!list) {
      return;
    }


    const {
      data: registrations,
      error: registrationError
    } =
      await supabaseClient
        .from('event_registrations')
        .select(
          'event_id,created_at,events(title,event_date,event_time,location,event_type)'
        )
        .eq('user_id', user.id)
        .order(
          'created_at',
          {
            ascending: false
          }
        );


    if (registrationError) {
      throw registrationError;
    }


    if (!registrations?.length) {

      list.innerHTML =
        '<p class="loading">You have not registered for any events yet. <a href="events.html" style="color:#32d6ff">Browse events →</a></p>';

      return;

    }


    list.replaceChildren(

      ...registrations.map(r => {

        const item =
          document.createElement('div');

        item.className =
          'event-item';


        const icon =
          document.createElement('div');

        icon.className =
          'event-icon';

        icon.textContent =
          '🎟️';


        const body =
          document.createElement('div');


        const title =
          document.createElement('div');

        title.className =
          'event-title';

        title.textContent =
          r.events?.title ||
          'TechNova event';


        const meta =
          document.createElement('div');

        meta.className =
          'event-meta';

        meta.textContent =
          [
            r.events?.event_date,
            r.events?.event_time,
            r.events?.location
          ]
            .filter(Boolean)
            .join(' · ') ||
          'Registration saved';


        const actions =
          document.createElement('div');

        actions.className =
          'event-actions';


        const cancel =
          document.createElement('button');

        cancel.className =
          'cancel-event';

        cancel.type =
          'button';

        cancel.textContent =
          'Remove';


        cancel.addEventListener(
          'click',
          () =>
            cancelEvent(
              r.event_id,
              item,
              r.events?.title ||
              'this event'
            )
        );


        actions.append(cancel);

        body.append(
          title,
          meta
        );

        item.append(
          icon,
          body,
          actions
        );


        return item;

      })

    );


  } catch (error) {

    console.error(
      'TechNova account error:',
      error
    );


    document
      .querySelector('#accountStatus')
      ?.replaceChildren(
        document.createTextNode(
          'Signed in, but some account data could not be loaded.'
        )
      );


    if (list) {

      list.innerHTML =
        '<p class="loading">We could not load your events right now. Refresh the page and try again.</p>';

    }


    setAccountMessage(
      error?.message ||
      'There was a problem loading your account.'
    );

  }

}


/*
  EVENT REGISTRATION
*/
async function registerForEvent(eventId) {

  const {
    data: { user }
  } =
    await supabaseClient.auth.getUser();


  if (!user) {

    location.href =
      'login.html?next=events.html';

    return;

  }


  const { error } =
    await supabaseClient.rpc(
      'register_for_event',
      {
        p_event_id: eventId
      }
    );


  if (error) {

    alert(
      error.message ||
      'Registration could not be completed.'
    );

    return;

  }


  alert(
    'Registration saved to your TechNova account.'
  );

}


/*
  CANCEL EVENT
*/
async function cancelEvent(
  eventId,
  item,
  eventTitle
) {

  if (
    !confirm(
      `Remove your registration for "${eventTitle}"?`
    )
  ) {
    return;
  }


  const button =
    item.querySelector(
      '.cancel-event'
    );


  if (button) {

    button.disabled =
      true;

    button.textContent =
      'Removing…';

  }


  const {
    data: { user }
  } =
    await supabaseClient.auth.getUser();


  if (!user) {

    location.href =
      'login.html';

    return;

  }


  const { error } =
    await supabaseClient
      .from('event_registrations')
      .delete()
      .eq('event_id', eventId)
      .eq('user_id', user.id);


  if (error) {

    if (button) {

      button.disabled =
        false;

      button.textContent =
        'Remove';

    }


    setAccountMessage(
      error.message ||
      'Could not remove the registration.'
    );

    return;

  }


  item.remove();


  const list =
    document.querySelector(
      '#myEvents'
    );


  if (
    list &&
    !list.querySelector(
      '.event-item'
    )
  ) {

    list.innerHTML =
      '<p class="loading">You have not registered for any events yet. <a href="events.html" style="color:#32d6ff">Browse events →</a></p>';

  }

}


/*
  PAGE INITIALISATION
*/
document.addEventListener(
  'DOMContentLoaded',
  async () => {

    /*
      Signed-in visitors should not land back on the login form.
      Keep explicit same-origin redirects and password-reset flows intact.
    */
    if (
      document.querySelector('#loginForm') &&
      !new URLSearchParams(location.search).has('reset')
    ) {
      const { data: { session }, error: sessionError } =
        await supabaseClient.auth.getSession();
      if (!sessionError && session) {
        location.replace(getAuthReturnPath());
        return;
      }
    }

    /*
      Preserve an OAuth authorization request while the user
      moves between the login and sign-up pages.
    */
    const authRedirect =
      new URLSearchParams(location.search)
        .get('redirect');

    if (authRedirect) {

      document
        .querySelectorAll(
          'a[href="login.html"], a[href="signup.html"]'
        )
        .forEach(link => {

          const page =
            link
              .getAttribute('href')
              .split('?')[0];

          link.href =
            `${page}?redirect=${encodeURIComponent(authRedirect)}`;

        });

    }


    /*
      Sign up
    */
    document
      .querySelector('#signupForm')
      ?.addEventListener(
        'submit',
        signUp
      );


    /*
      Email login
    */
    document
      .querySelector('#loginForm')
      ?.addEventListener(
        'submit',
        signIn
      );


    /*
      Google login
    */
    document
      .querySelector(
        '#googleLoginBtn, #googleSignupBtn'
      )
      ?.addEventListener(
        'click',
        signInWithGoogle
      );


    /*
      GitHub login
    */
    document
      .querySelector('#github-login')
      ?.addEventListener(
        'click',
        signInWithGitHub
      );


    /*
      Discord login
    */
    document
      .querySelector('#discord-login')
      ?.addEventListener(
        'click',
        signInWithDiscord
      );


    /*
      Spotify login / sign-up
    */
    document
      .querySelector('#spotify-login, #spotify-signup')
      ?.addEventListener(
        'click',
        signInWithSpotify
      );


    /*
      Twitch login
    */
    document
      .querySelector('#twitch-login')
      ?.addEventListener(
        'click',
        signInWithTwitch
      );


    /*
      Roblox login / sign-up
    */
    document
      .querySelector('#roblox-login, #roblox-signup')
      ?.addEventListener(
        'click',
        signInWithRoblox
      );


    /*
      Google Drive
    */
    document
      .querySelector('#connectDriveBtn')
      ?.addEventListener(
        'click',
        connectGoogleDrive
      );



    /*
      Password reset request and completion
    */
    document
      .querySelector('#forgotPassword')
      ?.addEventListener('click', resetPassword);

    document
      .querySelector('#passwordResetForm')
      ?.addEventListener('submit', submitPasswordReset);

    updatePasswordResetPageState();


    /*
      Logout
    */
    document
      .querySelector('#logoutBtn')
      ?.addEventListener(
        'click',
        signOut
      );


    /*
      Account page
    */
    if (
      document.querySelector(
        '#myEvents'
      )
    ) {

      loadAccount();

    }


  }
);

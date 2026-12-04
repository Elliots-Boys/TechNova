(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const client = window.supabaseClient;
  const params = new URLSearchParams(location.search);
  const signupNonce = params.get('technova_welcome_nonce');
  let avatarDataUrl = '';
  let currentSession = null;

  function status(message, error = false) {
    const el = $('onboardingStatus');
    el.textContent = message;
    el.classList.toggle('error', error);
  }

  async function prepareAvatar(file) {
    if (!file) return '';
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) throw new Error('Choose a JPG, PNG or WebP image.');
    if (file.size > 8 * 1024 * 1024) throw new Error('Choose an image smaller than 8 MB.');
    const image = await createImageBitmap(file);
    const scale = Math.min(1, 320 / Math.max(image.width, image.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(image.width * scale));
    canvas.height = Math.max(1, Math.round(image.height * scale));
    const context = canvas.getContext('2d');
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    image.close();
    return canvas.toDataURL('image/jpeg', 0.78);
  }

  $('avatarFile').addEventListener('change', async event => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      avatarDataUrl = await prepareAvatar(file);
      $('avatarPreview').src = avatarDataUrl;
      status('Profile picture ready.');
    } catch (error) {
      avatarDataUrl = '';
      status(error.message || 'That image could not be prepared.', true);
    }
  });

  async function initialise() {
    if (!client || !signupNonce) {
      status('This onboarding link is incomplete. Please use the confirmation link from your signup email.', true);
      $('completeOnboarding').disabled = true;
      return;
    }
    const { data, error } = await client.auth.getSession();
    if (error || !data.session?.user) {
      status('Your confirmed session could not be restored. Please open your confirmation email link again.', true);
      $('completeOnboarding').disabled = true;
      return;
    }
    currentSession = data.session;
    if (currentSession.user.user_metadata?.technova_signup_nonce !== signupNonce) {
      status('This link does not match the signed-in account. Please use the confirmation email for this account.', true);
      $('completeOnboarding').disabled = true;
      return;
    }
    $('displayName').value = currentSession.user.user_metadata?.display_name || currentSession.user.email?.split('@')[0] || '';
    status('Your email is confirmed. Complete your profile below.');
  }

  $('onboardingForm').addEventListener('submit', async event => {
    event.preventDefault();
    const button = $('completeOnboarding');
    if (button.disabled || !currentSession) return;
    const displayName = $('displayName').value.trim();
    const bio = $('bio').value.trim();
    const referralSource = $('referralSource').value;
    if (!displayName || !referralSource) {
      status('Please add a display name and tell us how you found TechNova.', true);
      return;
    }
    button.disabled = true;
    status('Saving your profile…');
    try {
      const avatarUrl = avatarDataUrl || currentSession.user.user_metadata?.avatar_url || null;
      await window.TechNovaProfile.update({ display_name: displayName, avatar_url: avatarUrl, bio: bio || null });
      const { data: updated, error: metadataError } = await client.auth.updateUser({
        data: {
          ...currentSession.user.user_metadata,
          display_name: displayName,
          avatar_url: avatarUrl,
          technova_referral_source: referralSource,
          technova_onboarding_completed: true,
          technova_onboarding_completed_at: new Date().toISOString()
        }
      });
      if (metadataError) throw metadataError;

      const { data: sessionData, error: sessionError } = await client.auth.getSession();
      if (sessionError) throw sessionError;
      currentSession = sessionData.session || { ...currentSession, user: updated.user };

      status('Profile saved. Sending your welcome email…');
      if (!window.TechNovaWelcomeEmail?.sendAfterOnboarding) {
        throw new Error('The welcome email service is unavailable. Please refresh the page and try again.');
      }

      const emailResult = await window.TechNovaWelcomeEmail.sendAfterOnboarding(signupNonce);
      if (!emailResult?.success) {
        const reason = emailResult?.error || 'The email service did not confirm delivery.';
        status(`Your profile has been saved, but the welcome email was not sent: ${reason} Please try again.`, true);
        button.disabled = false;
        button.textContent = 'Retry welcome email →';
        return;
      }

      status('Your profile is ready and your welcome email has been sent. Opening your dashboard…');
      location.replace('dashboard.html?onboarding=complete');
    } catch (error) {
      console.error('TechNova onboarding failed:', error);
      status(error.message || 'We could not complete setup. Please try again.', true);
      button.disabled = false;
    }
  });

  initialise();
})();
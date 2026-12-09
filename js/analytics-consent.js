/* TechNova analytics consent manager.
 * Google Tag Manager is not requested until analytics consent is explicitly granted.
 */
(() => {
  'use strict';

  const GTM_CONTAINER_ID = 'GTM-W9P9BZNJ';
  const STORAGE_KEY = 'technova.analyticsConsent.v1';
  const assetBase = document.currentScript?.src || location.href;
  let googleTagManagerLoaded = false;
  const SAVED_BANNER_DISMISS_MS = 10000;
  let savedBannerTimer = null;

  const readChoice = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      return saved && ['granted', 'denied'].includes(saved.analytics) ? saved.analytics : null;
    } catch { return null; }
  };

  const ensureConsentDefaults = () => {
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function(){ window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      functionality_storage: 'granted',
      security_storage: 'granted'
    });
  };

  const loadGoogleTagManager = () => {
    if (googleTagManagerLoaded || document.querySelector('script[data-technova-gtm]')) return;
    googleTagManagerLoaded = true;
    window.gtag('consent', 'update', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });

    // Queue the standard GTM bootstrap event after consent defaults/updates.
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    const script = document.createElement('script');
    script.async = true;
    script.dataset.technovaGtm = 'true';
    script.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(GTM_CONTAINER_ID);
    document.head.appendChild(script);
  };

  const expireAnalyticsCookies = () => {
    document.cookie.split(';').map(part => part.trim().split('=')[0])
      .filter(name => name === '_ga' || name.startsWith('_ga_') || name === '_gid' || name === '_gat')
      .forEach(name => {
        document.cookie = name + '=; Max-Age=0; path=/; SameSite=Lax';
        document.cookie = name + '=; Max-Age=0; path=/; domain=' + location.hostname + '; SameSite=Lax';
      });
  };

  const persistChoice = choice => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ analytics: choice, updatedAt: new Date().toISOString() }));
    } catch {}
  };

  const applyChoice = choice => {
    persistChoice(choice);
    if (choice === 'granted') {
      loadGoogleTagManager();
    } else {
      if (window.gtag) window.gtag('consent', 'update', {
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied'
      });
      expireAnalyticsCookies();
    }
    window.dispatchEvent(new CustomEvent('technova:consent-changed', { detail: { analytics: choice } }));
    render();
  };

  const addStyles = () => {
    if (document.querySelector('link[data-technova-consent-style]')) return;
    const currentScript = document.currentScript;
    const style = document.createElement('link');
    style.rel = 'stylesheet';
    style.dataset.technovaConsentStyle = 'true';
    style.href = new URL('../css/analytics-consent.css', assetBase).href;
    document.head.appendChild(style);
  };

  const render = () => {
    if (savedBannerTimer) {
      clearTimeout(savedBannerTimer);
      savedBannerTimer = null;
    }
    if (!document.body) return;
    const existing = document.getElementById('technova-cookie-consent');
    if (existing) existing.remove();

    const choice = readChoice();
    const banner = document.createElement('section');
    banner.id = 'technova-cookie-consent';
    banner.className = 'tn-consent-banner' + (choice ? ' tn-consent-saved' : '');
    banner.setAttribute('aria-label', 'Cookie preferences');

    if (!choice) {
      banner.innerHTML = `
        <div class="tn-consent-copy">
          <p class="tn-consent-eyebrow">YOUR PRIVACY</p>
          <h2>Choose your cookie preferences</h2>
          <p>Essential storage keeps TechNova working. With your permission, Google Analytics helps us understand how the website is used. Analytics is off until you allow it.</p>
          <a class="tn-consent-link" href="${new URL('../pages/privacy.html', assetBase).href}">Read our privacy information</a>
        </div>
        <div class="tn-consent-actions">
          <button type="button" class="tn-consent-button tn-consent-accept" data-action="accept">Allow analytics</button>
          <button type="button" class="tn-consent-button tn-consent-reject" data-action="reject">Reject optional cookies</button>
          <button type="button" class="tn-consent-manage" data-action="manage">Manage preferences</button>
        </div>
        <div class="tn-consent-manage-panel" hidden>
          <label><input type="checkbox" checked disabled> Essential storage (always on)</label>
          <label><input type="checkbox" data-analytics-toggle> Analytics cookies (Google Analytics)</label>
          <div class="tn-consent-actions">
            <button type="button" class="tn-consent-button tn-consent-accept" data-action="save">Save preferences</button>
            <button type="button" class="tn-consent-button tn-consent-reject" data-action="reject">Reject optional cookies</button>
          </div>
        </div>`;
    } else {
      banner.innerHTML = `
        <div class="tn-consent-saved-copy"><strong>Cookie preferences saved</strong><span>Analytics cookies are ${choice === 'granted' ? 'allowed' : 'disabled'}.</span></div>
        <button type="button" class="tn-consent-manage" data-action="manage">Change preferences</button>
        <div class="tn-consent-manage-panel" hidden>
          <label><input type="checkbox" checked disabled> Essential storage (always on)</label>
          <label><input type="checkbox" data-analytics-toggle ${choice === 'granted' ? 'checked' : ''}> Analytics cookies (Google Analytics)</label>
          <div class="tn-consent-actions">
            <button type="button" class="tn-consent-button tn-consent-accept" data-action="save">Save preferences</button>
            <button type="button" class="tn-consent-button tn-consent-reject" data-action="reject">Reject optional cookies</button>
          </div>
        </div>`;
    }

    banner.addEventListener('click', event => {
      const action = event.target.closest('[data-action]')?.dataset.action;
      if (action === 'accept') applyChoice('granted');
      if (action === 'reject') applyChoice('denied');
      if (action === 'manage') {
        const panel = banner.querySelector('.tn-consent-manage-panel');
        panel.hidden = !panel.hidden;
        if (!panel.hidden && savedBannerTimer) {
          clearTimeout(savedBannerTimer);
          savedBannerTimer = null;
        } else if (panel.hidden && banner.classList.contains('tn-consent-saved')) {
          savedBannerTimer = window.setTimeout(() => {
            const currentBanner = document.getElementById('technova-cookie-consent');
            const currentPanel = currentBanner?.querySelector('.tn-consent-manage-panel');
            if (currentBanner?.classList.contains('tn-consent-saved') && currentPanel?.hidden !== false) {
              currentBanner.remove();
            }
            savedBannerTimer = null;
          }, SAVED_BANNER_DISMISS_MS);
        }
      }
      if (action === 'save') applyChoice(banner.querySelector('[data-analytics-toggle]').checked ? 'granted' : 'denied');
    });
    document.body.appendChild(banner);

    if (choice) {
      savedBannerTimer = window.setTimeout(() => {
        const currentBanner = document.getElementById('technova-cookie-consent');
        const managePanel = currentBanner?.querySelector('.tn-consent-manage-panel');
        if (currentBanner?.classList.contains('tn-consent-saved') && managePanel?.hidden !== false) {
          currentBanner.remove();
        }
        savedBannerTimer = null;
      }, SAVED_BANNER_DISMISS_MS);
    }
  };

  ensureConsentDefaults();
  addStyles();
  if (readChoice() === 'granted') loadGoogleTagManager();

  document.addEventListener('click', event => {
    if (event.target.closest('[data-open-cookie-preferences]')) {
      event.preventDefault();
      const panel = document.querySelector('#technova-cookie-consent .tn-consent-manage-panel');
      if (panel) panel.hidden = false;
    }
  });

  document.addEventListener('DOMContentLoaded', render, { once: true });
  if (document.readyState !== 'loading') render();

  window.TechNovaCookieConsent = {
    get: readChoice,
    set: applyChoice,
    open: () => {
      const panel = document.querySelector('#technova-cookie-consent .tn-consent-manage-panel');
      if (panel) panel.hidden = false;
    }
  };
})();
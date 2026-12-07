/* TechNova analytics consent manager
 * Basic consent mode: Google Tag Manager is not requested until analytics consent is granted.
 * The consent preference itself is stored locally so the visitor's choice persists.
 */
(() => {
  'use strict';

  const GTM_ID = 'GTM-WZ32P4F6';
  const GA4_MEASUREMENT_ID = 'G-3F6QMBCG68';
  const STORAGE_KEY = 'technova.analyticsConsent.v1';
  const CONSENT_EVENT = 'technova_analytics_consent_changed';
  let loaded = false;

  const readChoice = () => {
    try {
      const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      return value && ['granted', 'denied'].includes(value.analytics) ? value.analytics : null;
    } catch {
      return null;
    }
  };

  const saveChoice = choice => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        analytics: choice,
        updatedAt: new Date().toISOString()
      }));
    } catch {}
  };

  const ensureDataLayer = () => {
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function(){ window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'denied',
      functionality_storage: 'granted',
      security_storage: 'granted'
    });
  };

  const expireAnalyticsCookies = () => {
    const names = document.cookie.split(';').map(part => part.trim().split('=')[0]);
    names.filter(name => name === '_ga' || name.startsWith('_ga_') || name === '_gid' || name === '_gat')
      .forEach(name => {
        document.cookie = name + '=; Max-Age=0; path=/; SameSite=Lax';
        document.cookie = name + '=; Max-Age=0; path=/; domain=' + location.hostname + '; SameSite=Lax';
      });
  };

  const loadTagManager = () => {
    if (loaded || document.querySelector('script[data-technova-gtm]')) return;
    loaded = true;
    window.gtag('consent', 'update', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    window.dataLayer.push({
      event: 'technova_analytics_consent_granted',
      technova_ga4_measurement_id: GA4_MEASUREMENT_ID
    });
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const script = document.createElement('script');
    script.async = true;
    script.dataset.technovaGtm = 'true';
    script.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(GTM_ID);
    document.head.appendChild(script);
  };

  const applyChoice = choice => {
    saveChoice(choice);
    window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: { analytics: choice } }));
    if (choice === 'granted') {
      if (!window.dataLayer) ensureDataLayer();
      loadTagManager();
    } else {
      if (window.gtag) window.gtag('consent', 'update', {
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied'
      });
      expireAnalyticsCookies();
    }
    render();
  };

  const style = document.createElement('link');
  style.rel = 'stylesheet';
  style.href = new URL('../css/analytics-consent.css', document.currentScript?.src || location.href).href;
  document.head.appendChild(style);

  const render = () => {
    if (!document.body || document.getElementById('technova-cookie-consent')) return;
    const choice = readChoice();
    const banner = document.createElement('section');
    banner.id = 'technova-cookie-consent';
    banner.className = 'tn-consent-banner';
    banner.setAttribute('aria-label', 'Cookie preferences');
    banner.innerHTML = `
      <div class="tn-consent-copy">
        <p class="tn-consent-eyebrow">YOUR PRIVACY</p>
        <h2>Choose your cookie preferences</h2>
        <p>TechNova uses essential storage to run the website. With your permission, Google Analytics helps us understand how the site is used. Analytics is off until you allow it.</p>
        <button type="button" class="tn-consent-link" data-action="privacy">Read our privacy information</button>
      </div>
      <div class="tn-consent-actions">
        <button type="button" class="tn-consent-button tn-consent-accept" data-action="accept">Allow analytics</button>
        <button type="button" class="tn-consent-button tn-consent-reject" data-action="reject">Reject optional cookies</button>
        <button type="button" class="tn-consent-manage" data-action="manage">Manage preferences</button>
      </div>
      <div class="tn-consent-manage-panel" hidden>
        <label><input type="checkbox" checked disabled> Essential storage (always on)</label>
        <label><input type="checkbox" data-analytics-toggle ${choice === 'granted' ? 'checked' : ''}> Analytics cookies (Google Analytics)</label>
        <div class="tn-consent-actions">
          <button type="button" class="tn-consent-button tn-consent-accept" data-action="save">Save preferences</button>
          <button type="button" class="tn-consent-button tn-consent-reject" data-action="reject">Reject optional cookies</button>
        </div>
      </div>`;
    document.body.appendChild(banner);

    banner.addEventListener('click', event => {
      const action = event.target.closest('[data-action]')?.dataset.action;
      if (!action) return;
      if (action === 'accept') applyChoice('granted');
      if (action === 'reject') applyChoice('denied');
      if (action === 'manage') {
        const panel = banner.querySelector('.tn-consent-manage-panel');
        panel.hidden = !panel.hidden;
      }
      if (action === 'save') applyChoice(banner.querySelector('[data-analytics-toggle]').checked ? 'granted' : 'denied');
      if (action === 'privacy') location.href = new URL('pages/privacy.html', document.baseURI).href;
    });

    if (choice) {
      banner.classList.add('tn-consent-saved');
      banner.innerHTML = `
        <div class="tn-consent-saved-copy"><strong>Cookie preferences saved</strong><span>Analytics cookies are ${choice === 'granted' ? 'allowed' : 'disabled'}.</span></div>
        <button type="button" class="tn-consent-manage" data-action="manage-saved">Change preferences</button>
        <div class="tn-consent-manage-panel" hidden>
          <label><input type="checkbox" checked disabled> Essential storage (always on)</label>
          <label><input type="checkbox" data-analytics-toggle ${choice === 'granted' ? 'checked' : ''}> Analytics cookies (Google Analytics)</label>
          <div class="tn-consent-actions">
            <button type="button" class="tn-consent-button tn-consent-accept" data-action="save">Save preferences</button>
            <button type="button" class="tn-consent-button tn-consent-reject" data-action="reject">Reject optional cookies</button>
          </div>
        </div>`;
      banner.addEventListener('click', event => {
        if (event.target.closest('[data-action="manage-saved"]')) {
          banner.querySelector('.tn-consent-manage-panel').hidden = !banner.querySelector('.tn-consent-manage-panel').hidden;
        }
        const action = event.target.closest('[data-action]')?.dataset.action;
        if (action === 'save') applyChoice(banner.querySelector('[data-analytics-toggle]').checked ? 'granted' : 'denied');
        if (action === 'reject') applyChoice('denied');
      });
    }
  };

  ensureDataLayer();
  const existing = readChoice();
  if (existing === 'granted') loadTagManager();
  document.addEventListener('DOMContentLoaded', render, { once: true });
  if (document.readyState !== 'loading') render();

  window.TechNovaCookieConsent = {
    get: () => readChoice(),
    set: applyChoice,
    open: () => {
      const panel = document.querySelector('#technova-cookie-consent .tn-consent-manage-panel');
      if (panel) panel.hidden = false;
    }
  };
})();
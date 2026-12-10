// Keep the Brevo chat launcher clear of the TechNova AI button on mobile.
window.BrevoConversationsSetup = Object.assign({}, window.BrevoConversationsSetup || {}, {
  buttonPosition: window.matchMedia('(max-width: 767px)').matches ? 'rt' : 'br'
});

// Load the Brevo Conversations widget once on pages using the shared site script.
(function(d, w, c) {
  if (w.BrevoConversationsID) return;
  w.BrevoConversationsID = '6b1158a6a927cc78a70c17fa';
  w[c] = w[c] || function() {
    (w[c].q = w[c].q || []).push(arguments);
  };
  var s = d.createElement('script');
  s.async = true;
  s.src = 'https://widget.brevo-conversations.com/brevo-conversations.js';
  if (d.head) d.head.appendChild(s);
})(document, window, 'BrevoConversations');

// Load the consent manager on every page that uses the shared site script.
(() => {
  const sharedScript = document.currentScript;
  if (!sharedScript?.src || document.querySelector('script[data-technova-consent-manager]')) return;
  const consentScript = document.createElement('script');
  consentScript.async = true;
  consentScript.dataset.technovaConsentManager = 'true';
  consentScript.src = new URL('analytics-consent.js', sharedScript.src).href;
  document.head.appendChild(consentScript);
})();

document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('header');
  const menuButton = document.querySelector('#menu');
  const primaryNav = header?.querySelector('nav');
  if (menuButton && primaryNav) {
    primaryNav.id = primaryNav.id || 'primary-navigation';
    menuButton.setAttribute('aria-controls', primaryNav.id);
    menuButton.setAttribute('aria-label', 'Toggle main navigation');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.addEventListener('click', () => {
      const open = header.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(open));
    });
  }

  // Give controls a useful accessible name when the page omitted a label.
  const labelUnlabelledControls = root => {
    root.querySelectorAll?.('input:not([type="hidden"]), textarea, select').forEach(control => {
      const hasLabel = control.labels?.length || control.getAttribute('aria-label') || control.getAttribute('aria-labelledby');
      if (hasLabel) return;
      const hint = control.getAttribute('placeholder') || control.getAttribute('name') || control.id;
      if (hint) {
        const readableName = hint.replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim();
        control.setAttribute('aria-label', readableName);
      }
    });
  };
  labelUnlabelledControls(document);
  // Also cover controls inserted later by CMS, search and dashboard scripts.
  const controlObserver = new MutationObserver(records => {
    records.forEach(record => record.addedNodes.forEach(node => {
      if (node.nodeType === Node.ELEMENT_NODE) {
        if (node.matches?.('input:not([type="hidden"]), textarea, select')) {
          labelUnlabelledControls({querySelectorAll: () => [node]});
        }
        labelUnlabelledControls(node);
      }
    }));
  });
  controlObserver.observe(document.body, {childList: true, subtree: true});
  document.querySelectorAll('#eventsGrid,[data-cms-items],.topic-comments,.news-comments').forEach(region => {
    if (!region.hasAttribute('aria-live')) region.setAttribute('aria-live', 'polite');
    if (!region.hasAttribute('aria-atomic')) region.setAttribute('aria-atomic', 'false');
  });

  // Keep keyboard focus inside the active modal/drawer while it is open.
  document.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    const drawer = document.querySelector('.site-drawer.open');
    const palette = document.querySelector('.command-palette.open');
    const modal = [...document.querySelectorAll('[role="dialog"][aria-modal="true"]')]
      .find(dialog => dialog.getClientRects().length);
    const scope = drawer || palette?.querySelector('.command-box') || modal;
    if (!scope) return;
    const items = [...scope.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')]
      .filter(item => item.getClientRects().length);
    if (!items.length) { event.preventDefault(); scope.focus?.(); return; }
    const first = items[0], last = items[items.length - 1];
    if (event.shiftKey && (document.activeElement === first || !scope.contains(document.activeElement))) {
      event.preventDefault(); last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !scope.contains(document.activeElement))) {
      event.preventDefault(); first.focus();
    }
  });

  // Add useful browser-level polish on every page.
  const isPagesPath = location.pathname.includes('/pages/');
  const rootPrefix = isPagesPath ? '../' : '';
  const currentPage = location.pathname.split('/').pop() || 'index.html';

  // Manifest + favicon are injected once so every page behaves like one cohesive site.
  if (!document.querySelector('link[rel="manifest"]')) {
    const manifest = document.createElement('link');
    manifest.rel = 'manifest';
    manifest.href = rootPrefix + 'manifest.webmanifest';
    document.head.appendChild(manifest);
  }
  if (!document.querySelector('link[rel="icon"]')) {
    const icon = document.createElement('link');
    icon.rel = 'icon';
    icon.type = 'image/svg+xml';
    icon.href = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 64 64%22%3E%3Crect width=%2264%22 height=%2264%22 rx=%2216%22 fill=%22%230b1424%22/%3E%3Cpath d=%22M32 10l5.4 16.6H55L41 36.2 46.4 53 32 42.7 17.6 53 23 36.2 9 26.6h17.6z%22 fill=%22%2332d6ff%22/%3E%3C/svg%3E';
    document.head.appendChild(icon);
  }

  // Accessibility: provide a keyboard skip link even on older pages that were created without one.
  const main = document.querySelector('main');
  if (main) {
    main.id = main.id || 'main-content';
    if (!main.hasAttribute('tabindex')) main.setAttribute('tabindex', '-1');
    if (!document.querySelector('.skip-link')) {
      const skip = document.createElement('a');
      skip.className = 'skip-link';
      skip.href = '#main-content';
      skip.textContent = 'Skip to main content';
      document.body.prepend(skip);
    }
  }

  // Give every page the same polished footer without requiring duplicate markup in every file.
  const footer = document.querySelector('footer');
  if (footer && !footer.dataset.enhanced) {
    footer.dataset.enhanced = 'true';
    footer.innerHTML = `
      <div class="site-footer-inner">
        <div class="footer-brand">
          <a class="brand" href="${rootPrefix}index.html">✦ TECHNOVA</a>
          <p>Technology, events, ideas and resources for what's next.</p><span>Built as a connected technology hub.</span>
          <p class="footer-newsletter-link"><a href="${rootPrefix}pages/newsletter.html">Explore the TechNova newsletter →</a></p>
          <p class="footer-newsletter-link"><a href="${rootPrefix}pages/loyalty.html">Join TechNova Loyalty →</a></p>
        </div>
        <div class="footer-links">
          <div><strong>Explore</strong><a href="${rootPrefix}pages/tools.html">Tools</a><a href="${rootPrefix}pages/events.html">Events</a><a href="${rootPrefix}pages/technology.html">Technology</a><a href="${rootPrefix}pages/search.html">Search</a><a href="${rootPrefix}pages/radar.html">Tech Radar</a><a href="${rootPrefix}pages/labs.html">Labs</a><a href="${rootPrefix}pages/learning.html">Learning</a><a href="${rootPrefix}pages/showcase.html">Showcase</a><a href="${rootPrefix}pages/newsletter.html">Newsletter</a></div>
          <div><strong>Discover</strong><a href="${rootPrefix}pages/community.html">Community</a><a href="${rootPrefix}pages/resources.html">Resources</a><a href="${rootPrefix}pages/compare.html">Compare</a><a href="${rootPrefix}pages/glossary.html">Glossary</a></div>
          <div><strong>Company</strong><a href="${rootPrefix}pages/about.html">About</a><a href="${rootPrefix}pages/careers.html">Careers</a><a href="${rootPrefix}pages/partners.html">Partners</a><a href="${rootPrefix}pages/contact.html">Contact</a></div>
          <div><strong>Help</strong><a href="${rootPrefix}pages/support.html">Support</a><a href="${rootPrefix}pages/faq.html">FAQ</a><a href="${rootPrefix}pages/accessibility.html">Accessibility</a><a href="${rootPrefix}pages/privacy.html">Privacy</a><a href="#" data-open-cookie-preferences>Cookie preferences</a></div>
        </div>
        <section class="footer-newsletter" aria-labelledby="footer-newsletter-title">
          <div><p class="eyebrow">STAY IN THE LOOP</p><h2 id="footer-newsletter-title">Get the TechNova newsletter</h2><p>Technology updates, ideas and announcements, delivered to your inbox.</p><a href="${rootPrefix}pages/newsletter.html">More about the newsletter →</a></div>
          <iframe title="TechNova newsletter sign-up" src="https://3b4e5d12.sibforms.com/v2/serve/MUIFAG_-Akq1RyukNT0cWOZH0PiFj8bLOiItcmidEUSvLQ0rMufkd8UOuGfefiH1QIAHW57gI6owXM7IjtSizirMa1XOCkgTarM53rgGdHlQ9FhrFzQ5KU_GY0NErRDbUDCgIvC4UtOcONUGdtDcfpaOCvHzeFBrZ9aDqS2L3QZ8elmwjy_r1RwMAwfljGs3tsS-PJTaNPleaVrkYA==" loading="lazy" scrolling="auto" allowfullscreen></iframe>
        </section>
      </div>
      <div class="site-footer-bottom"><span>© ${new Date().getFullYear()} TechNova</span><span class="footer-key">Press <kbd>Ctrl</kbd> + <kbd>K</kbd> to search anywhere</span></div>`;
  }

  // Primary navigation: highlight the current route without requiring manual markup.
  const primaryLinks = document.querySelectorAll('header nav > a');
  primaryLinks.forEach(link => {
    try {
      const target = new URL(link.href, location.href);
      const isCurrent = target.pathname === location.pathname;
      if (isCurrent) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    } catch {}
  });

  // Keep the public Tools catalogue available in the primary navigation site-wide.
  const nav = document.querySelector('header nav');
  if (nav) {
    const toolsHref = rootPrefix + 'pages/tools.html';
    const toolsPath = new URL(toolsHref, location.href).pathname;
    let toolsLink = [...nav.querySelectorAll('a[href]')].find(link => {
      try { return new URL(link.href, location.href).pathname === toolsPath; }
      catch { return false; }
    });
    if (!toolsLink) {
      toolsLink = document.createElement('a');
      toolsLink.href = toolsHref;
      toolsLink.textContent = 'Tools';
      const homePath = new URL(rootPrefix + 'index.html', location.href).pathname;
      const homeLink = [...nav.querySelectorAll('a[href]')].find(link => {
        try { return new URL(link.href, location.href).pathname === homePath; }
        catch { return false; }
      });
      if (homeLink) homeLink.after(toolsLink);
      else nav.prepend(toolsLink);
    }
    if (toolsPath === location.pathname) {
      toolsLink.classList.add('active');
      toolsLink.setAttribute('aria-current', 'page');
    }
  }

  // Secondary pages live in a polished slide-out drawer instead of crowding the header.
  if (nav && !document.querySelector('.site-drawer')) {
    const groups = [
      { title: 'Explore', items: [
        ['🔎','Search','search.html'],['✦','Discover','discover.html'],['🌐','Community','community.html'],
        ['📚','Resources','resources.html'],['💾','Saved','saved.html'],['🏆','Loyalty','loyalty.html'],['📡','Tech Radar','radar.html'],['⚖️','Compare','compare.html'],['🧪','Labs','labs.html'],['📖','Glossary','glossary.html'],['🎓','Learning','learning.html'],['🚀','Showcase','showcase.html']
      ]},
      { title: 'Help & information', items: [
        ['❓','FAQ','faq.html'],['💬','Support','support.html'],['🧭','Sitemap','sitemap.html'],['♿','Accessibility','accessibility.html']
      ]},
      { title: 'TechNova', items: [
        ['💼','Careers','careers.html'],['🤝','Partners','partners.html'],['🗺️','Roadmap','roadmap.html'],['📝','Changelog','changelog.html']
      ]},
      { title: 'Account & legal', items: [
        ['⚙️','Settings','settings.html'],['🔒','Privacy','privacy.html'],['📄','Terms','terms.html']
      ]}
    ];

    const overlay = document.createElement('div');
    overlay.className = 'site-drawer-overlay';

    const drawer = document.createElement('aside');
    drawer.className = 'site-drawer';
    drawer.id = 'technova-more-drawer';
    drawer.setAttribute('aria-hidden', 'true');
    drawer.inert = true;

    const head = document.createElement('div');
    head.className = 'site-drawer-head';
    head.innerHTML = '<div><p class="eyebrow" style="margin:0 0 3px">MORE TECHNOVA</p><h2>Explore the site</h2></div><button class="site-drawer-close" type="button" aria-label="Close menu">×</button>';

    const content = document.createElement('div');
    content.className = 'site-drawer-content';

    groups.forEach(group => {
      const section = document.createElement('section');
      section.className = 'drawer-section';
      section.innerHTML = '<h3 class="drawer-section-title"></h3><div class="drawer-links"></div>';
      section.querySelector('h3').textContent = group.title;
      const links = section.querySelector('.drawer-links');
      group.items.forEach(([icon,label,file]) => {
        const a = document.createElement('a');
        a.href = rootPrefix + 'pages/' + file;
        if (file === currentPage) a.classList.add('active');
        a.innerHTML = '<span class="drawer-icon" aria-hidden="true"></span><span></span>';
        a.querySelector('.drawer-icon').textContent = icon;
        a.querySelector('span:last-child').textContent = label;
        links.appendChild(a);
      });
      content.appendChild(section);
    });

    const utility = document.createElement('section');
    utility.className = 'drawer-section drawer-utility';
    utility.innerHTML = '<h3 class="drawer-section-title">Quick actions</h3><div class="drawer-utility-grid"></div>';
    const utilityGrid = utility.querySelector('.drawer-utility-grid');
    [
      ['⌘K','Search the site','command-palette'],
      ['↑','Back to top','back-top']
    ].forEach(([icon,label,type]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'drawer-utility-btn';
      button.dataset.action = type;
      button.innerHTML = '<strong></strong><span></span>';
      button.querySelector('strong').textContent = icon;
      button.querySelector('span').textContent = label;
      utilityGrid.appendChild(button);
    });
    content.appendChild(utility);

    const note = document.createElement('p');
    note.className = 'drawer-note';
    note.textContent = 'Primary navigation stays in the header. Everything else is one click away here.';
    content.appendChild(note);

    drawer.append(head, content);
    document.body.append(overlay, drawer);

    const trigger = document.createElement('button');
    trigger.className = 'site-drawer-trigger';
    trigger.type = 'button';
    trigger.setAttribute('aria-expanded','false');
    trigger.setAttribute('aria-controls','technova-more-drawer');
    trigger.setAttribute('aria-label','Open TechNova explorer');
    trigger.textContent = 'Explore';

    let drawerReturnFocus = null;
    drawer.setAttribute('role', 'dialog');
    drawer.setAttribute('aria-modal', 'true');
    drawer.setAttribute('aria-labelledby', 'technova-drawer-title');
    head.querySelector('h2').id = 'technova-drawer-title';
    const closeDrawer = () => {
      drawer.classList.remove('open');
      overlay.classList.remove('open');
      drawer.setAttribute('aria-hidden','true');
      drawer.inert = true;
      trigger.setAttribute('aria-expanded','false');
      document.body.classList.remove('drawer-open');
      drawerReturnFocus?.focus();
    };
    const openDrawer = () => {
      drawerReturnFocus = document.activeElement;
      drawer.classList.add('open');
      overlay.classList.add('open');
      drawer.setAttribute('aria-hidden','false');
      drawer.inert = false;
      trigger.setAttribute('aria-expanded','true');
      document.body.classList.add('drawer-open');
      head.querySelector('.site-drawer-close')?.focus();
    };

    trigger.addEventListener('click', () => drawer.classList.contains('open') ? closeDrawer() : openDrawer());
    head.querySelector('.site-drawer-close').addEventListener('click', closeDrawer);
    overlay.addEventListener('click', closeDrawer);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });

    drawer.querySelector('[data-action="command-palette"]').addEventListener('click', () => {
      closeDrawer();
      openCommandPalette();
    });
    drawer.querySelector('[data-action="back-top"]').addEventListener('click', () => {
      closeDrawer();
      window.scrollTo({top:0, behavior:'smooth'});
    });

    document.body.appendChild(trigger);
  }

  // Reading polish: top progress bar + back-to-top control.
  const progress = document.createElement('div');
  progress.className = 'scroll-progress';
  progress.setAttribute('aria-hidden', 'true');
  document.body.appendChild(progress);

  const backTop = document.createElement('button');
  backTop.type = 'button';
  backTop.className = 'back-top';
  backTop.textContent = '↑';
  backTop.setAttribute('aria-label','Back to top');
  document.body.appendChild(backTop);

  const updateScrollUI = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = max > 0 ? (window.scrollY / max * 100) + '%' : '0%';
    backTop.classList.toggle('show', window.scrollY > 500);
  };
  window.addEventListener('scroll', updateScrollUI, {passive:true});
  updateScrollUI();
  backTop.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));

  // Site-wide command palette: Ctrl/Cmd+K, or / when not typing.
  let palette = null;
  let paletteReturnFocus = null;
  function openCommandPalette() {
    paletteReturnFocus = document.activeElement;
    if (palette) {
      palette.classList.add('open');
      palette.querySelector('input')?.focus();
      return;
    }
    palette = document.createElement('div');
    palette.className = 'command-palette';
    palette.innerHTML = '<div class="command-box" role="dialog" aria-modal="true" aria-label="Search TechNova"><div class="command-head"><div><span class="eyebrow">TECHNOVA SEARCH</span><h2>Where do you want to go?</h2></div><button type="button" class="command-close" aria-label="Close search">×</button></div><input class="command-input" autocomplete="off" placeholder="Search pages and technology topics…"><div class="command-results"></div><p class="command-hint">Press Esc to close · Ctrl/Cmd+K to reopen</p></div>';
    document.body.appendChild(palette);
    const input = palette.querySelector('.command-input');
    const results = palette.querySelector('.command-results');
    results.setAttribute('role', 'region');
    results.setAttribute('aria-label', 'Search results');
    results.setAttribute('aria-live', 'polite');
    results.setAttribute('aria-atomic', 'false');
    const entries = [
      ['Search','Search events, topics and site content','search.html','🔎'],
      ['Discover','Open the TechNova hub','discover.html','✦'],
      ['Events','Browse upcoming TechNova events','events.html','🎟️'],
      ['Technology','Explore AI, cloud, security and more','technology.html','⚙️'],
      ['Innovation','Explore innovation themes and ideas','innovation.html','💡'],
      ['News','Read TechNova news and updates','news.html','📰'],
      ['Community','Explore community topics','community.html','🌐'],
      ['Resources','Open guides and checklists','resources.html','📚'],
      ['Tech Radar','Explore technology patterns by maturity','radar.html','📡'],
      ['Compare','Put technology areas side by side','compare.html','⚖️'],
      ['Labs','Build a starting technology stack','labs.html','🧪'],
      ['Glossary','Look up common technology terms','glossary.html','📖'],
      ['Learning','Follow practical technology paths','learning.html','🎓'],
      ['Showcase','Explore concept projects','showcase.html','🚀'],
      ['FAQ','Get quick answers','faq.html','❓'],
      ['Support','Get help with TechNova','support.html','💬'],
      ['My account','View your account dashboard','account.html','👤'],
      ['Settings','Update profile and preferences','settings.html','⚙️']
    ];
    const renderResults = query => {
      const q = query.trim().toLowerCase();
      const filtered = entries.filter(([title,desc]) => !q || (title+' '+desc).toLowerCase().includes(q)).slice(0,8);
      results.innerHTML = filtered.length ? filtered.map(([title,desc,file,icon]) => `<a class="command-result" href="${rootPrefix}pages/${file}"><span class="command-result-icon">${icon}</span><span><strong>${title}</strong><small>${desc}</small></span><span class="command-arrow">→</span></a>`).join('') : '<div class="command-empty">No TechNova pages matched that search.</div>';
    };
    input.addEventListener('input', () => renderResults(input.value));
    palette.querySelector('.command-close').addEventListener('click', closeCommandPalette);
    palette.addEventListener('click', e => { if (e.target === palette) closeCommandPalette(); });
    renderResults('');
    input.focus();
  }
  function closeCommandPalette() {
    palette?.classList.remove('open');
    paletteReturnFocus?.focus();
  }
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openCommandPalette();
    }
    if (e.key === '/' && !['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName)) {
      e.preventDefault();
      openCommandPalette();
    }
  });

  // Small global status/toast system used by site interactions.
  let toastTimer;
  const toast = message => {
    let el = document.querySelector('.site-toast');
    if (!el) {
      el = document.createElement('div');
      el.className = 'site-toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      el.setAttribute('aria-atomic', 'true');
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
  };
  window.TechNovaToast = toast;

  window.addEventListener('offline', () => toast('You are offline. Cached site content may still be available.'));
  window.addEventListener('online', () => toast('Connection restored.'));

  // Register the lightweight offline fallback where the site is served over HTTPS.
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    const swPath = rootPrefix + 'service-worker.js';
    navigator.serviceWorker.register(swPath).catch(() => {});
  }

  // Optional site-wide accessibility panel. All adjustments are local, reversible, and opt-in.
  (() => {
    if (document.querySelector('.a11y-launcher')) return;
    const settings = {text:'normal',spacing:'normal',font:'normal',contrast:'normal',links:'normal',motion:'normal',align:'normal',zoom:100};
    const allowed = {text:['smallest','smaller','normal','large','larger'],spacing:['normal','wide','wider'],font:['normal','readable'],contrast:['normal','high','soft'],links:['normal','underlined'],motion:['normal','reduced'],align:['normal','left'],zoom:[70,80,90,100,110,120,130,140,150]};
    try { const saved = JSON.parse(localStorage.getItem('technova-a11y-settings') || '{}'); Object.keys(settings).forEach(k => { if (allowed[k].includes(saved[k])) settings[k]=saved[k]; }); } catch {}
    const apply = () => {
      const root=document.documentElement;
      root.dataset.a11yText=settings.text;
      root.dataset.a11ySpacing=settings.spacing;
      root.dataset.a11yFont=settings.font;
      root.dataset.a11yContrast=settings.contrast;
      root.dataset.a11yLinks=settings.links;
      root.dataset.a11yMotion=settings.motion;
      root.dataset.a11yAlign=settings.align;
      root.style.zoom=settings.zoom+'%';
      const zoomValue=panel.querySelector('#a11y-zoom-value');
      if(zoomValue) zoomValue.textContent=settings.zoom+'%';
      const zoomOut=panel.querySelector('#a11y-zoom-out');
      const zoomIn=panel.querySelector('#a11y-zoom-in');
      if(zoomOut) zoomOut.disabled=settings.zoom<=70;
      if(zoomIn) zoomIn.disabled=settings.zoom>=150;
      try { localStorage.setItem('technova-a11y-settings',JSON.stringify(settings)); } catch {}
      panel.querySelectorAll('[data-setting]').forEach(button => button.setAttribute('aria-pressed',String(settings[button.dataset.setting]===button.dataset.value)));
    };
    const launcher=document.createElement('button');
    launcher.type='button'; launcher.className='a11y-launcher'; launcher.textContent='Accessibility';
    launcher.setAttribute('aria-expanded','false'); launcher.setAttribute('aria-controls','technova-accessibility-panel');
    const panel=document.createElement('section');
    panel.className='a11y-panel'; panel.id='technova-accessibility-panel'; panel.setAttribute('aria-labelledby','a11y-panel-title'); panel.setAttribute('aria-hidden','true'); panel.inert=true;
    panel.innerHTML=`
      <button type="button" class="a11y-action a11y-close" aria-label="Close accessibility settings">Close ×</button>
      <h2 id="a11y-panel-title">Accessibility settings</h2>
      <p>Choose the display and reading options that work best for you. Changes apply on this device and can be reset at any time.</p>
      <fieldset><legend>Text size</legend><div class="a11y-row"><span>Smallest text</span><button class="a11y-action" data-setting="text" data-value="smallest" aria-pressed="false">Smallest</button></div><div class="a11y-row"><span>Smaller text</span><button class="a11y-action" data-setting="text" data-value="smaller" aria-pressed="false">Smaller</button></div><div class="a11y-row"><span>Standard</span><button class="a11y-action" data-setting="text" data-value="normal" aria-pressed="false">Default</button></div><div class="a11y-row"><span>Large text</span><button class="a11y-action" data-setting="text" data-value="large" aria-pressed="false">Large</button></div><div class="a11y-row"><span>Larger text</span><button class="a11y-action" data-setting="text" data-value="larger" aria-pressed="false">Larger</button></div></fieldset>
      <fieldset><legend>Page zoom</legend><div class="a11y-zoom-controls"><button type="button" class="a11y-action" id="a11y-zoom-out" aria-label="Zoom webpage out">−</button><output id="a11y-zoom-value" class="a11y-zoom-value" aria-live="polite">100%</output><button type="button" class="a11y-action" id="a11y-zoom-in" aria-label="Zoom webpage in">+</button></div><p class="a11y-zoom-help">Adjust the size of the whole webpage. Choose between 70% and 150%.</p></fieldset>
      <fieldset><legend>Reading and spacing</legend><div class="a11y-row"><span>Standard spacing</span><button class="a11y-action" data-setting="spacing" data-value="normal" aria-pressed="false">Default</button></div><div class="a11y-row"><span>Wide spacing</span><button class="a11y-action" data-setting="spacing" data-value="wide" aria-pressed="false">Wide</button></div><div class="a11y-row"><span>Extra spacing</span><button class="a11y-action" data-setting="spacing" data-value="wider" aria-pressed="false">Extra</button></div><div class="a11y-row"><span>Readable system font</span><button class="a11y-action" data-setting="font" data-value="readable" aria-pressed="false">Use</button></div><div class="a11y-row"><span>Original font</span><button class="a11y-action" data-setting="font" data-value="normal" aria-pressed="false">Default</button></div></fieldset>
      <fieldset><legend>Contrast and links</legend><div class="a11y-row"><span>Standard colours</span><button class="a11y-action" data-setting="contrast" data-value="normal" aria-pressed="false">Default</button></div><div class="a11y-row"><span>High contrast</span><button class="a11y-action" data-setting="contrast" data-value="high" aria-pressed="false">High</button></div><div class="a11y-row"><span>Soft light theme</span><button class="a11y-action" data-setting="contrast" data-value="soft" aria-pressed="false">Soft</button></div><div class="a11y-row"><span>Underline all links</span><button class="a11y-action" data-setting="links" data-value="underlined" aria-pressed="false">Underline</button></div><div class="a11y-row"><span>Original link style</span><button class="a11y-action" data-setting="links" data-value="normal" aria-pressed="false">Default</button></div></fieldset>
      <fieldset><legend>Movement</legend><div class="a11y-row"><span>Reduce animation and motion</span><button class="a11y-action" data-setting="motion" data-value="reduced" aria-pressed="false">Reduce</button></div><div class="a11y-row"><span>Original motion</span><button class="a11y-action" data-setting="motion" data-value="normal" aria-pressed="false">Default</button></div></fieldset>
      <fieldset><legend>Text alignment</legend><div class="a11y-row"><span>Original alignment</span><button class="a11y-action" data-setting="align" data-value="normal" aria-pressed="false">Default</button></div><div class="a11y-row"><span>Align reading text left</span><button class="a11y-action" data-setting="align" data-value="left" aria-pressed="false">Left align</button></div></fieldset>
      <fieldset><legend>Reading support</legend><div class="a11y-row"><span>Reading line guide</span><button class="a11y-action" id="a11y-guide" aria-pressed="false" aria-keyshortcuts="ArrowUp ArrowDown Home End">Show guide</button></div><div class="a11y-row"><span>Move guide up or down</span><span><button class="a11y-action" id="a11y-guide-up" type="button" aria-label="Move reading guide up">↑</button> <button class="a11y-action" id="a11y-guide-down" type="button" aria-label="Move reading guide down">↓</button></span></div><p>When the guide is on, use the up and down arrow keys to move it. You can also move it with a pointer or touch.</p><div class="a11y-row"><span>Read main content aloud</span><button class="a11y-action" id="a11y-read">Read aloud</button></div><div class="a11y-row"><span>Stop speech</span><button class="a11y-action" id="a11y-stop">Stop</button></div></fieldset>
      <div class="a11y-actions"><button type="button" class="a11y-action" id="a11y-reset">Reset all settings</button></div>
      <p class="a11y-status" id="a11y-status" role="status" aria-live="polite"></p>`;
    const guide=document.createElement('div'); guide.className='a11y-reading-guide'; guide.setAttribute('aria-hidden','true');
    document.body.append(launcher,panel,guide);
    const close=panel.querySelector('.a11y-close');
    const status=panel.querySelector('#a11y-status');
    const closePanel=()=>{panel.classList.remove('open');panel.setAttribute('aria-hidden','true');panel.inert=true;launcher.setAttribute('aria-expanded','false');launcher.focus();};
    const openPanel=()=>{panel.classList.add('open');panel.setAttribute('aria-hidden','false');panel.inert=false;launcher.setAttribute('aria-expanded','true');close.focus();};
    launcher.addEventListener('click',()=>panel.classList.contains('open')?closePanel():openPanel());
    close.addEventListener('click',closePanel);
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&panel.classList.contains('open'))closePanel();});
    panel.addEventListener('click',e=>{
      const b=e.target.closest('[data-setting]'); if(!b)return;
      settings[b.dataset.setting]=b.dataset.value; apply(); status.textContent='Setting updated.';
    });
    panel.querySelector('#a11y-zoom-out').addEventListener('click',()=>{settings.zoom=Math.max(70,settings.zoom-10);apply();status.textContent='Page zoom set to '+settings.zoom+'%.';});
    panel.querySelector('#a11y-zoom-in').addEventListener('click',()=>{settings.zoom=Math.min(150,settings.zoom+10);apply();status.textContent='Page zoom set to '+settings.zoom+'%.';});
    const guideButton=panel.querySelector('#a11y-guide');
    const moveGuide=position=>{guide.style.top=Math.max(0,Math.min(window.innerHeight-3,position))+'px';};
    const guideActive=()=>guide.classList.contains('active');
    guideButton.addEventListener('click',()=>{const active=guide.classList.toggle('active');guideButton.setAttribute('aria-pressed',String(active));guideButton.textContent=active?'Hide guide':'Show guide';if(active)moveGuide(window.innerHeight*.4);status.textContent=active?'Reading guide shown. Use the arrow keys or the guide buttons to move it.':'Reading guide hidden.';});
    panel.querySelector('#a11y-guide-up').addEventListener('click',()=>{moveGuide((parseFloat(guide.style.top)||window.innerHeight*.4)-36);status.textContent='Reading guide moved up.';});
    panel.querySelector('#a11y-guide-down').addEventListener('click',()=>{moveGuide((parseFloat(guide.style.top)||window.innerHeight*.4)+36);status.textContent='Reading guide moved down.';});
    document.addEventListener('pointermove',e=>{if(guideActive())moveGuide(e.clientY);},{passive:true});
    document.addEventListener('touchmove',e=>{if(guideActive()&&e.touches?.[0])moveGuide(e.touches[0].clientY);},{passive:true});
    document.addEventListener('keydown',e=>{if(!guideActive()||e.altKey||e.ctrlKey||e.metaKey||['INPUT','TEXTAREA','SELECT'].includes(e.target?.tagName)||e.target?.isContentEditable)return;const top=parseFloat(guide.style.top)||window.innerHeight*.4;if(e.key==='ArrowUp'){e.preventDefault();moveGuide(top-24);}else if(e.key==='ArrowDown'){e.preventDefault();moveGuide(top+24);}else if(e.key==='Home'){e.preventDefault();moveGuide(0);}else if(e.key==='End'){e.preventDefault();moveGuide(window.innerHeight-3);} });
    window.addEventListener('resize',()=>{if(guideActive())moveGuide(Math.min(parseFloat(guide.style.top)||window.innerHeight*.4,window.innerHeight-3));});
    panel.querySelector('#a11y-read').addEventListener('click',()=>{
      if(!('speechSynthesis' in window)||!window.SpeechSynthesisUtterance){status.textContent='Read aloud is not supported by this browser.';return;}
      const main=document.querySelector('main')||document.querySelector('[role="main"]');
      const text=main?.innerText?.trim();
      if(!text){status.textContent='No main page content was found to read.';return;}
      window.speechSynthesis.cancel();
      const utterance=new SpeechSynthesisUtterance(text.slice(0,12000));
      utterance.onend=()=>{status.textContent='Finished reading.';};
      utterance.onerror=()=>{status.textContent='Speech could not be played.';};
      window.speechSynthesis.speak(utterance);status.textContent='Reading page content aloud.';
    });
    panel.querySelector('#a11y-stop').addEventListener('click',()=>{if('speechSynthesis' in window)window.speechSynthesis.cancel();status.textContent='Speech stopped.';});
    panel.querySelector('#a11y-reset').addEventListener('click',()=>{Object.keys(settings).forEach(k=>settings[k]=({text:'normal',spacing:'normal',font:'normal',contrast:'normal',links:'normal',motion:'normal',align:'normal',zoom:100})[k]);apply();guide.classList.remove('active');guideButton.setAttribute('aria-pressed','false');guideButton.textContent='Show guide';if('speechSynthesis' in window)window.speechSynthesis.cancel();status.textContent='All accessibility settings reset.';});
    apply();
  })();

  const box = document.querySelector('#eventsGrid');
  if (!box) return;

  const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, c => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'
  }[c]));

  const draw = events => {
    const q = (document.querySelector('#eventSearch')?.value || '').toLowerCase();
    const type = document.querySelector('#eventType')?.value || '';

    const filtered = events.filter(e => {
      const text = `${e.title} ${e.location} ${e.event_type} ${e.description || ''}`.toLowerCase();
      return (!q || text.includes(q)) && (!type || e.event_type === type);
    });

    const relativeDate = event => {
      const start = new Date(`${event.event_date}T${event.event_time || '00:00'}`);
      if (Number.isNaN(start.getTime())) return '';
      const diff = start.getTime() - Date.now();
      const days = Math.ceil(Math.abs(diff) / 86400000);
      if (Math.abs(diff) < 86400000) return diff >= 0 ? 'Today' : 'Finished today';
      return diff >= 0 ? `In ${days} day${days === 1 ? '' : 's'}` : `Ended ${days} day${days === 1 ? '' : 's'} ago`;
    };

    box.innerHTML = filtered.length ? filtered.map(e => {
      const params = new URLSearchParams({ id: String(e.id) });
      const when = relativeDate(e);
      return `
      <article class="panel event">
        <div class="event-topline"><span class="badge">${escapeHtml(e.event_type)}</span><span class="event-countdown">${escapeHtml(when)}</span></div>
        <h2>${escapeHtml(e.title)}</h2>
        <p class="muted">📅 ${escapeHtml(e.event_date)}${e.event_time ? ` · ${escapeHtml(String(e.event_time).slice(0,5))}` : ''}<br>📍 ${escapeHtml(e.location)}</p>
        <p class="muted">${escapeHtml(e.description || '')}</p>
        <div class="event-card-actions"><a class="btn primary" href="register.html?${params.toString()}">Register →</a><button class="btn event-calendar" type="button" data-event-index="${events.indexOf(e)}">Add to calendar</button><button class="btn event-share" type="button" data-event="${escapeHtml(e.title)}">Share</button></div>
      </article>`;
    }).join('') : '<div class="panel">No matching events.</div>';

    box.querySelectorAll('.event-calendar').forEach(button => {
      button.addEventListener('click', () => {
        const event = events[Number(button.dataset.eventIndex)];
        if (!event) return;
        const pad = value => String(value).padStart(2,'0');
        const date = String(event.event_date || '').replace(/-/g,'');
        const time = String(event.event_time || '00:00').slice(0,5).split(':');
        const start = date + 'T' + pad(time[0]) + pad(time[1]) + '00';
        const endDate = new Date(`${event.event_date}T${event.event_time || '00:00'}`);
        endDate.setHours(endDate.getHours() + 2);
        const end = endDate.getFullYear() + pad(endDate.getMonth()+1) + pad(endDate.getDate()) + 'T' + pad(endDate.getHours()) + pad(endDate.getMinutes()) + '00';
        const clean = value => String(value || '').replace(/[\\,;]/g,' ').replace(/\r?\n/g,' ');
        const ics = [
          'BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//TechNova//Events//EN','BEGIN:VEVENT',
          `UID:technova-${event.id || event.title}-${event.event_date}@technova`,
          `DTSTART:${start}`,`DTEND:${end}`,`SUMMARY:${clean(event.title)}`,
          `LOCATION:${clean(event.location)}`,`DESCRIPTION:${clean(event.description || 'TechNova event')}`,
          'END:VEVENT','END:VCALENDAR'
        ].join('\\r\\n');
        const url = URL.createObjectURL(new Blob([ics], {type:'text/calendar;charset=utf-8'}));
        const a = document.createElement('a'); a.href = url; a.download = `${clean(event.title).replace(/\\s+/g,'-')}.ics`; a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        toast('Calendar file created.');
      });
    });

    box.querySelectorAll('.event-share').forEach(button => {
      button.addEventListener('click', async () => {
        const title = button.dataset.event || 'TechNova event';
        const shareData = {title, text:`Check out ${title} on TechNova.`, url:location.origin + location.pathname + '?event=' + encodeURIComponent(title)};
        try {
          if (navigator.share) await navigator.share(shareData);
          else {
            await navigator.clipboard.writeText(shareData.url);
            toast('Event link copied to your clipboard.');
          }
        } catch (error) {
          if (error?.name !== 'AbortError') toast('Could not share this event.');
        }
      });
    });
  };

  const loadEvents = async () => {
    if (!window.supabase || !window.TECHNOVA_SUPABASE_URL) {
      box.innerHTML = '<div class="panel">The event service is not configured.</div>';
      return;
    }
    const { data, error } = await supabaseClient
      .from('events')
      .select('id,title,event_date,event_time,location,event_type,description,capacity')
      .order('event_date', { ascending: true });
    if (error) {
      box.innerHTML = `<div class="panel">Could not load events: ${escapeHtml(error.message)}</div>`;
      return;
    }
    draw(data || []);
  };

  document.querySelector('#eventSearch')?.addEventListener('input', loadEvents);
  document.querySelector('#eventType')?.addEventListener('change', loadEvents);
  loadEvents();
});
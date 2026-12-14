(() => {
  'use strict';
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const storageKey = 'pin-lab-motion-paused-v1';
  let savedPause = false;
  try { savedPause = localStorage.getItem(storageKey) === 'true'; } catch (_) { /* Optional preference. */ }
  let paused = preference.matches || savedPause;
  const progress = document.createElement('div');
  progress.className = 'design-progress';
  progress.setAttribute('aria-hidden', 'true');
  const toggle = document.createElement('button');
  toggle.className = 'design-motion-toggle';
  toggle.type = 'button';
  const tools = document.createElement('aside');
  tools.className = 'site-tools';
  tools.setAttribute('aria-label', '사이트 화면 도구');
  tools.innerHTML = `<button class="site-tools-trigger" type="button" aria-expanded="false" aria-controls="siteToolsPanel"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 7h16M4 17h16" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="9" cy="7" r="3" fill="currentColor"/><circle cx="15" cy="17" r="3" fill="currentColor"/></svg><span>화면 도구</span></button><div class="site-tools-panel" id="siteToolsPanel" hidden><div class="site-tools-heading"><h2 id="siteToolsTitle">나의 화면 설정</h2><button class="site-tools-close" type="button" aria-label="화면 도구 닫기">×</button></div><p>배경음악과 화면 효과를 조절하세요.</p></div>`;
  const toolsTrigger = tools.querySelector('.site-tools-trigger');
  const toolsPanel = tools.querySelector('.site-tools-panel');
  toolsPanel.setAttribute('role', 'region');
  toolsPanel.setAttribute('aria-labelledby', 'siteToolsTitle');
  toolsPanel.append(toggle);
  document.body.append(progress, tools);
  function closeTools(restoreFocus = false) {
    toolsPanel.hidden = true; toolsTrigger.setAttribute('aria-expanded', 'false');
    if (restoreFocus) toolsTrigger.focus();
  }
  toolsTrigger.addEventListener('click', () => {
    const open = toolsPanel.hidden;
    toolsPanel.hidden = !open; toolsTrigger.setAttribute('aria-expanded', String(open));
    if (open) tools.querySelector('.site-tools-close').focus();
  });
  tools.querySelector('.site-tools-close').addEventListener('click', () => closeTools(true));
  document.addEventListener('click', event => { if (!tools.contains(event.target)) closeTools(); });
  tools.addEventListener('keydown', event => { if (event.key === 'Escape') { event.preventDefault(); closeTools(true); } });

  const nav = document.querySelector('.site-header .nav');
  const navLinks = nav?.querySelector('.nav-links');
  if (nav && navLinks) {
    const mobileMenu = matchMedia('(max-width: 1040px)');
    nav.setAttribute('aria-label', '메인 내비게이션');
    const logo = nav.querySelector('.logo');
    const logoMark = logo?.querySelector('.logo-mark');
    if (logo && logoMark) {
      const brand = document.createElement('span');
      brand.className = 'nav-brand-copy';
      brand.innerHTML = '<strong>PIN LAB</strong><small aria-hidden="true">BOWLING CLUB</small>';
      logo.replaceChildren(logoMark, brand);
    }
    const accountLink = navLinks.querySelector('.account-nav-link');
    const pageLinks = [...navLinks.querySelectorAll('a:not(.account-nav-link)')];
    const activeLink = pageLinks.find(link => link.classList.contains('active'));
    nav.querySelectorAll('a.active').forEach(link => link.setAttribute('aria-current', 'page'));
    const indicator = document.createElement('span');
    indicator.className = 'nav-current-indicator'; indicator.setAttribute('aria-hidden', 'true');
    navLinks.prepend(indicator);
    let previewLink = activeLink;
    function positionIndicator(link = activeLink) {
      if (!link || mobileMenu.matches) { indicator.classList.remove('is-ready'); return; }
      indicator.style.setProperty('--nav-current-x', `${link.offsetLeft}px`);
      indicator.style.setProperty('--nav-current-y', `${link.offsetTop}px`);
      indicator.style.setProperty('--nav-current-width', `${link.offsetWidth}px`);
      indicator.style.setProperty('--nav-current-height', `${link.offsetHeight}px`);
      indicator.classList.add('is-ready');
    }
    pageLinks.forEach(link => {
      link.addEventListener('pointerenter', () => { previewLink = link; positionIndicator(link); });
      link.addEventListener('focus', () => { previewLink = link; positionIndicator(link); });
    });
    navLinks.addEventListener('pointerleave', () => {
      previewLink = pageLinks.includes(document.activeElement) ? document.activeElement : activeLink;
      positionIndicator(previewLink);
    });
    navLinks.addEventListener('focusout', event => {
      if (!navLinks.contains(event.relatedTarget)) { previewLink = activeLink; positionIndicator(); }
    });
    const menuButton = document.createElement('button');
    navLinks.id = 'siteNavigation';
    menuButton.className = 'nav-menu-toggle'; menuButton.type = 'button';
    menuButton.setAttribute('aria-controls', navLinks.id);
    menuButton.innerHTML = '<span class="nav-menu-icon" aria-hidden="true"></span><span>메뉴</span>';
    nav.insertBefore(menuButton, navLinks); nav.classList.add('has-menu');
    function setMenu(open) {
      const accountParent = mobileMenu.matches ? navLinks : nav;
      if (accountLink && accountLink.parentElement !== accountParent) accountParent.append(accountLink);
      nav.classList.toggle('is-menu-open', open);
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
      menuButton.hidden = !mobileMenu.matches;
      navLinks.hidden = mobileMenu.matches && !open;
      requestAnimationFrame(() => positionIndicator(previewLink));
    }
    menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
    nav.addEventListener('keydown', event => {
      if (event.key === 'Escape' && mobileMenu.matches) { setMenu(false); menuButton.focus(); }
    });
    navLinks.addEventListener('click', event => { if (event.target.closest('a') && mobileMenu.matches) setMenu(false); });
    document.addEventListener('click', event => { if (!nav.contains(event.target) && mobileMenu.matches) setMenu(false); });
    mobileMenu.addEventListener('change', () => setMenu(false));
    if ('ResizeObserver' in window) new ResizeObserver(() => positionIndicator(previewLink)).observe(navLinks);
    window.addEventListener('load', () => positionIndicator(previewLink));
    setMenu(false);
  }

  const shot = document.getElementById('clubShot');
  const shotButton = document.getElementById('clubShotButton');
  const shotStatus = document.getElementById('clubShotStatus');
  let shotTimer;
  let autoTimer;
  function finishShot() {
    if (!shot || !shot.classList.contains('is-rolling')) return;
    clearTimeout(shotTimer);
    shot.classList.remove('is-rolling');
    shot.classList.add('is-strike-static');
    shotButton.disabled = false;
    shotButton.textContent = '한 번 더 굴리기';
    shotStatus.textContent = 'STRIKE! 다음 프레임도 가볼까요?';
  }
  function updateMotion() {
    paused = preference.matches || savedPause;
    document.body.classList.toggle('design-motion-paused', paused);
    toggle.setAttribute('aria-pressed', String(paused));
    toggle.textContent = preference.matches ? '동작 줄이기 적용 중' : paused ? '화면 효과 켜기' : '화면 효과 끄기';
    toggle.disabled = preference.matches;
    if (paused) { clearTimeout(autoTimer); finishShot(); }
  }
  toggle.addEventListener('click', () => {
    savedPause = !paused;
    try { localStorage.setItem(storageKey, String(savedPause)); } catch (_) { /* Storage may be unavailable. */ }
    updateMotion();
  });
  preference.addEventListener('change', updateMotion);
  updateMotion();

  let scrollFrame = false;
  function updateProgress() {
    const available = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.setProperty('--page-progress', available > 0 ? Math.min(1, Math.max(0, window.scrollY / available)) : 0);
    scrollFrame = false;
  }
  function requestProgress() {
    if (!scrollFrame) { scrollFrame = true; requestAnimationFrame(updateProgress); }
  }
  window.addEventListener('scroll', requestProgress, { passive: true });
  window.addEventListener('resize', requestProgress);
  window.addEventListener('load', requestProgress);
  updateProgress();

  if ('IntersectionObserver' in window) {
    const reveal = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); reveal.unobserve(entry.target); }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('.section-head, .info-card, .equipment-card, .course-card, .lesson-card, .equipment-site, .club-section-heading, .club-route, .club-routine-step, .club-ticket').forEach((node, index) => {
      node.classList.add('design-reveal');
      node.style.setProperty('--reveal-delay', `${index % 3 * 65}ms`);
      reveal.observe(node);
    });
    // Keyboard navigation must never land on an invisible revealed card.
    document.addEventListener('focusin', event => event.target.closest('.design-reveal')?.classList.add('is-visible'));
  }

  if (shot && shotButton) {
    function roll() {
      if (shotButton.disabled) return;
      shot.classList.remove('is-strike-static');
      if (paused) {
        shot.classList.add('is-strike-static');
        shotStatus.textContent = 'STRIKE! 10개의 핀을 모두 쓰러뜨렸어요.';
        shotButton.textContent = '한 번 더 굴리기';
        return;
      }
      shotButton.disabled = true;
      shotButton.textContent = '굴러가는 중';
      shotStatus.textContent = '핀을 향해, 부드럽게.';
      shot.classList.add('is-rolling');
      shotTimer = setTimeout(finishShot, 2150);
    }
    shotButton.addEventListener('click', () => { clearTimeout(autoTimer); roll(); });
    // Preview the interaction once, after the opening animation has finished.
    autoTimer = setTimeout(() => {
      const bounds = shot.getBoundingClientRect();
      if (!paused && !document.hidden && !document.body.classList.contains('intro-playing') && bounds.top < window.innerHeight && bounds.bottom > 0) roll();
    }, 4600);
    document.addEventListener('visibilitychange', () => { if (document.hidden) finishShot(); });
  }
})();

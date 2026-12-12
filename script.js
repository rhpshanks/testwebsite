(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* Barcode on the receipt (Code-39-ish pattern from the phone number) */
  const bc = $('#barcode');
  if (bc) {
    const src = '*03450345930*';
    let x = 4, bars = '';
    for (const ch of src) {
      const n = ch.charCodeAt(0);
      for (let i = 0; i < 9; i++) {
        const wide = (n >> (i % 7)) & 1;
        const w = wide ? 3 : 1.3;
        if (i % 2 === 0) bars += `<rect x="${x.toFixed(1)}" y="0" width="${w}" height="40"/>`;
        x += w + (i % 2 ? 0 : 0.2);
      }
      x += 1.6;
    }
    bc.setAttribute('viewBox', `0 0 ${Math.ceil(x + 4)} 40`);
    bc.innerHTML = bars;
  }

  /* Header menus */
  const menus = $$('.has-menu');
  const closeAll = (except) => menus.forEach(m => {
    if (m === except) return;
    m.classList.remove('open');
    $('.nav__btn', m).setAttribute('aria-expanded', 'false');
  });
  menus.forEach(m => {
    const btn = $('.nav__btn', m);
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = !m.classList.contains('open');
      closeAll(m);
      m.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
    });
    const desktop = matchMedia('(hover:hover) and (min-width:1161px)');
    let t;
    m.addEventListener('mouseenter', () => { if (!desktop.matches) return; clearTimeout(t); closeAll(m); m.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); });
    m.addEventListener('mouseleave', () => { if (!desktop.matches) return; t = setTimeout(() => { m.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }, 160); });
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('.has-menu')) closeAll(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAll(); });

  /* Mobile nav */
  const burger = $('.burger'), nav = $('#nav');
  burger.addEventListener('click', () => {
    const open = !nav.classList.contains('open');
    nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.style.overflow = open ? 'hidden' : '';
  });

  /* Sector tabs */
  $$('[data-tabs]').forEach(root => {
    const tabs = $$('[role="tab"]', root);
    const select = (tab, focus) => {
      tabs.forEach(t => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
      if (focus) tab.focus();
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(t));
      t.addEventListener('keydown', (e) => {
        const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (d) { e.preventDefault(); select(tabs[(i + d + tabs.length) % tabs.length], true); }
      });
    });
  });

  /* Client logo marquee: duplicate for a seamless loop */
  const track = $('.clients__track');
  if (track) $$('img', track).forEach(img => { const c = img.cloneNode(); c.alt = ''; c.setAttribute('aria-hidden', 'true'); track.appendChild(c); });

  /* Contact modal (concept: forms don't send anything) */
  const modal = $('#modal');
  const panels = $$('[data-form-panel]', modal);
  const mtabs = $$('.modal__tabs [role="tab"]', modal);
  const done = $('#form-done');
  const show = (which) => {
    done.hidden = true;
    $('.modal__tabs', modal).hidden = false;
    panels.forEach(p => p.hidden = p.dataset.formPanel !== which);
    mtabs.forEach(t => { const on = t.dataset.form === which; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; });
  };
  $$('[data-open]').forEach(b => b.addEventListener('click', () => {
    show(b.dataset.open);
    if (nav.classList.contains('open')) burger.click();
    modal.showModal();
  }));
  mtabs.forEach(t => t.addEventListener('click', () => show(t.dataset.form)));
  $$('[data-close]', modal).forEach(b => b.addEventListener('click', () => modal.close()));
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });
  panels.forEach(form => form.addEventListener('submit', (e) => {
    e.preventDefault();
    let ok = true;
    $$('[required]', form).forEach(inp => {
      const bad = !inp.value.trim() || (inp.type === 'email' && !/^\S+@\S+\.\S+$/.test(inp.value));
      inp.classList.toggle('invalid', bad);
      if (bad && ok) { inp.focus(); ok = false; }
    });
    if (!ok) return;
    form.reset();
    panels.forEach(p => p.hidden = true);
    $('.modal__tabs', modal).hidden = true;
    done.hidden = false;
  }));

  /* Scroll reveal */
  const els = $$('.section__head, .key, .tabs, .explain__grid, .deal__grid, .xepay__grid, .ordering__grid, .post, .faq__grid, .cta__inner');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    els.forEach(el => el.classList.add('reveal'));
    const io = new IntersectionObserver((entries) => entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach(el => io.observe(el));
  }
})();

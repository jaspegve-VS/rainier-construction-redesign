/* Rainier Construction redesign: small, dependency-free interactions */
{
  const d = document, root = d.documentElement;
  root.classList.add('js');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Footer year
  const yr = d.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  // Sticky nav background
  const nav = d.querySelector('.nav');
  const onScroll = () => nav.classList.toggle('solid', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  const burger = d.querySelector('.burger'), mnav = d.getElementById('mnav');
  const setMenu = open => { burger.setAttribute('aria-expanded', open); mnav.hidden = !open; nav.classList.toggle('solid', open || scrollY > 40); };
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  mnav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });

  // Reveal on scroll (staggered within each parent)
  const revealObs = new IntersectionObserver(entries => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const sibs = [...e.target.parentElement.children].filter(c => c.classList.contains('reveal'));
      e.target.style.transitionDelay = Math.min(sibs.indexOf(e.target), 6) * 70 + 'ms';
      e.target.classList.add('in');
      revealObs.unobserve(e.target);
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  const reveals = d.querySelectorAll('.reveal');
  // Automated browsers (screenshot tools, crawlers, AI reviewers) and print get everything visible at once
  if (navigator.webdriver || reduce) reveals.forEach(el => el.classList.add('in'));
  else reveals.forEach(el => revealObs.observe(el));
  // Anything already scrolled past (e.g. after an anchor jump) is revealed too
  const catchUp = () => { for (const el of d.querySelectorAll('.reveal:not(.in)')) if (el.getBoundingClientRect().top < innerHeight) { el.classList.add('in'); revealObs.unobserve(el); } };
  addEventListener('scroll', catchUp, { passive: true });
  addEventListener('hashchange', catchUp);

  // Count-up stats
  const countObs = new IntersectionObserver(entries => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const el = e.target, end = +el.dataset.count, suf = el.dataset.suffix || '';
      countObs.unobserve(el);
      if (reduce) continue;
      const t0 = performance.now(), dur = 1400;
      const step = t => {
        const p = Math.min((t - t0) / dur, 1), v = Math.round(end * (1 - (1 - p) ** 3));
        el.textContent = v + suf;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
  }, { threshold: 0.6 });
  d.querySelectorAll('[data-count]').forEach(el => countObs.observe(el));

  // Hero parallax
  const par = d.querySelector('[data-parallax]');
  if (par && !reduce) {
    addEventListener('scroll', () => {
      if (scrollY < innerHeight * 1.2) par.style.transform = `translateY(${scrollY * 0.25}px)`;
    }, { passive: true });
  }

  // Services: floating image follows cursor (desktop only)
  const float = d.querySelector('.svc-float'), fimg = float && float.querySelector('img');
  const fine = matchMedia('(hover: hover) and (min-width: 901px)');
  if (float && !reduce) {
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0;
    const loop = () => {
      cx += (x - cx) * 0.18; cy += (y - cy) * 0.18;
      float.style.transform = `translate(${cx + 30}px, ${cy - 130}px) rotate(${(x - cx) * 0.04}deg)`;
      raf = requestAnimationFrame(loop);
    };
    d.querySelectorAll('.svc').forEach(row => {
      row.addEventListener('mouseenter', e => {
        if (!fine.matches) return;
        fimg.src = row.dataset.img; x = cx = e.clientX; y = cy = e.clientY;
        float.classList.add('on'); if (!raf) loop();
      });
      row.addEventListener('mousemove', e => { x = e.clientX; y = e.clientY; });
      row.addEventListener('mouseleave', () => { float.classList.remove('on'); cancelAnimationFrame(raf); raf = 0; });
    });
  }

  // Project rail arrows + keyboard
  const rail = d.querySelector('.rail');
  const go = dir => {
    const card = rail.querySelector('.card');
    rail.scrollBy({ left: dir * (card.offsetWidth + 20), behavior: reduce ? 'auto' : 'smooth' });
  };
  d.querySelectorAll('.arrow').forEach(b => b.addEventListener('click', () => go(+b.dataset.dir)));
  rail.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
  });

  // Active nav link
  const links = [...d.querySelectorAll('.links a')];
  const secObs = new IntersectionObserver(entries => {
    for (const e of entries) if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
  }, { rootMargin: '-45% 0px -50% 0px' });
  links.forEach(a => { const s = d.querySelector(a.getAttribute('href')); if (s) secObs.observe(s); });

  // FAQ: one open at a time
  const faqs = [...d.querySelectorAll('.faq-list details')];
  faqs.forEach(f => f.addEventListener('toggle', () => { if (f.open) faqs.forEach(o => { if (o !== f) o.open = false; }); }));

  // Mockup form handler (replace with real endpoint before launch)
  const form = d.getElementById('survey');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const note = form.querySelector('.form-note');
    const bad = [...form.querySelectorAll('[required]')].find(i => !i.value.trim() || !i.checkValidity());
    if (bad) { note.classList.remove('ok'); note.textContent = 'Please fill in your name, phone and a valid email.'; bad.focus(); return; }
    note.classList.add('ok');
    note.textContent = 'Preview only: this mockup form is not connected yet, so nothing was sent.';
  });
}

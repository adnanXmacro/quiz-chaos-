(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  // Phone screens: switch by hand, or auto-advance until paused.
  const screens = [...document.querySelectorAll('[data-screens] img')];
  const pills = document.querySelector('[data-pills]');
  if (screens.length && pills) {
    const tabs = [...pills.querySelectorAll('button:not([data-pause])')];
    const pause = pills.querySelector('[data-pause]');
    let at = 0, paused = calm.matches;
    const show = (n) => {
      at = n;
      screens.forEach((img, i) => {
        img.classList.toggle('is-on', i === n);
        img.setAttribute('aria-hidden', i === n ? 'false' : 'true');
      });
      tabs.forEach((t, i) => t.setAttribute('aria-pressed', i === n));
    };
    const label = () => { pause.textContent = paused ? 'Play' : 'Pause'; };
    screens[1].alt = 'Quiz Chaos exams screen';
    screens[2].alt = 'Quiz Chaos report card screen';
    tabs.forEach((t, i) => t.addEventListener('click', () => { paused = true; label(); show(i); }));
    pause.addEventListener('click', () => { paused = !paused; label(); });
    calm.addEventListener('change', () => { paused = calm.matches; label(); });
    setInterval(() => { if (!paused && !document.hidden) show((at + 1) % screens.length); }, 3800);
    label();
    pills.hidden = false;
  }

  // Sample question.
  const quiz = document.querySelector('[data-quiz]');
  if (quiz) {
    const options = [...quiz.querySelectorAll('.opts button')];
    const result = quiz.querySelector('.result');
    options.forEach((b) => b.addEventListener('click', () => {
      options.forEach((o) => o.classList.toggle('picked', o === b));
      result.textContent = b.hasAttribute('data-right')
        ? 'Correct. An unproven explanation is a hypothesis (অনুকল্প).'
        : 'Not this one. Try another bubble.';
    }));
    quiz.hidden = false;
  }

  // Arrows for the screenshot strip.
  const strip = document.querySelector('.strip');
  const arrows = document.querySelector('[data-arrows]');
  if (strip && arrows) {
    arrows.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (b) strip.scrollBy({ left: b.dataset.dir * strip.clientWidth * 0.8, behavior: calm.matches ? 'auto' : 'smooth' });
    });
    arrows.hidden = false;
  }

  // Bottom menu on phones: mark the section being read.
  const tabs = [...document.querySelectorAll('.tabbar a')];
  if (tabs.length && 'IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => entries.forEach((e) => {
      const tab = tabs.find((t) => t.hash === '#' + e.target.id);
      if (e.isIntersecting) tab.setAttribute('aria-current', 'true');
      else tab.removeAttribute('aria-current');
    }), { rootMargin: '-45% 0px -50% 0px' });
    tabs.forEach((t) => { const el = document.querySelector(t.hash); if (el) spy.observe(el); });
  }

  // Reveal blocks that start below the fold.
  if (!calm.matches && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.remove('wait'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.reveal').forEach((el) => {
      if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('wait'); io.observe(el); }
    });
  }
})();

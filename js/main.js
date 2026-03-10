// ─────────────────────────────────────
// Scroll Reveal
// ─────────────────────────────────────
const revealEls = document.querySelectorAll('.r');
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('on'); });
}, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
revealEls.forEach(el => revealObs.observe(el));

// ─────────────────────────────────────
// Nav Dot Active State
// ─────────────────────────────────────
const dots = document.querySelectorAll('.nav-dots a');
const dotObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const idx = e.target.dataset.idx;
      dots.forEach((d, i) => d.classList.toggle('lit', String(i) === idx));
    }
  });
}, { threshold: 0.4 });

document.querySelectorAll('[id^="s"]').forEach((s, i) => {
  s.dataset.idx = i;
  dotObs.observe(s);
});

// Smooth dot clicks
dots.forEach(d => {
  d.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(d.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

// ─────────────────────────────────────
// Hero Entrance Fade
// ─────────────────────────────────────
const hero = document.getElementById('s0');
hero.style.opacity = '0';
hero.style.transition = 'opacity 1.1s ease';
setTimeout(() => { hero.style.opacity = '1'; }, 80);

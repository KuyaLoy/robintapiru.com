// Home: words that light up, project pictures that rise in, the hover picture, and the pause button.
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const words = [...document.querySelectorAll('.light span')], stages = [...document.querySelectorAll('.stage')];

if (!still) {
  document.documentElement.classList.add('js');
  let queued = false;
  const draw = () => {
    queued = false;
    const h = innerHeight, box = document.querySelector('.light').getBoundingClientRect();
    const done = (h * 0.85 - box.top) / (box.height + h * 0.3) * words.length;
    words.forEach((w, i) => w.classList.toggle('on', i < done));
    for (const s of stages) s.style.setProperty('--in', Math.min(1, Math.max(0, 1 - s.getBoundingClientRect().top / h)).toFixed(3));
  };
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(draw); } };
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); draw();
}

// Keyboard: a panel can be covered by the ones after it, so bring it back when its link gets focus.
const deck = document.querySelector('.stages');
deck.addEventListener('focusin', e => {
  if (!e.target.matches(':focus-visible') || getComputedStyle(stages[0]).position !== 'sticky') return;
  const i = stages.indexOf(e.target.closest('.stage')), pitch = (deck.offsetHeight - stages.at(-1).offsetHeight) / (stages.length - 1);
  scrollTo({ top: deck.offsetTop + i * pitch, behavior: 'instant' });
});

const hero = document.querySelector('.hero'), hold = document.querySelector('.hold');
hold.addEventListener('click', () => { const on = hero.classList.toggle('held'); hold.setAttribute('aria-pressed', on); hold.textContent = on ? 'Play' : 'Pause'; });
new IntersectionObserver(([e]) => { if (hold.getAttribute('aria-pressed') === 'false') hero.classList.toggle('held', !e.isIntersecting); }).observe(hero);

if (matchMedia('(hover: hover) and (min-width: 60rem)').matches) {
  const peek = Object.assign(document.createElement('img'), { className: 'peek', alt: '' }), list = document.querySelector('.index ul');

  list.addEventListener('pointerover', e => { const a = e.target.closest('a'); if (a) { if (!peek.isConnected) document.body.append(peek); peek.src = a.querySelector('img').src; peek.classList.add('show'); } });
  list.addEventListener('pointermove', e => { const w = peek.offsetWidth, h = peek.offsetHeight || w * 0.58; peek.style.transform = `translate(${Math.min(e.clientX + 28, innerWidth - w - 16)}px, ${Math.min(Math.max(16, e.clientY - h / 2), innerHeight - h - 16)}px)`; });
  list.addEventListener('pointerleave', () => peek.classList.remove('show'));
}

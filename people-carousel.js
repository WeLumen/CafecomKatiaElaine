document.querySelectorAll('[data-people-carousel]').forEach((track) => {
  const cards = Array.from(track.children);
  if (cards.length < 2) return;

  const controls = document.createElement('div');
  controls.className = 'people-carousel-controls';
  controls.setAttribute('role', 'group');
  controls.setAttribute('aria-labelledby', track.getAttribute('aria-labelledby'));
  controls.innerHTML = `
    <button type="button" aria-label="Card anterior">←</button>
    <button type="button" aria-label="Próximo card">→</button>
  `;
  const [previous, next] = controls.querySelectorAll('button');
  previous.setAttribute('aria-controls', track.id);
  next.setAttribute('aria-controls', track.id);

  track.classList.add('people-carousel');
  track.tabIndex = 0;
  track.setAttribute('role', 'region');
  track.before(controls);

  const update = () => {
    const end = track.scrollWidth - track.clientWidth;
    previous.setAttribute('aria-disabled', String(track.scrollLeft <= 1));
    next.setAttribute('aria-disabled', String(track.scrollLeft >= end - 1));
  };
  const move = (direction) => {
    const button = direction < 0 ? previous : next;
    if (button.getAttribute('aria-disabled') === 'true') return;
    const step = cards[1].getBoundingClientRect().left - cards[0].getBoundingClientRect().left;
    const index = Math.round(track.scrollLeft / step) + direction;
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
    track.scrollTo({ left: index * step, behavior });
  };

  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  track.addEventListener('scroll', update, { passive: true });
  new ResizeObserver(update).observe(track);
  update();
});

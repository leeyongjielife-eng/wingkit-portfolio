(() => {
  const hero = document.querySelector('.hero-edit');
  const stage = hero?.querySelector('.avatar-turntable');
  if (!stage) return;

  const frames = Array.from(stage.querySelectorAll('img'));
  if (frames.length !== 8) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let active = 0;
  const showFrame = (index) => {
    if (index === active || !frames[index].complete || !frames[index].naturalWidth) return;
    frames[active].classList.remove('is-active');
    frames[index].classList.add('is-active');
    active = index;
  };

  // Same eight viewing angles and center-facing behavior as the original site.
  const frameForPointer = (x, y) => {
    const area = hero.getBoundingClientRect();
    if (x < area.left || x > area.right || y < area.top || y > area.bottom) return 0;
    const bounds = stage.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return 0;
    const localX = (x - bounds.left) / bounds.width;
    const localY = (y - bounds.top) / bounds.height;
    if (localX >= .28 && localX <= .72 && localY >= .08 && localY <= .95) return 0;
    const dx = x - (bounds.left + bounds.width / 2);
    const dy = y - (bounds.top + bounds.height / 2);
    if (Math.hypot(dx, dy) < 28) return 0;
    const index = Math.round((-Math.atan2(dy, dx) - Math.PI / 2) / (Math.PI / 4));
    return (index + frames.length) % frames.length;
  };
  const reset = () => showFrame(0);
  hero.addEventListener('pointermove', (e) => {
    if (!reduced.matches && e.pointerType !== 'touch') showFrame(frameForPointer(e.clientX, e.clientY));
  }, {passive:true});
  hero.addEventListener('pointerdown', (e) => {
    if (!reduced.matches && e.pointerType === 'touch') showFrame(frameForPointer(e.clientX, e.clientY));
  }, {passive:true});
  hero.addEventListener('pointerleave', reset);
  window.addEventListener('blur', reset);
  reduced.addEventListener('change', reset);
})();

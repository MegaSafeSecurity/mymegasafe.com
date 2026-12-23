// Orbit carousel for the Media page (vanilla adaptation of 21st.dev "dish-orbit-carousel").
(() => {
  const root = document.getElementById('orbit');
  if (!root) return;
  const plate = root.querySelector('.orbit-plate'), img = plate.querySelector('img'), title = root.querySelector('.orbit-title');
  const thumbs = [...root.querySelectorAll('li button')];
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0, x = null;
  const show = (next, dir) => {
    index = (next + thumbs.length) % thumbs.length;
    const d = thumbs[index].dataset;
    img.src = d.src;
    img.alt = `${d.a} ${d.b}`.trim();
    title.querySelector('span').textContent = d.a;
    title.querySelector('b').textContent = d.b;
    title.querySelector('p').textContent = d.text;
    thumbs.forEach((b, i) => b.setAttribute('aria-current', String(i === index)));
    root.dataset.tone = index;
    if (still.matches || !plate.animate) return;
    plate.animate([{ transform: `rotate(${-50 * dir}deg)`, opacity: 0 }, { transform: 'rotate(0)', opacity: 1 }], { duration: 750, easing: 'cubic-bezier(.2,.8,.2,1)' });
    title.animate([{ transform: 'translateY(18px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 450, easing: 'ease-out' });
  };
  thumbs.forEach((b, i) => b.addEventListener('click', () => show(i, i < index ? -1 : 1)));
  root.querySelectorAll('[data-step]').forEach(b => b.addEventListener('click', () => show(index + +b.dataset.step, +b.dataset.step)));
  root.addEventListener('keydown', e => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (step) { e.preventDefault(); show(index + step, step); }
  });
  root.addEventListener('pointerdown', e => { x = e.clientX; });
  root.addEventListener('pointerup', e => {
    if (x !== null && Math.abs(e.clientX - x) > 50) { const step = e.clientX < x ? 1 : -1; show(index + step, step); }
    x = null;
  });
  // Full, uncropped picture in the site lightbox.
  plate.addEventListener('click', () => {
    const box = document.getElementById('lightbox');
    box.querySelector('img').src = img.src;
    box.querySelector('img').alt = box.querySelector('p').textContent = img.alt;
    box.showModal();
  });
})();

// Mobile menu
const menuBtn = document.getElementById('menuBtn');
const links = document.getElementById('links');
menuBtn.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));

// Scroll reveal
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); } });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Phone ring + step counter animation
const goal = 10000, steps = 7240, circumference = 326.7;
const bar = document.getElementById('ringBar');
const counter = document.getElementById('stepCount');
setTimeout(() => {
  bar.style.strokeDashoffset = circumference * (1 - steps / goal);
  const start = performance.now(), dur = 1800;
  (function tick(now) {
    const p = Math.min((now - start) / dur, 1);
    counter.textContent = Math.floor(p * steps).toLocaleString();
    if (p < 1) requestAnimationFrame(tick);
  })(start);
}, 400);

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
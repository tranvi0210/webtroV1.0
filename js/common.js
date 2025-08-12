// Back-to-top (phù hợp với cấu trúc js/app.js + defer)


document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  const showAt = 120; // px
  const scrollTop = () =>
    window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;

  function onScroll() {
    if (scrollTop() > showAt) btn.classList.add('show');
    else btn.classList.remove('show');
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  onScroll(); // cập nhật ngay khi load

  btn.addEventListener('click', () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  });
});


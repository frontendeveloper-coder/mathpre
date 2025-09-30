const obs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        obs.unobserve(e.target);
      }
    });
  },
  { threshold: 0.5 }
);
document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));

// Prevent auto-scrolling to hash on load
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

window.addEventListener('load', function () {
  if (location.hash) {
    // сразу поставить страницу наверх
    window.scrollTo(0, 0);
    // убрать хеш из адресной строки (не перезагружая страницу)
    history.replaceState(null, '', location.pathname + location.search);
  }
});

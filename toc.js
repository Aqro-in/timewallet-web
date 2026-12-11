(() => {
  const links = Array.from(document.querySelectorAll(".toc-list a[href^='#']"));
  if (!links.length || !("IntersectionObserver" in window)) return;

  const sections = links
    .map((link) => {
      const target = document.querySelector(link.getAttribute("href"));
      return target ? { link, target } : null;
    })
    .filter(Boolean);

  if (!sections.length) return;

  const setActive = (id) => {
    sections.forEach(({ link, target }) => {
      link.classList.toggle("is-active", target.id === id);
    });
  };

  setActive(sections[0].target.id);

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible.length) {
        setActive(visible[0].target.id);
      }
    },
    { rootMargin: "-90px 0px -65% 0px", threshold: 0 }
  );

  sections.forEach(({ target }) => observer.observe(target));
})();

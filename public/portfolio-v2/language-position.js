(() => {
  const storageKey = 'portfolio-v2-language-position';
  const sections = document.querySelectorAll('main section[id], .projects-grid .case[id]');
  const panels = document.querySelectorAll('#portfolio-view details[id]');

  for (const link of document.querySelectorAll('.language-picker a')) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      if (link.getAttribute('aria-current') === 'page') {
        event.preventDefault();
        return;
      }

      const headerBottom = document.querySelector('.site-header').getBoundingClientRect().bottom;
      let section;
      let sectionTop = -Infinity;
      for (const candidate of sections) {
        if (!candidate.getClientRects().length) continue;
        const top = candidate.getBoundingClientRect().top;
        if (top <= headerBottom && top >= sectionTop) {
          section = candidate;
          sectionTop = top;
        }
      }

      const state = {
        destination: link.href,
        scrollY: window.scrollY,
        sectionId: section?.id,
        sectionTop: section ? sectionTop : null,
        openPanels: Array.from(panels).filter(panel => panel.open).map(panel => panel.id),
        polyticsShot: document.querySelector('#polytics .gallery-thumb[aria-pressed="true"]')?.dataset.shotSrc,
      };
      try {
        sessionStorage.setItem(storageKey, JSON.stringify(state));
      } catch {}
    });
  }

  window.addEventListener('pageshow', () => {
    let state;
    try {
      state = JSON.parse(sessionStorage.getItem(storageKey));
      sessionStorage.removeItem(storageKey);
    } catch {
      return;
    }
    if (state?.destination !== location.href) return;

    const openIds = new Set(state.openPanels);
    for (const panel of panels) panel.open = openIds.has(panel.id);
    for (const button of document.querySelectorAll('#polytics .gallery-thumb')) {
      if (button.dataset.shotSrc === state.polyticsShot) button.click();
    }
    requestAnimationFrame(() => {
      const section = document.getElementById(state.sectionId);
      const top = section
        ? window.scrollY + section.getBoundingClientRect().top - state.sectionTop
        : state.scrollY;
      window.scrollTo({ top, behavior: 'instant' });
    });
  });
})();

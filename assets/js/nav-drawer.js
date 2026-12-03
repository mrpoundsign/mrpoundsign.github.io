(() => {
  const header = document.querySelector('.site-header');
  const drawer = document.getElementById('nav-drawer');
  const openBtn = document.getElementById('nav-drawer-open');
  const closeBtn = document.getElementById('nav-drawer-close');

  if (drawer && openBtn && closeBtn) {
    const scroller = drawer.querySelector('.nav-drawer-scroller');
    const sheet = drawer.querySelector('.nav-drawer-sheet');

    if (scroller && sheet) {
      let closingPending = false;

      const onDrawerOpened = () => {
        openBtn.setAttribute('aria-expanded', 'true');
      };

      const onDrawerClosed = () => {
        if (!drawer.open) return;
        closingPending = false;
        drawer.close();
        openBtn.setAttribute('aria-expanded', 'false');
      };

      const openDrawer = async () => {
        if (drawer.open) return;
        closingPending = false;
        drawer.showModal();

        if (!window.CSS?.supports?.('scroll-initial-target', 'nearest')) {
          scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'instant' });
          await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        }

        scroller.scrollTo({ left: 0, behavior: 'auto' });
      };

      const closeDrawer = () => {
        if (!drawer.open || closingPending) return;
        closingPending = true;
        scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'auto' });
      };

      const visibleThreshold = 1 / Math.max(window.innerWidth, 320);
      const observer = new IntersectionObserver(
        (entries) => {
          const entry = entries.at(-1);
          if (!entry || !drawer.open) return;
          if (entry.intersectionRatio < visibleThreshold) onDrawerClosed();
          if (entry.intersectionRatio === 1) onDrawerOpened();
        },
        { root: drawer, threshold: [visibleThreshold, 1] }
      );
      observer.observe(sheet);

      openBtn.addEventListener('click', openDrawer);
      closeBtn.addEventListener('click', closeDrawer);

      drawer.addEventListener('click', (event) => {
        if (!sheet.contains(event.target)) closeDrawer();
      });

      drawer.addEventListener('cancel', (event) => {
        if (event.cancelable) {
          event.preventDefault();
          closeDrawer();
        }
      });

      for (const link of sheet.querySelectorAll('a')) {
        link.addEventListener('click', () => {
          onDrawerClosed();
        });
      }

      if (!window.CSS?.supports?.('animation-timeline', 'scroll()')) {
        scroller.addEventListener(
          'scroll',
          () => {
            const width = sheet.offsetWidth || 1;
            const ratio = Math.max(0, Math.min(1, 1 - scroller.scrollLeft / width));
            drawer.style.setProperty('--drawer-backdrop', String(ratio));
          },
          { passive: true }
        );
      }

      window.matchMedia('(min-width: 960px)').addEventListener('change', (e) => {
        if (e.matches && drawer.open) {
          onDrawerClosed();
        }
      });
    }
  }

  if (header && !window.CSS?.supports?.('container-type', 'scroll-state')) {
    const mobileMq = window.matchMedia('(max-width: 959px)');
    let lastY = window.scrollY;

    window.addEventListener(
      'scroll',
      () => {
        if (!mobileMq.matches) {
          header.classList.remove('is-hidden');
          lastY = window.scrollY;
          return;
        }
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        const y = Math.max(0, Math.min(window.scrollY, maxScroll));
        if (y === lastY) return;
        header.classList.toggle('is-hidden', y > lastY && y > header.offsetHeight);
        lastY = y;
      },
      { passive: true }
    );
  }
})();

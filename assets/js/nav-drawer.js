(() => {
  const header = document.querySelector('.site-header');
  const drawer = document.getElementById('nav-drawer');
  const openBtn = document.getElementById('nav-drawer-open');
  const closeBtn = document.getElementById('nav-drawer-close');
  const reducedMotionMq = window.matchMedia('(prefers-reduced-motion: reduce)');

  const scrollToHash = (hash) => {
    if (!hash || hash === '#') return false;
    const id = hash.slice(1);
    const target = id === 'top' ? document.body : document.getElementById(id);
    if (!target) return false;
    target.scrollIntoView({
      behavior: reducedMotionMq.matches ? 'auto' : 'smooth',
      block: 'start',
    });
    if (window.location.hash !== hash) {
      try {
        history.pushState(null, '', hash);
      } catch {
        // Ignore history restrictions
      }
    }
    return true;
  };

  let closeDrawerAndWait = () => Promise.resolve();

  if (drawer && openBtn && closeBtn) {
    const scroller = drawer.querySelector('.nav-drawer-scroller');
    const sheet = drawer.querySelector('.nav-drawer-sheet');

    if (scroller && sheet) {
      let closingPending = false;
      let closeResolvers = [];

      const flushCloseResolvers = () => {
        const list = closeResolvers;
        closeResolvers = [];
        for (const fn of list) fn();
      };

      const onDrawerOpened = () => {
        openBtn.setAttribute('aria-expanded', 'true');
      };

      const onDrawerClosed = () => {
        if (!drawer.open) {
          flushCloseResolvers();
          return;
        }
        closingPending = false;
        drawer.close();
        openBtn.setAttribute('aria-expanded', 'false');
        flushCloseResolvers();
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

      closeDrawerAndWait = () => {
        if (!drawer.open) return Promise.resolve();
        return new Promise((resolve) => {
          closeResolvers.push(resolve);
          if (reducedMotionMq.matches) {
            onDrawerClosed();
            return;
          }
          closeDrawer();
          setTimeout(onDrawerClosed, 320);
        });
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
        link.addEventListener('click', async (event) => {
          const href = link.getAttribute('href') || '';
          const hashMatch = href.startsWith('#') ? href : href.startsWith('/#') && window.location.pathname === '/' ? href.slice(1) : '';
          if (hashMatch) {
            event.preventDefault();
            await closeDrawerAndWait();
            scrollToHash(hashMatch);
            return;
          }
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

  for (const link of document.querySelectorAll('.primary-nav a[href^="#"], .quick-nav a[href^="#"], .brand[href^="#"]')) {
    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href') || '';
      if (scrollToHash(href)) {
        event.preventDefault();
      }
    });
  }

  if (window.location.pathname === '/') {
    const sections = ['about', 'maker', 'stream', 'software', 'blog']
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const navLinks = document.querySelectorAll('.primary-nav a[href^="#"], .nav-drawer-links a[href^="#"]');

    if (sections.length > 0 && navLinks.length > 0) {
      const setActive = (id) => {
        const targetHref = `#${id}`;
        for (const a of navLinks) {
          a.classList.toggle('is-active', a.getAttribute('href') === targetHref);
        }
      };

      const spy = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setActive(entry.target.id);
              break;
            }
          }
        },
        { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
      );
      for (const s of sections) spy.observe(s);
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

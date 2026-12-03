(() => {
  const dialog = document.getElementById('screenshot-lightbox');
  const fullImg = document.getElementById('lightbox-img');
  const caption = document.getElementById('lightbox-caption');
  const closeBtn = dialog ? dialog.querySelector('.lightbox-close') : null;
  const zoomButtons = document.querySelectorAll('.media-zoom-btn');

  if (!dialog || !fullImg || !caption || !closeBtn || zoomButtons.length === 0) return;

  let supportsDisplayTransition;
  const canTransitionDisplay = () => {
    if (supportsDisplayTransition !== undefined) {
      return supportsDisplayTransition;
    }
    if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
      supportsDisplayTransition = false;
      return false;
    }
    const probe = document.createElement('div');
    probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = 'none';
    supportsDisplayTransition = getComputedStyle(probe).display === 'block';
    probe.remove();
    return supportsDisplayTransition;
  };

  const supportsTopLayerExit = () =>
    Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());

  const closeTopLayer = async (targetDialog) => {
    if (!targetDialog.open) return;
    if (!supportsTopLayerExit()) {
      targetDialog.setAttribute('data-closing', '');
      const animations = targetDialog.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((resolve) => setTimeout(resolve, 2000)),
        ]);
      }
      if (!targetDialog.hasAttribute('data-closing')) return;
      targetDialog.removeAttribute('data-closing');
    }
    targetDialog.close();
  };

  closeBtn.addEventListener('click', () => {
    closeTopLayer(dialog);
  });

  dialog.addEventListener('cancel', (event) => {
    if (!supportsTopLayerExit()) {
      event.preventDefault();
      closeTopLayer(dialog);
    }
  });

  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (e) => {
      pressedOutside = outside(e);
    });
    dialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && outside(e)) {
        closeTopLayer(dialog);
      }
      pressedOutside = false;
    });
  }

  for (const btn of zoomButtons) {
    btn.addEventListener('click', () => {
      const img = btn.querySelector('img');
      if (!img) return;
      const figure = btn.closest('figure');
      const figcaption = figure ? figure.querySelector('figcaption') : null;
      dialog.removeAttribute('data-closing');
      fullImg.src = img.currentSrc || img.src;
      fullImg.alt = img.alt || '';
      caption.textContent = figcaption ? figcaption.textContent.trim() : (img.alt || 'Screenshot preview');
      dialog.showModal();
    });
  }
})();

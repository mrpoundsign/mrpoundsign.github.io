(() => {
  const CHANNEL = 'mrpoundsign';
  const CACHE_KEY = 'mrpoundsign.twitchLive.v1';
  const CACHE_TTL_MS = 60 * 1000;
  const REQUEST_TIMEOUT_MS = 5000;

  const ctaLinks = document.querySelectorAll('[data-twitch-cta]');
  const streamPill = document.querySelector('[data-twitch-pill]');
  const streamStatus = document.querySelector('[data-twitch-status]');

  if (ctaLinks.length === 0 && !streamPill && !streamStatus) return;

  const createLiveDot = () => {
    const dot = document.createElement('span');
    dot.className = 'twitch-live-dot';
    dot.setAttribute('aria-hidden', 'true');
    return dot;
  };

  const applyLiveState = (state) => {
    if (!state || !state.live) return;

    const details = [state.game, state.title].filter(Boolean).join(' — ');
    const hoverTitle = details ? `LIVE on Twitch: ${details}` : 'LIVE on Twitch now!';

    for (const link of ctaLinks) {
      link.classList.add('btn-twitch-live');
      link.setAttribute('title', hoverTitle);
      const label = document.createElement('span');
      label.textContent = 'LIVE on Twitch';
      link.replaceChildren(createLiveDot(), label);
    }

    if (streamPill) {
      streamPill.classList.add('is-live');
      const textNode = document.createTextNode(' LIVE NOW // TWITCH.TV/MRPOUNDSIGN');
      streamPill.replaceChildren(createLiveDot(), textNode);
    }

    if (streamStatus && details) {
      streamStatus.textContent = details;
    }
  };

  const fetchWithTimeout = async (url, asJson) => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    try {
      const resp = await fetch(url, {
        signal: controller.signal,
        cache: 'no-store',
        credentials: 'omit',
      });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      return asJson ? await resp.json() : await resp.text();
    } finally {
      clearTimeout(timer);
    }
  };

  const readCache = () => {
    try {
      const raw = sessionStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed.ts !== 'number') return null;
      if (Date.now() - parsed.ts > CACHE_TTL_MS) return null;
      return parsed;
    } catch {
      return null;
    }
  };

  const writeCache = (state) => {
    try {
      sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ...state, ts: Date.now() }));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  };

  const checkLiveStatus = async () => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('live') === '1') {
      applyLiveState({
        live: true,
        title: 'Working on stream shizz.',
        game: 'Makers & Crafting',
      });
      return;
    }

    const cached = readCache();
    if (cached) {
      if (cached.live) applyLiveState(cached);
      return;
    }

    let result = { live: false, title: '', game: '' };

    try {
      const data = await fetchWithTimeout(
        `https://api.ivr.fi/v2/twitch/user?login=${encodeURIComponent(CHANNEL)}`,
        true
      );
      const user = Array.isArray(data) ? data[0] : null;
      if (user && user.stream) {
        result = {
          live: true,
          title: typeof user.stream.title === 'string' ? user.stream.title.trim() : '',
          game:
            user.stream.game && typeof user.stream.game.displayName === 'string'
              ? user.stream.game.displayName.trim()
              : '',
        };
      }
      writeCache(result);
      if (result.live) applyLiveState(result);
      return;
    } catch {
      // Fall back to decapi.me uptime check
    }

    try {
      const uptime = (
        await fetchWithTimeout(`https://decapi.me/twitch/uptime/${encodeURIComponent(CHANNEL)}`, false)
      ).trim();
      if (uptime && !/offline|not found|error/i.test(uptime)) {
        result = { live: true, title: '', game: '' };
      }
      writeCache(result);
      if (result.live) applyLiveState(result);
    } catch {
      // Fail silently back to default "Watch on Twitch" buttons
    }
  };

  checkLiveStatus();
})();

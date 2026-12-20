(() => {
  const side = location.pathname.split('/')[1];
  const originalFetch = window.fetch.bind(window);

  window.fetch = (input, options) => {
    if (typeof input === 'string') {
      const url = new URL(input, location.origin);
      if (url.origin === location.origin && /^\/api\/(guestbook|guests|rsvp)(\/|$)/.test(url.pathname)) {
        url.searchParams.set('side', side);
        return originalFetch(`/api/compat?${new URLSearchParams({ side, endpoint: url.pathname })}`, options);
      }
      if (url.origin === location.origin && url.pathname === '/api/download-qr') {
        return originalFetch('/qr.webp', options);
      }
    }
    return originalFetch(input, options);
  };

  if (!['nha-trai', 'nha-gai'].includes(side)) return;

  const isCoarsePointer = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  window.__snapshotOwnsMobileAutoScroll = isCoarsePointer;

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  const resetScrollPosition = () => window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  resetScrollPosition();
  window.addEventListener('pageshow', () => {
    resetScrollPosition();
    window.requestAnimationFrame(resetScrollPosition);
    window.setTimeout(resetScrollPosition, 80);
  });

  document.documentElement.classList.add('snapshot-booting');

  const style = document.createElement('style');
  style.textContent = `
    html.snapshot-booting,
    html.snapshot-booting body { overflow: hidden !important; }

    @media (hover: none) and (pointer: coarse) {
      html { scroll-behavior: auto !important; }
    }

    /* Chỉnh số % thứ hai để dịch vùng ảnh lên/xuống trong khung album. */
    img[src="/media/wedding/gallery-2.jpg"] { object-position: 50% 50% !important; }
    img[src="/media/wedding/gallery-5.jpg"] { object-position: 50% 30% !important; }

    #snapshot-passport-gate {
      position: fixed;
      inset: 0;
      z-index: 120;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      background: rgba(16, 23, 37, .78);
      -webkit-backdrop-filter: blur(5px);
      backdrop-filter: blur(5px);
      perspective: 1500px;
      opacity: 1;
      transition: opacity .7s ease;
    }

    #snapshot-passport-gate.is-opening {
      opacity: 0;
      pointer-events: none;
    }

    .snapshot-passport-cover {
      width: min(330px, 85vw);
      border-radius: 16px;
      padding: 16px;
      color: #eddfc0;
      background: linear-gradient(160deg, #24395d 0%, #182a46 55%, #111f36 100%);
      box-shadow: 0 34px 70px rgba(0, 0, 0, .55), inset 0 1px 0 rgba(255, 255, 255, .08);
      transform-origin: 6% 50%;
      transition: transform .85s cubic-bezier(.65, 0, .35, 1);
    }

    #snapshot-passport-gate.is-opening .snapshot-passport-cover {
      transform: rotateY(-115deg) translateX(-4%);
    }

    .snapshot-passport-inner {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 28px 20px 24px;
      border: 1.5px solid rgba(202, 164, 93, .9);
      border-radius: 10px;
      box-shadow: inset 0 0 0 5px rgba(202, 164, 93, .12);
      text-align: center;
    }

    .snapshot-passport-label,
    .snapshot-passport-subtitle,
    .snapshot-passport-open {
      font-family: var(--font-jetbrains), "JetBrains Mono", ui-monospace, monospace;
      text-transform: uppercase;
    }

    .snapshot-passport-label {
      color: #c8a961;
      font-size: 9px;
      letter-spacing: .34em;
    }

    .snapshot-passport-emblem {
      display: flex;
      width: 92px;
      height: 92px;
      align-items: center;
      justify-content: center;
      margin: 20px 0;
      border: 2px solid #caa45d;
      border-radius: 999px;
      background: #f5eee0;
      box-shadow: 0 0 0 6px rgba(202, 164, 93, .14);
    }

    .snapshot-passport-emblem img { width: 66px; height: auto; }

    .snapshot-passport-names {
      width: 100%;
      color: #eddfc0;
      font-family: var(--font-cormorant), "Cormorant Garamond", Georgia, serif;
      font-size: 26px;
      font-weight: 600;
      line-height: 1.15;
      white-space: nowrap;
    }

    .snapshot-passport-names .ampersand {
      color: #caa45d;
      font-family: var(--font-great-vibes), cursive;
      font-size: 25px;
      font-weight: 400;
    }

    .snapshot-passport-subtitle {
      margin-top: 8px;
      color: rgba(237, 223, 192, .55);
      font-size: 9px;
      letter-spacing: .28em;
    }

    .snapshot-passport-rule {
      width: 44px;
      height: 1px;
      margin: 20px 0;
      background: rgba(202, 164, 93, .5);
    }

    .snapshot-passport-prefix {
      color: rgba(237, 223, 192, .75);
      font-size: 11px;
      letter-spacing: .06em;
    }

    .snapshot-passport-guest {
      width: 100%;
      margin-top: 4px;
      color: #f0e3c6;
      font-family: var(--font-great-vibes), "Cormorant Garamond", cursive;
      font-size: 30px;
      line-height: 1.3;
      white-space: nowrap;
    }

    .snapshot-passport-open {
      display: inline-flex;
      min-height: 44px;
      align-items: center;
      gap: 8px;
      margin-top: 20px;
      padding: 12px 24px;
      border: 0;
      border-radius: 999px;
      background: #caa45d;
      color: #16263f;
      cursor: pointer;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: .2em;
      animation: snapshot-hint-float 2.4s ease-in-out infinite;
    }

    .snapshot-passport-open svg { width: 16px; height: 16px; }

    button[data-music-toggle][data-snapshot-playing="true"] span[aria-hidden] > span {
      animation: snapshot-music-bar .82s ease-in-out infinite alternate;
    }
    button[data-music-toggle][data-snapshot-playing="true"] span[aria-hidden] > span:nth-child(2) { animation-delay: -.58s; }
    button[data-music-toggle][data-snapshot-playing="true"] span[aria-hidden] > span:nth-child(3) { animation-delay: -.31s; }
    button[data-music-toggle][data-snapshot-playing="true"] span[aria-hidden] > span:nth-child(4) { animation-delay: -.72s; }

    #snapshot-hearts {
      position: fixed;
      inset: 0;
      z-index: 45;
      overflow: hidden;
      pointer-events: none;
    }

    .snapshot-heart {
      position: absolute;
      top: -40px;
      color: var(--heart-color, #b23f38);
      font-family: Georgia, serif;
      line-height: 1;
      opacity: 0;
      text-shadow: 0 2px 5px rgba(62, 46, 20, .18);
      animation: snapshot-heart-fall var(--heart-duration, 8s) linear forwards;
      will-change: transform, opacity;
    }

    #snapshot-dialog {
      position: fixed;
      inset: 0;
      z-index: 140;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 18px;
      background: rgba(16, 23, 37, .72);
      -webkit-backdrop-filter: blur(5px);
      backdrop-filter: blur(5px);
    }

    .snapshot-dialog-card {
      position: relative;
      width: min(390px, 100%);
      max-height: min(720px, calc(100dvh - 36px));
      overflow-y: auto;
      padding: 26px 22px 22px;
      border: 1px solid #d3c5a4;
      border-radius: 16px;
      background: #fdfaf2;
      box-shadow: 0 28px 70px rgba(16, 23, 37, .45);
      color: #1d3252;
    }

    .snapshot-dialog-close {
      position: absolute;
      top: 10px;
      right: 10px;
      width: 36px;
      height: 36px;
      border: 0;
      border-radius: 999px;
      background: transparent;
      color: #6f6753;
      cursor: pointer;
      font-size: 25px;
      line-height: 1;
    }

    .snapshot-dialog-kicker {
      color: #b23f38;
      font-family: var(--font-jetbrains), "JetBrains Mono", monospace;
      font-size: 9px;
      letter-spacing: .23em;
      text-align: center;
      text-transform: uppercase;
    }

    .snapshot-dialog-title {
      margin: 8px 28px 20px;
      font-family: var(--font-cormorant), "Cormorant Garamond", Georgia, serif;
      font-size: 29px;
      font-weight: 600;
      line-height: 1.15;
      text-align: center;
    }

    .snapshot-field { display: block; margin-top: 14px; }
    .snapshot-field span {
      display: block;
      margin-bottom: 6px;
      color: #6f6753;
      font-family: var(--font-jetbrains), "JetBrains Mono", monospace;
      font-size: 9px;
      letter-spacing: .14em;
      text-transform: uppercase;
    }
    .snapshot-field input,
    .snapshot-field textarea {
      width: 100%;
      box-sizing: border-box;
      border: 1px solid #d3c5a4;
      border-radius: 10px;
      outline: none;
      background: #fffdf6;
      color: #3d3728;
      font: 15px/1.5 var(--font-inter), Inter, sans-serif;
      transition: border-color .2s, box-shadow .2s;
    }
    .snapshot-field input { height: 46px; padding: 0 13px; }
    .snapshot-field textarea { min-height: 118px; padding: 11px 13px; resize: vertical; }
    .snapshot-field input:focus,
    .snapshot-field textarea:focus { border-color: #b28a44; box-shadow: 0 0 0 3px rgba(178, 138, 68, .14); }

    .snapshot-submit {
      width: 100%;
      min-height: 46px;
      margin-top: 18px;
      border: 0;
      border-radius: 999px;
      background: #1d3252;
      color: #f5eee0;
      cursor: pointer;
      font-family: var(--font-jetbrains), "JetBrains Mono", monospace;
      font-size: 10.5px;
      font-weight: 600;
      letter-spacing: .15em;
      text-transform: uppercase;
    }
    .snapshot-submit:disabled { cursor: wait; opacity: .65; }
    .snapshot-form-status { min-height: 22px; margin-top: 12px; color: #8a5147; font-size: 13px; text-align: center; }
    .snapshot-form-status.is-success { color: #456b4b; }

    .snapshot-qr-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
    .snapshot-qr-grid.is-single { grid-template-columns: minmax(0, 236px); justify-content: center; }
    .snapshot-qr-card {
      padding: 13px 10px;
      border: 1px solid #e6dcc4;
      border-radius: 12px;
      background: #fffdf6;
      text-align: center;
    }
    .snapshot-qr-grid.is-single .snapshot-qr-card {
      padding: 16px 15px 14px;
      box-shadow: 0 13px 28px rgba(62, 46, 20, .12);
    }
    .snapshot-qr-card img { display: block; width: 100%; aspect-ratio: 1; object-fit: contain; border-radius: 7px; }
    .snapshot-qr-role { margin-top: 9px; color: #b23f38; font: 8px var(--font-jetbrains), monospace; letter-spacing: .16em; text-transform: uppercase; }
    .snapshot-qr-name { margin-top: 4px; font: 600 18px var(--font-cormorant), Georgia, serif; }
    .snapshot-dialog-note { margin: 15px 3px 0; color: #6f6753; font-size: 13px; line-height: 1.55; text-align: center; }

    #snapshot-public-wishes { margin-top: 30px; }
    .snapshot-wishes-heading { display: flex; align-items: center; gap: 10px; }
    .snapshot-wishes-heading::before,
    .snapshot-wishes-heading::after { content: ""; height: 1px; flex: 1; background: #d3c5a4; }
    .snapshot-wishes-heading span {
      color: #b23f38;
      font-family: var(--font-jetbrains), "JetBrains Mono", monospace;
      font-size: 8.5px;
      letter-spacing: .19em;
      text-align: center;
      text-transform: uppercase;
    }
    .snapshot-wishes-side {
      width: fit-content;
      margin: 10px auto 18px;
      padding: 5px 11px;
      border: 1px dashed #b28a44;
      border-radius: 999px;
      color: #8a5147;
      font-family: var(--font-jetbrains), "JetBrains Mono", monospace;
      font-size: 7.5px;
      letter-spacing: .16em;
      text-transform: uppercase;
    }
    .snapshot-wishes-list { display: grid; gap: 14px; }
    .snapshot-wish-card {
      position: relative;
      min-height: 122px;
      overflow: hidden;
      padding: 18px 70px 17px 18px;
      border: 1px solid #e0d3b6;
      border-radius: 8px;
      background:
        linear-gradient(90deg, transparent 0 27px, rgba(178, 63, 56, .11) 27px 28px, transparent 28px),
        repeating-linear-gradient(0deg, #fffdf6 0 25px, rgba(29, 50, 82, .07) 25px 26px);
      box-shadow: 0 9px 20px rgba(62, 46, 20, .12);
      transform: rotate(var(--wish-rotate, 0deg));
    }
    .snapshot-wish-card:nth-child(even) { --wish-rotate: .35deg; }
    .snapshot-wish-card:nth-child(odd) { --wish-rotate: -.25deg; }
    .snapshot-wish-message {
      position: relative;
      z-index: 1;
      color: #4c4536;
      font-family: var(--font-cormorant), "Cormorant Garamond", Georgia, serif;
      font-size: 16px;
      font-style: italic;
      line-height: 1.55;
      overflow-wrap: anywhere;
      white-space: pre-wrap;
    }
    .snapshot-wish-message::before { content: "“"; margin-right: 2px; color: #b28a44; font-size: 24px; line-height: 0; }
    .snapshot-wish-message::after { content: "”"; margin-left: 2px; color: #b28a44; font-size: 24px; line-height: 0; }
    .snapshot-wish-author { margin-top: 10px; color: #1d3252; font: 600 11px var(--font-jetbrains), monospace; letter-spacing: .04em; }
    .snapshot-wish-date { margin-top: 3px; color: #8a8270; font: 7.5px var(--font-jetbrains), monospace; letter-spacing: .11em; text-transform: uppercase; }
    .snapshot-wish-stamp {
      position: absolute;
      top: 15px;
      right: 13px;
      display: flex;
      width: 43px;
      height: 51px;
      align-items: center;
      justify-content: center;
      border: 1.5px dashed #b28a44;
      background: rgba(245, 238, 224, .88);
      color: #b23f38;
      font: 700 7px var(--font-jetbrains), monospace;
      letter-spacing: .12em;
      text-align: center;
      text-transform: uppercase;
      transform: rotate(3deg);
    }
    .snapshot-wish-postmark {
      position: absolute;
      top: 48px;
      right: 45px;
      width: 48px;
      height: 48px;
      border: 1px dashed rgba(29, 50, 82, .3);
      border-radius: 999px;
      color: rgba(29, 50, 82, .42);
      font: 6px/48px var(--font-jetbrains), monospace;
      letter-spacing: .08em;
      text-align: center;
      text-transform: uppercase;
      transform: rotate(-12deg);
    }
    .snapshot-wishes-state {
      padding: 22px 16px;
      border: 1px dashed #d3c5a4;
      border-radius: 10px;
      color: #6f6753;
      font-family: var(--font-cormorant), "Cormorant Garamond", Georgia, serif;
      font-size: 15px;
      font-style: italic;
      line-height: 1.5;
      text-align: center;
    }
    .snapshot-wishes-more {
      display: block;
      min-height: 40px;
      margin: 17px auto 0;
      padding: 8px 18px;
      border: 1px solid #1d3252;
      border-radius: 999px;
      background: transparent;
      color: #1d3252;
      cursor: pointer;
      font: 600 9px var(--font-jetbrains), monospace;
      letter-spacing: .14em;
      text-transform: uppercase;
    }

    @keyframes snapshot-hint-float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-5px); }
    }
    @keyframes snapshot-music-bar {
      from { height: 4px; }
      to { height: 17px; }
    }
    @keyframes snapshot-heart-fall {
      0% { opacity: 0; transform: translate3d(0, -30px, 0) rotate(0deg); }
      10% { opacity: .72; }
      85% { opacity: .58; }
      100% { opacity: 0; transform: translate3d(var(--heart-drift, 25px), calc(100dvh + 80px), 0) rotate(var(--heart-spin, 180deg)); }
    }
    @media (prefers-reduced-motion: reduce) {
      .snapshot-passport-open,
      button[data-music-toggle] span[aria-hidden] > span { animation: none !important; }
    }
  `;
  document.head.append(style);

  const onReady = () => {
    resetScrollPosition();
    const main = document.querySelector('main');
    if (!main) {
      document.documentElement.classList.remove('snapshot-booting');
      return;
    }

    // Remove the trial purchase card and the tiled motdoi.com.vn watermark
    // that were captured with the original unpaid preview.
    [...document.querySelectorAll('button')]
      .filter((button) => button.textContent.includes('Thiệp chưa được thanh toán'))
      .forEach((button) => (button.closest('.fixed') || button.parentElement)?.remove());
    [...document.querySelectorAll('div[style*="background-image"]')]
      .filter((element) => element.style.backgroundImage.includes('motdoi.com.vn') && element.classList.contains('pointer-events-none'))
      .forEach((element) => element.remove());

    const heartsLayer = document.createElement('div');
    heartsLayer.id = 'snapshot-hearts';
    heartsLayer.setAttribute('aria-hidden', 'true');
    document.body.append(heartsLayer);
    const heartColors = ['#b23f38', '#c75f67', '#b28a44', '#d79aa0'];
    const dropHeart = () => {
      if (document.hidden || heartsLayer.childElementCount > 22) return;
      const heart = document.createElement('span');
      heart.className = 'snapshot-heart';
      heart.textContent = '♥';
      heart.style.left = `${3 + Math.random() * 94}%`;
      heart.style.fontSize = `${10 + Math.random() * 13}px`;
      heart.style.setProperty('--heart-color', heartColors[Math.floor(Math.random() * heartColors.length)]);
      heart.style.setProperty('--heart-duration', `${6.5 + Math.random() * 4}s`);
      heart.style.setProperty('--heart-drift', `${-55 + Math.random() * 110}px`);
      heart.style.setProperty('--heart-spin', `${-160 + Math.random() * 320}deg`);
      heartsLayer.append(heart);
      heart.addEventListener('animationend', () => heart.remove(), { once: true });
    };
    for (let index = 0; index < 7; index += 1) window.setTimeout(dropHeart, 350 * index);
    window.setInterval(dropHeart, 780);

    const countdownValues = [...document.querySelectorAll('#timeline .tabular-nums')].slice(0, 4);
    const weddingTime = new Date(side === 'nha-gai' ? '2026-12-27T13:00:00+07:00' : '2026-12-27T14:00:00+07:00');
    const updateCountdown = () => {
      const remaining = Math.max(0, weddingTime.getTime() - Date.now());
      const days = Math.floor(remaining / 86400000);
      const hours = Math.floor((remaining % 86400000) / 3600000);
      const minutes = Math.floor((remaining % 3600000) / 60000);
      const seconds = Math.floor((remaining % 60000) / 1000);
      [days, hours, minutes, seconds].forEach((value, index) => {
        if (countdownValues[index]) countdownValues[index].textContent = String(value).padStart(2, '0');
      });
    };
    updateCountdown();
    window.setInterval(updateCountdown, 1000);

    // The downloaded page contains the final server-rendered UI, but its
    // Framer Motion nodes remain at opacity:0 when Next hydration fails.
    const stuckMotionNodes = [...main.querySelectorAll('[style*="opacity: 0"]')]
      .filter((element) => element.style.opacity === '0');

    const reveal = (element) => {
      element.style.transition = 'opacity .6s ease, transform .6s cubic-bezier(.25,.4,.25,1), filter .6s ease';
      element.style.opacity = '1';
      element.style.transform = 'none';
      element.style.filter = 'none';
    };

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          reveal(entry.target);
          observer.unobserve(entry.target);
        }
      }, { rootMargin: '100px 0px', threshold: 0.04 });
      stuckMotionNodes.forEach((element) => observer.observe(element));
    } else {
      stuckMotionNodes.forEach(reveal);
    }

    const audio = document.createElement('audio');
    const skipSeconds = side === 'nha-gai' ? 7 : 19;
    audio.preload = 'auto';
    audio.volume = 0.3;
    audio.hidden = true;
    audio.dataset.snapshotMusic = side;
    document.body.append(audio);
    const audioSourceReady = fetch(`/media/${side}.mp3`)
      .then((response) => response.blob())
      .then((blob) => {
        audio.src = URL.createObjectURL(blob);
        audio.load();
      })
      .catch(() => {
        audio.src = `/media/${side}.mp3`;
      });

    let musicWasStarted = false;
    const musicButtons = () => [...document.querySelectorAll('button[data-music-toggle]')];
    const setMusicState = (playing) => {
      musicButtons().forEach((button) => {
        button.dataset.snapshotPlaying = String(playing);
        button.title = playing ? 'Tắt nhạc' : 'Bật nhạc';
        button.setAttribute('aria-label', playing ? 'Tắt nhạc' : 'Bật nhạc');
      });
    };

    const playMusic = async () => {
      try {
        if (!musicWasStarted) {
          await audioSourceReady;
          if (audio.readyState < 1) {
            await new Promise((resolve) => audio.addEventListener('loadedmetadata', resolve, { once: true }));
          }
          const targetTime = Math.min(skipSeconds, Number.isFinite(audio.duration) ? audio.duration : skipSeconds);
          if (Math.abs(audio.currentTime - targetTime) > 0.25) {
            await new Promise((resolve) => {
              let finished = false;
              const finish = () => {
                if (finished) return;
                finished = true;
                resolve();
              };
              audio.addEventListener('seeked', finish, { once: true });
              audio.currentTime = targetTime;
              window.setTimeout(finish, 800);
            });
          }
          musicWasStarted = true;
        }
        await audio.play();
        setMusicState(true);
        return true;
      } catch {
        setMusicState(false);
        return false;
      }
    };

    const toggleMusic = async (event) => {
      event.preventDefault();
      event.stopImmediatePropagation();
      if (audio.paused) await playMusic();
      else {
        audio.pause();
        setMusicState(false);
      }
    };

    musicButtons().forEach((button) => button.addEventListener('click', toggleMusic, true));
    audio.addEventListener('ended', () => {
      audio.currentTime = skipSeconds;
      void playMusic();
    });

    let scrollFrame = 0;
    let resumeTimer = 0;
    let scrolling = false;
    let lastFrame = 0;
    let mobileScrollPosition = 0;

    const stopAutoScroll = () => {
      scrolling = false;
      lastFrame = 0;
      cancelAnimationFrame(scrollFrame);
    };

    const autoScrollStep = (time) => {
      if (!scrolling) return;
      if (document.hidden || document.activeElement?.matches('input, textarea, select, [contenteditable="true"]')) {
        pauseAutoScroll();
        return;
      }
      if (!lastFrame) lastFrame = time;
      const elapsed = Math.min((time - lastFrame) / 1000, 0.1);
      lastFrame = time;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - innerHeight);
      let next;
      if (isCoarsePointer) {
        mobileScrollPosition += 60 * elapsed;
        next = Math.min(maxScroll, mobileScrollPosition);
        window.scrollTo(0, next);
      } else {
        next = Math.min(maxScroll, scrollY + 60 * elapsed);
        window.scrollTo({ top: next, behavior: 'instant' });
      }
      if (next < maxScroll - 2) scrollFrame = requestAnimationFrame(autoScrollStep);
      else stopAutoScroll();
    };

    const startAutoScroll = () => {
      clearTimeout(resumeTimer);
      if (scrolling || scrollY >= document.documentElement.scrollHeight - innerHeight - 2) return;
      scrolling = true;
      lastFrame = 0;
      mobileScrollPosition = scrollY;
      scrollFrame = requestAnimationFrame(autoScrollStep);
    };

    const pauseAutoScroll = () => {
      stopAutoScroll();
      clearTimeout(resumeTimer);
      resumeTimer = window.setTimeout(startAutoScroll, 3000);
    };

    for (const eventName of ['wheel', 'touchstart', 'touchmove', 'pointerdown']) {
      window.addEventListener(eventName, pauseAutoScroll, { passive: true });
    }
    window.addEventListener('keydown', (event) => {
      if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ', 'Spacebar'].includes(event.key)) {
        pauseAutoScroll();
      }
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopAutoScroll();
      else pauseAutoScroll();
    });

    const openDialog = ({ kicker, title, content, setup }) => {
      document.querySelector('#snapshot-dialog')?.remove();
      pauseAutoScroll();
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      const dialog = document.createElement('div');
      dialog.id = 'snapshot-dialog';
      dialog.setAttribute('role', 'dialog');
      dialog.setAttribute('aria-modal', 'true');
      dialog.setAttribute('aria-label', title);
      dialog.innerHTML = `
        <div class="snapshot-dialog-card">
          <button type="button" class="snapshot-dialog-close" aria-label="Đóng">×</button>
          <div class="snapshot-dialog-kicker">${kicker}</div>
          <h2 class="snapshot-dialog-title">${title}</h2>
          <div class="snapshot-dialog-content">${content}</div>
        </div>`;
      const close = () => {
        dialog.remove();
        document.body.style.overflow = previousOverflow;
        pauseAutoScroll();
      };
      dialog.querySelector('.snapshot-dialog-close').addEventListener('click', close);
      dialog.addEventListener('click', (event) => {
        if (event.target === dialog) close();
      });
      const onEscape = (event) => {
        if (event.key !== 'Escape') return;
        document.removeEventListener('keydown', onEscape);
        close();
      };
      document.addEventListener('keydown', onEscape);
      document.body.append(dialog);
      setup?.(dialog, close);
      window.setTimeout(() => dialog.querySelector('input, textarea, button')?.focus(), 0);
      return dialog;
    };

    const guestbookSection = document.querySelector('#guestbook section');
    const publicWishes = document.createElement('div');
    publicWishes.id = 'snapshot-public-wishes';
    publicWishes.dataset.side = side;
    publicWishes.innerHTML = `
      <div class="snapshot-wishes-heading"><span>Những bưu thiếp đã nhận</span></div>
      <div class="snapshot-wishes-side">${side === 'nha-trai' ? 'Nhà trai · Văn Tuyển' : 'Nhà gái · Hoàng Hoài'}</div>
      <div class="snapshot-wishes-list"><div class="snapshot-wishes-state">Đang nhận bưu thiếp...</div></div>`;
    guestbookSection?.append(publicWishes);

    let wishesVisible = 4;
    let wishesData = [];
    const formatWishDate = (value) => {
      const date = new Date(value);
      if (Number.isNaN(date.getTime())) return '';
      return new Intl.DateTimeFormat('vi-VN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        timeZone: 'Asia/Ho_Chi_Minh'
      }).format(date);
    };
    const renderPublicWishes = () => {
      const list = publicWishes.querySelector('.snapshot-wishes-list');
      list.replaceChildren();
      if (!wishesData.length) {
        const empty = document.createElement('div');
        empty.className = 'snapshot-wishes-state';
        empty.textContent = 'Chưa có bưu thiếp nào. Hãy là người đầu tiên gửi lời chúc.';
        list.append(empty);
        publicWishes.querySelector('.snapshot-wishes-more')?.remove();
        return;
      }
      wishesData.slice(0, wishesVisible).forEach((wish) => {
        const card = document.createElement('article');
        card.className = 'snapshot-wish-card';
        const message = document.createElement('div');
        message.className = 'snapshot-wish-message';
        message.textContent = wish.message || '';
        const author = document.createElement('div');
        author.className = 'snapshot-wish-author';
        author.textContent = `— ${wish.name || 'Khách mời'}`;
        const date = document.createElement('div');
        date.className = 'snapshot-wish-date';
        date.textContent = formatWishDate(wish.createdAt || wish.timestamp);
        const stamp = document.createElement('div');
        stamp.className = 'snapshot-wish-stamp';
        stamp.textContent = side === 'nha-trai' ? 'VNM\nGROOM' : 'VNM\nBRIDE';
        stamp.style.whiteSpace = 'pre-line';
        const postmark = document.createElement('div');
        postmark.className = 'snapshot-wish-postmark';
        postmark.textContent = 'Một Đời';
        card.append(message, author, date, stamp, postmark);
        list.append(card);
      });
      let more = publicWishes.querySelector('.snapshot-wishes-more');
      if (wishesData.length > wishesVisible) {
        if (!more) {
          more = document.createElement('button');
          more.type = 'button';
          more.className = 'snapshot-wishes-more';
          more.addEventListener('click', () => {
            wishesVisible += 4;
            renderPublicWishes();
          });
          publicWishes.append(more);
        }
        more.textContent = `Xem thêm ${wishesData.length - wishesVisible} lời chúc`;
      } else {
        more?.remove();
      }
    };
    const refreshPublicWishes = async () => {
      try {
        const response = await fetch('/api/guestbook');
        if (!response.ok) throw new Error('load failed');
        wishesData = await response.json();
        renderPublicWishes();
      } catch {
        const list = publicWishes.querySelector('.snapshot-wishes-list');
        list.innerHTML = '<div class="snapshot-wishes-state">Chưa tải được lời chúc. Vui lòng thử lại sau.</div>';
      }
    };
    void refreshPublicWishes();

    const guestbookButton = [...document.querySelectorAll('#guestbook button')]
      .find((button) => button.textContent.toLowerCase().includes('gửi lời chúc'));
    guestbookButton?.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopImmediatePropagation();
      openDialog({
        kicker: 'Bưu thiếp lời chúc',
        title: 'Gửi lời chúc đến cô dâu & chú rể',
        content: `
          <form id="snapshot-guestbook-form">
            <label class="snapshot-field"><span>Tên của bạn</span><input name="name" maxlength="100" required placeholder="Nhập tên của bạn"></label>
            <label class="snapshot-field"><span>Lời chúc</span><textarea name="message" maxlength="2000" required placeholder="Viết lời chúc tới cô dâu và chú rể..."></textarea></label>
            <button class="snapshot-submit" type="submit">Gửi bưu thiếp</button>
            <div class="snapshot-form-status" aria-live="polite"></div>
          </form>`,
        setup: (dialog) => {
          const form = dialog.querySelector('form');
          const submit = form.querySelector('[type="submit"]');
          const status = form.querySelector('.snapshot-form-status');
          form.addEventListener('submit', async (submitEvent) => {
            submitEvent.preventDefault();
            submit.disabled = true;
            status.className = 'snapshot-form-status';
            status.textContent = 'Đang gửi lời chúc...';
            const values = new FormData(form);
            try {
              const response = await fetch('/api/guestbook', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name: values.get('name'), message: values.get('message') })
              });
              if (!response.ok) throw new Error('send failed');
              form.reset();
              status.className = 'snapshot-form-status is-success';
              status.textContent = 'Đã gửi lời chúc thành công. Cảm ơn bạn!';
              submit.textContent = 'Đã gửi';
              wishesVisible = Math.max(wishesVisible, 4);
              await refreshPublicWishes();
            } catch {
              status.textContent = 'Chưa gửi được lời chúc. Vui lòng thử lại.';
              submit.disabled = false;
            }
          });
        }
      });
    }, true);

    const rsvpButtons = [...document.querySelectorAll('#rsvp button')];
    const openRsvp = (attended) => {
      openDialog({
        kicker: 'Check-in / RSVP',
        title: attended ? 'Xác nhận tham dự' : 'Gửi lời hồi âm',
        content: `
          <form id="snapshot-rsvp-form">
            <label class="snapshot-field"><span>Tên khách mời</span><input name="name" maxlength="100" required placeholder="Nhập tên của bạn"></label>
            ${attended ? '<label class="snapshot-field"><span>Số người tham dự</span><input name="count" type="number" min="1" max="100" value="1" required></label>' : ''}
            <button class="snapshot-submit" type="submit">${attended ? 'Xác nhận tham dự' : 'Xác nhận không tham dự'}</button>
            <div class="snapshot-form-status" aria-live="polite"></div>
          </form>`,
        setup: (dialog) => {
          const form = dialog.querySelector('form');
          const submit = form.querySelector('[type="submit"]');
          const status = form.querySelector('.snapshot-form-status');
          form.addEventListener('submit', async (submitEvent) => {
            submitEvent.preventDefault();
            submit.disabled = true;
            status.className = 'snapshot-form-status';
            status.textContent = 'Đang gửi xác nhận...';
            const values = new FormData(form);
            try {
              const guestResponse = await fetch('/api/guests/self-register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name: values.get('name') })
              });
              if (!guestResponse.ok) throw new Error('guest failed');
              const guest = await guestResponse.json();
              const rsvpResponse = await fetch('/api/rsvp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  guestId: guest.id,
                  attended,
                  attendanceCount: attended ? Number(values.get('count') || 1) : 0
                })
              });
              if (!rsvpResponse.ok) throw new Error('rsvp failed');
              status.className = 'snapshot-form-status is-success';
              status.textContent = attended
                ? 'Check-in thành công! Hẹn gặp bạn tại lễ cưới.'
                : 'Đã ghi nhận lời hồi âm. Cảm ơn bạn đã phản hồi.';
              submit.textContent = 'Đã xác nhận';
            } catch {
              status.textContent = 'Chưa gửi được xác nhận. Vui lòng thử lại.';
              submit.disabled = false;
            }
          });
        }
      });
    };

    rsvpButtons.forEach((button) => {
      const attended = button.textContent.toLowerCase().includes('sẽ tham dự');
      button.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopImmediatePropagation();
        openRsvp(attended);
      }, true);
    });

    const giftButton = document.querySelector('#wedding-gift button[aria-label*="Mở hộp mừng cưới"]');
    giftButton?.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopImmediatePropagation();
      const giftRecipient = side === 'nha-trai'
        ? {
            title: 'Mừng cưới chú rể',
            image: '/media/wedding/groom-qr.png',
            alt: 'Mã QR mừng cưới chú rể Văn Tuyển',
            role: 'Chú rể',
            name: 'Văn Tuyển'
          }
        : {
            title: 'Mừng cưới cô dâu',
            image: '/media/wedding/bride-qr.png',
            alt: 'Mã QR mừng cưới cô dâu Hoàng Hoài',
            role: 'Cô dâu',
            name: 'Hoàng Hoài'
          };
      openDialog({
        kicker: 'Quỹ trăng mật',
        title: giftRecipient.title,
        content: `
          <div class="snapshot-qr-grid is-single">
            <div class="snapshot-qr-card">
              <img src="${giftRecipient.image}" alt="${giftRecipient.alt}">
              <div class="snapshot-qr-role">${giftRecipient.role}</div>
              <div class="snapshot-qr-name">${giftRecipient.name}</div>
            </div>
          </div>
          <p class="snapshot-dialog-note">Sự hiện diện của bạn là món quà quý giá nhất đối với chúng tôi. Xin trân trọng cảm ơn tình cảm của bạn.</p>`
      });
    }, true);

    const homeTitle = document.querySelector('#home h1')?.textContent?.replace(/\s+/g, ' ').trim() ||
      (side === 'nha-gai' ? 'Hoàng Hoài & Văn Tuyển' : 'Văn Tuyển & Hoàng Hoài');
    const [firstName, secondName] = homeTitle.split('&').map((name) => name.trim());
    const gate = document.createElement('div');
    gate.id = 'snapshot-passport-gate';
    gate.setAttribute('role', 'dialog');
    gate.setAttribute('aria-modal', 'true');
    gate.setAttribute('aria-label', 'Mở thiệp cưới');
    gate.innerHTML = `
      <div class="snapshot-passport-cover">
        <div class="snapshot-passport-inner">
          <div class="snapshot-passport-label">Hộ chiếu · Passport</div>
          <div class="snapshot-passport-emblem"><img src="/${side}/assets/compass.png" alt=""></div>
          <div class="snapshot-passport-names"><span>${firstName}</span><span class="ampersand"> &amp; </span><span>${secondName}</span></div>
          <div class="snapshot-passport-subtitle">Hành trình một đời</div>
          <div class="snapshot-passport-rule"></div>
          <div class="snapshot-passport-prefix">Trân trọng kính mời</div>
          <div class="snapshot-passport-guest">Quý vị &amp; Gia đình</div>
          <button class="snapshot-passport-open" type="button">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"></path></svg>
            Mở thiệp mời
          </button>
        </div>
      </div>`;

    document.body.append(gate);
    gate.querySelector('button').addEventListener('click', () => {
      resetScrollPosition();
      gate.classList.add('is-opening');
      void playMusic();
      window.setTimeout(() => {
        resetScrollPosition();
        gate.remove();
        document.documentElement.classList.remove('snapshot-booting');
        window.setTimeout(startAutoScroll, 1500);
      }, 840);
    }, { once: true });
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', onReady, { once: true });
  else onReady();
})();

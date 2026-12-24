(() => {
  const opening = document.getElementById('opening');
  const envelope = document.getElementById('openEnvelope');
  const waxSeal = document.getElementById('waxSeal');
  const instruction = document.getElementById('openInstruction');
  const invitation = document.getElementById('invitation');
  const music = document.getElementById('weddingMusic');
  const musicToggle = document.getElementById('musicToggle');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let opened = false;
  let openingTimer;

  function safeSessionGet(key) {
    try { return sessionStorage.getItem(key); } catch (_) { return null; }
  }

  function safeSessionSet(key, value) {
    try { sessionStorage.setItem(key, value); } catch (_) {}
  }

  function safeLocalGet(key) {
    try { return localStorage.getItem(key); } catch (_) { return null; }
  }

  function safeLocalSet(key, value) {
    try { localStorage.setItem(key, value); } catch (_) {}
  }

  function updateMusicButton(isPlaying) {
    musicToggle.classList.toggle('is-playing', isPlaying);
    musicToggle.setAttribute('aria-pressed', String(isPlaying));
    musicToggle.setAttribute('aria-label', isPlaying ? 'Turn music off' : 'Turn music on');
  }

  async function playMusic() {
    try {
      music.volume = 0.35;
      await music.play();
      updateMusicButton(true);
    } catch (_) {
      updateMusicButton(false);
    }
  }

  function fadeMusicIn() {
    music.volume = 0.35;

    const playback = music.play();
    if (playback && typeof playback.then === 'function') {
      playback.then(() => {
        updateMusicButton(true);
        const target = 0.35;
        music.volume = target;
        const start = performance.now();
        const duration = reducedMotion ? 1 : 900;
        function step(now) {
          const progress = Math.min((now - start) / duration, 1);
          music.volume = target * progress;
          if (progress < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      }).catch(() => updateMusicButton(false));
    } else {
      updateMusicButton(!music.paused);
    }
  }

  function revealInvitation() {
    if (opened) return;
    opened = true;
    envelope.classList.add('is-open');

    safeSessionSet('reception-music', 'on');
    fadeMusicIn();

    openingTimer = window.setTimeout(() => {
      invitation.classList.add('is-visible');
      invitation.setAttribute('aria-hidden', 'false');
      musicToggle.hidden = false;
      document.body.style.overflow = '';

      const map = document.querySelector('.map-wrap iframe');
      if (map && map.dataset.src) {
        map.src = map.dataset.src;
        delete map.dataset.src;
      }

      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    }, reducedMotion ? 120 : 320);

    if (reducedMotion) {
      opening.classList.add('is-opening');
    } else {
      window.setTimeout(() => opening.classList.add('is-opening'), 620);
    }
  }

  document.body.style.overflow = 'hidden';
  waxSeal.addEventListener('click', revealInvitation);
  instruction.addEventListener('click', revealInvitation);

  musicToggle.addEventListener('click', () => {
    if (music.paused) {
      safeSessionSet('reception-music', 'on');
      fadeMusicIn();
    } else {
      music.pause();
      safeSessionSet('reception-music', 'off');
      updateMusicButton(false);
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (!opened) return;
    if (document.hidden) {
      if (!music.paused) music.pause();
    } else if (safeSessionGet('reception-music') !== 'off') {
      playMusic();
    }
  });

  const params = new URLSearchParams(window.location.search);
  const rawGuest = params.get('guest');
  const guestName = rawGuest
    ? rawGuest.replace(/\s+/g, ' ').replace(/[<>]/g, '').trim().slice(0, 50)
    : '';

  if (guestName) {
    const guestGreeting = document.getElementById('guestGreeting');
    guestGreeting.textContent = `We are delighted to welcome ${guestName}.`;
    guestGreeting.hidden = false;
  }

  const rsvpConfirmation = document.getElementById('rsvpConfirmation');
  const previousChoice = safeLocalGet('reception-rsvp');
  if (previousChoice === 'accept' || previousChoice === 'decline') {
    rsvpConfirmation.textContent = previousChoice === 'accept'
      ? 'Your previous response: Joyfully Accept.'
      : 'Your previous response: Regretfully Decline.';
    rsvpConfirmation.hidden = false;
  }

  document.querySelectorAll('[data-rsvp]').forEach((button) => {
    button.addEventListener('click', () => {
      const choice = button.dataset.rsvp;
      safeLocalSet('reception-rsvp', choice);

      rsvpConfirmation.textContent = choice === 'accept'
        ? 'Response saved: Joyfully Accept.'
        : 'Response saved: Regretfully Decline.';
      rsvpConfirmation.hidden = false;

      const greeting = guestName ? `Assalamu Alaikum ${guestName}!` : 'Assalamu Alaikum!';
      const message = choice === 'accept'
        ? `${greeting} I am delighted to accept the invitation to Hojaifa & Mohsina's Wedding Reception on 29th January, 2027. Looking forward to celebrating with you!`
        : `${greeting} Thank you so much for inviting me to Hojaifa & Mohsina's Wedding Reception. Unfortunately, I will not be able to attend. Sending my heartfelt wishes and duas!`;

      const whatsappUrl = `https://wa.me/8801790005324?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    });
  });

  const eventTime = new Date('2027-01-29T13:00:00+06:00').getTime();
  const countdown = document.getElementById('countdown');
  const complete = document.getElementById('countdownComplete');

  function updateCountdown() {
    const remaining = eventTime - Date.now();
    if (remaining <= 0) {
      countdown.hidden = true;
      complete.hidden = false;
      return;
    }

    const totalSeconds = Math.floor(remaining / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
  }

  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  const revealItems = document.querySelectorAll('.reveal-item, .countdown-section > *, .countdown div, .venue > *, .venue-details, .venue-actions, .map-wrap, .guest-note > *, .guest-grid article, .swatches div, .greetings > *, .greeting-list p, .rsvp > *, .rsvp-actions, .contact-block, .closing > *');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    revealItems.forEach((item, index) => {
      item.classList.add('reveal-item');
      item.style.setProperty('--reveal-delay', `${Math.min(index % 5, 4) * 70}ms`);
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  const mapFrame = document.querySelector('.map-wrap iframe');
  if ('IntersectionObserver' in window && mapFrame) {
    const mapObserver = new IntersectionObserver((entries, observer) => {
      if (entries[0].isIntersecting && mapFrame.dataset.src) {
        mapFrame.src = mapFrame.dataset.src;
        delete mapFrame.dataset.src;
        observer.disconnect();
      }
    }, { rootMargin: '300px' });
    mapObserver.observe(mapFrame);
  }
})();

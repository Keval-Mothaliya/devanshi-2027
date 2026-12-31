(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const moveTo = (selector) => {
    const target = document.querySelector(selector);
    if (target) target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
  };

  document.querySelectorAll('[data-go]').forEach((button) => button.addEventListener('click', () => {
    if (button.classList.contains('enter-button') && !reducedMotion) {
      const veil = document.createElement('div');
      veil.className = 'chapter-veil';
      veil.setAttribute('aria-hidden', 'true');
      document.body.append(veil);
      requestAnimationFrame(() => veil.classList.add('show'));
      window.setTimeout(() => {
        moveTo(button.dataset.go);
        window.setTimeout(() => veil.remove(), 720);
      }, 420);
    } else moveTo(button.dataset.go);
  }));

  const progress = document.getElementById('progress-bar');
  let ticking = false;
  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = `${max > 0 ? (scrollY / max) * 100 : 0}%`;
    ticking = false;
  };
  addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(updateProgress); ticking = true; }
  }, { passive: true });
  updateProgress();

  const pastaButton = document.getElementById('pasta-button');
  const pastaResult = document.getElementById('pasta-result');
  pastaButton.addEventListener('click', () => {
    pastaResult.textContent = 'Your pasta era is officially protected for 2027. 🍝';
    pastaButton.textContent = 'PRIVILEGES ACTIVATED ✓';
    if (!reducedMotion) {
      const card = pastaButton.closest('.pasta');
      card.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(-1deg) scale(1.015)' }, { transform: 'rotate(0deg)' }], { duration: 520, easing: 'ease-out' });
    }
  });

  const wishes = [
    'A passport full of stamps and a heart full of memories.',
    'The independence you have been working towards is getting closer.',
    'A beach sunset that makes you forget your phone exists.',
    'Unexpected happiness and perfectly planned adventures.',
    'Unlimited pasta and absolutely zero food guilt.',
    'A year full of confidence, courage, and self-love.',
    'A spiritual journey that brings peace to your soul.',
    'A mountain view worth every single step.',
    'A new version of yourself that you are incredibly proud of.',
    'A little more luxury, a lot more laughter, and endless beautiful memories.',
    'One spontaneous yes that turns into your favourite story.',
    'More freedom, more fresh air, and more days that feel like you.'
  ];
  const revealButton = document.getElementById('reveal-wish');
  const wishText = document.getElementById('wish-text');
  const revealCard = document.getElementById('wish-reveal');
  let lastWish = -1;
  revealButton.addEventListener('click', () => {
    let next = Math.floor(Math.random() * wishes.length);
    if (wishes.length > 1) while (next === lastWish) next = Math.floor(Math.random() * wishes.length);
    lastWish = next;
    wishText.textContent = wishes[next];
    revealCard.classList.remove('pulse');
    requestAnimationFrame(() => revealCard.classList.add('pulse'));
  });

  const envelope = document.getElementById('envelope');
  const openLetter = document.getElementById('open-letter');
  const letterHint = document.getElementById('letter-hint');
  openLetter.addEventListener('click', () => {
    const isOpen = envelope.classList.toggle('open');
    openLetter.setAttribute('aria-label', isOpen ? 'Letter opened' : 'Open your letter');
    letterHint.textContent = isOpen ? 'a little reminder, whenever you need one ♡' : 'tap to open, keep forever';
  });

  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightbox-image');
  const lightboxCaption = document.getElementById('lightbox-caption');
  document.querySelectorAll('.gallery-shot').forEach((shot) => shot.addEventListener('click', () => {
    lightboxImage.src = shot.dataset.image;
    lightboxImage.alt = shot.querySelector('img').alt;
    lightboxCaption.textContent = shot.dataset.caption;
    lightbox.showModal();
  }));
  lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', (event) => { if (event.target === lightbox) lightbox.close(); });
  addEventListener('keydown', (event) => { if (event.key === 'Escape' && lightbox.open) lightbox.close(); });
})();

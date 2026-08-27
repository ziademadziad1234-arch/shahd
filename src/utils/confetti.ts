import confetti from 'canvas-confetti';

export const triggerConfetti = (customOptions?: confetti.Options) => {
  const defaults: confetti.Options = {
    spread: 70,
    startVelocity: 45,
    origin: { y: 0.65 },
    colors: ['#D4AF37', '#E5D3B3', '#C5A880', '#8D5B4C', '#F4E8C1', '#FFFFFF'],
    disableForReducedMotion: true,
  };

  try {
    confetti({
      ...defaults,
      ...customOptions,
    });
  } catch {
    // Fallback gracefully
  }
};

export const triggerCelebrationFireworks = () => {
  const end = Date.now() + 2.5 * 1000;
  const colors = ['#D4AF37', '#E6C687', '#C48B71', '#ECD9C6', '#F5ECE1', '#FFFFFF'];

  (function frame() {
    confetti({
      particleCount: 4,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.7 },
      colors: colors,
    });
    confetti({
      particleCount: 4,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.7 },
      colors: colors,
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
};

export const triggerGentleSparkles = () => {
  confetti({
    particleCount: 35,
    spread: 100,
    origin: { y: 0.4 },
    ticks: 200,
    gravity: 0.6,
    scalar: 0.8,
    colors: ['#E8D8C8', '#D4AF37', '#FAF7F2', '#D9B48F'],
  });
};

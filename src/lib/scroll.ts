// src/lib/scroll.ts

import Lenis from 'lenis';

let lenis: Lenis | null = null;

export const initSmoothScroll = (): void => {
  if (lenis) return;

  lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });

  const raf = (time: number) => {
    lenis?.raf(time);
    requestAnimationFrame(raf);
  };

  requestAnimationFrame(raf);
};

export const scrollTo = (href: string, callback?: () => void): void => {
  if (!lenis) initSmoothScroll();

  const targetId = href.replace('#', '');
  const target = document.getElementById(targetId);

  if (!target || !lenis) return;

  lenis.scrollTo(target, {
    onComplete: () => {
      callback?.();
    },
  });
};


export const stopScroll = (): void => {
  lenis?.stop();
};

export const startScroll = (): void => {
  lenis?.start();
};

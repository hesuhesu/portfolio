import { useEffect } from 'react';
import confetti from 'canvas-confetti';

const CONFETTI_COLORS = ['#3d72ff', '#9eb9ff', '#ff725b', '#ffffff'];
const DURATION_MS = 2000;

/** 기록 완료 화면 진입 confetti — ListenRecPublish6와 동일 */
export function useListeningRecordCompleteConfetti(enabled = true) {
  useEffect(() => {
    if (!enabled) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const end = Date.now() + DURATION_MS;

    confetti({
      particleCount: 140,
      spread: 80,
      startVelocity: 45,
      origin: { y: 0.6 },
      colors: CONFETTI_COLORS,
    });

    let rafId: number;
    const rain = () => {
      confetti({
        particleCount: 4,
        angle: 90,
        spread: 80,
        startVelocity: 25,
        gravity: 0.9,
        ticks: 300,
        origin: { x: Math.random(), y: -0.1 },
        colors: CONFETTI_COLORS,
      });
      if (Date.now() < end) {
        rafId = requestAnimationFrame(rain);
      }
    };
    rafId = requestAnimationFrame(rain);

    return () => cancelAnimationFrame(rafId);
  }, [enabled]);
}

import { useEffect } from 'react';
import Lenis from 'lenis';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger.js';
import 'lenis/dist/lenis.css';

/** One document scroll owner, shared by native timelines and existing GSAP pins. */
export default function useSmoothScroll() {
  useEffect(() => {
    const scroll = new Lenis({
      autoRaf: true,
      duration: 1.35,
      easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.82,
      syncTouch: false,
      anchors: { duration: 0.9 },
      stopInertiaOnNavigate: true,
      respectReducedMotion: true,
    });
    const update = () => ScrollTrigger.update();
    const resize = () => scroll.resize();
    scroll.on('scroll', update);
    ScrollTrigger.addEventListener('refresh', resize);

    const onNavigationKey = (event: KeyboardEvent) => {
      if (scroll.isScrolling !== 'smooth' || event.ctrlKey || event.metaKey || event.altKey) return;
      if (!['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) return;
      if (event.target instanceof Element && event.target.closest('input, textarea, select, [contenteditable="true"]')) return;
      // Stop wheel inertia without preventing native keyboard navigation.
      scroll.stop();
      scroll.start();
    };
    window.addEventListener('keydown', onNavigationKey, { passive: true });
    return () => {
      window.removeEventListener('keydown', onNavigationKey);
      ScrollTrigger.removeEventListener('refresh', resize);
      scroll.off('scroll', update);
      scroll.destroy();
    };
  }, []);
}

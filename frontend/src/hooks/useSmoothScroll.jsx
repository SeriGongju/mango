import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger.js";
import "lenis/dist/lenis.css";

export default function useSmoothScroll() {
  const scrollControl = useRef({ instance: null, beforeWheel: null, onWheel: null });

  useEffect(() => {
    const control = scrollControl.current;
    const scroll = new Lenis({
      autoRaf: true,
      duration: 1.05,
      easing: (t) => 1 - (1 - t) ** 3,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      syncTouch: false,
      anchors: { duration: 0.9 },
      stopInertiaOnNavigate: true,
      respectReducedMotion: true,
      virtualScroll: (data) => {
        if (data.event.type === "wheel") {
          if (control.beforeWheel?.(data) === false) return false;
          return control.onWheel?.(data);
        }
      },
    });
    control.instance = scroll;

    const update = () => ScrollTrigger.update();
    const resize = () => scroll.resize();

    scroll.on("scroll", update);
    ScrollTrigger.addEventListener("refresh", resize);

    const onNavigationKey = (event) => {
      if (
        event.defaultPrevented ||
        scroll.isScrolling !== "smooth" ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey
      ) {
        return;
      }

      if (
        !["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "]
          .includes(event.key)
      ) {
        return;
      }

      if (
        event.target instanceof Element &&
        event.target.closest('input, textarea, select, [contenteditable="true"]')
      ) {
        return;
      }

      scroll.stop();
      scroll.start();
    };

    window.addEventListener("keydown", onNavigationKey, { passive: true });

    return () => {
      window.removeEventListener("keydown", onNavigationKey);
      ScrollTrigger.removeEventListener("refresh", resize);
      scroll.off("scroll", update);
      scroll.destroy();
      control.instance = null;
    };
  }, []);

  return scrollControl;
}

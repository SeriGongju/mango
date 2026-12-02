import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger.js";
import "./HeroSection.css";

gsap.registerPlugin(ScrollTrigger);

const desktopMotion =
  "(min-width: 768px) and (prefers-reduced-motion: no-preference)";

export default function HeroSection() {
  const heroRef = useRef(null);
  const stageRef = useRef(null);
  const carRef = useRef(null);
  const introRef = useRef(null);
  const wordsRef = useRef(null);

  useLayoutEffect(() => {
    const hero = heroRef.current;
    const headerRows = [
      document.querySelector(".site-header"),
      document.querySelector(".site-header__navigation"),
    ].filter(Boolean);

    if (!headerRows.length) return;

    let headerHeight = -1;

    function updateHeaderHeight() {
      const nextHeight = headerRows.reduce(
        (total, row) => total + row.getBoundingClientRect().height,
        0,
      );

      if (nextHeight === headerHeight) return;

      headerHeight = nextHeight;
      hero.style.setProperty("--hero-header-height", `${headerHeight}px`);
      ScrollTrigger.refresh();
    }

    updateHeaderHeight();

    const observer = new ResizeObserver(updateHeaderHeight);
    headerRows.forEach((row) => observer.observe(row));

    return () => {
      observer.disconnect();
      hero.style.removeProperty("--hero-header-height");
    };
  }, []);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();

    media.add(desktopMotion, () => {
      const hero = heroRef.current;
      const stage = stageRef.current;
      const car = carRef.current;
      const intro = introRef.current;
      const words = wordsRef.current;
      const body = car.querySelector(".mango-hero__car-body");
      const shadow = car.querySelector(".mango-hero__car-shadow");
      const trail = car.querySelector(".mango-hero__car-trail");
      const introLines = intro.querySelectorAll("h1, p");
      const guide = stage.querySelector(".mango-hero__guide");

      const motion = { pullback: 0, pass: 0, return: 0 };
      let geometry;

      gsap.set(car, { x: 0 });
      gsap.set(words, { clipPath: "inset(0 0 0 0)" });
      gsap.set(intro, { clipPath: "inset(0 0 0 100%)" });
      gsap.set(body, { transformOrigin: "65% 50%" });
      gsap.set(shadow, { x: 12, y: 16, opacity: 0.16 });
      gsap.set(trail, { opacity: 0, scaleX: 0.25, transformOrigin: "left center" });
      gsap.set(introLines, { y: 14, opacity: 0 });

      const setCarX = gsap.quickSetter(car, "x", "px");
      const setWordsClip = gsap.quickSetter(words, "clipPath");
      const setIntroClip = gsap.quickSetter(intro, "clipPath");

      function measureScene() {
        geometry = {
          stageWidth: stage.clientWidth,
          carLeft: car.offsetLeft,
          carWidth: car.offsetWidth,
          wordsWidth: words.offsetWidth,
          wordsRight: words.offsetLeft + words.offsetWidth,
          introWidth: intro.offsetWidth,
          introLeft: intro.offsetLeft,
        };
      }

      function renderScene() {
        const {
          stageWidth, carLeft, carWidth,
          wordsWidth, wordsRight, introWidth, introLeft,
        } = geometry;

        if (motion.pass < 1) {
          const peekWidth = gsap.utils.clamp(120, 250, carWidth * 0.36);
          const startFront = stageWidth - peekWidth;
          const travel = startFront + carWidth;
          const carFront = startFront + motion.pullback - travel * motion.pass;

          const eraseEdge = carFront + carWidth * 0.22;
          const revealEdge = carFront + carWidth * 0.92;

          const erasedWidth = gsap.utils.clamp(
            0,
            wordsWidth,
            wordsRight - eraseEdge,
          );

          const hiddenIntroWidth = gsap.utils.clamp(
            0,
            introWidth,
            revealEdge - introLeft,
          );

          setCarX(carFront - carLeft);
          setWordsClip(`inset(0 ${erasedWidth}px 0 0)`);
          setIntroClip(`inset(0 0 0 ${hiddenIntroWidth}px)`);
          return;
        }

        setWordsClip("inset(0 100% 0 0)");
        setIntroClip("inset(0 0 0 0)");

        if (motion.return === 0) {
          setCarX(-carLeft - carWidth);
          return;
        }

        const rightEntrance = stageWidth - carLeft;
        setCarX(rightEntrance * (1 - motion.return));
      }

      measureScene();
      renderScene();

      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        onUpdate: renderScene,
        scrollTrigger: {
          trigger: hero,
          start: () => {
            const stageTop = parseFloat(getComputedStyle(stage).top);
            const heroTop = hero.getBoundingClientRect().top + window.scrollY;
            return Math.max(0, heroTop - stageTop) + 32;
          },
          end: () => `+=${Math.max(1, hero.clientHeight - stage.clientHeight - 32)}`,
          // Scrolling starts the drive; further wheel input cannot speed it up.
          toggleActions: "play none none reverse",
          onRefresh: () => {
            measureScene();
            renderScene();
          },
        },
      });

      timeline
        .to(motion, { pullback: 32, duration: 0.28, ease: "sine.out" })
        .to(motion, { pullback: 0, duration: 0.4, ease: "sine.in" })
        .to(motion, { pass: 1, duration: 1.6, ease: "sine.inOut" }, 0.28)
        .to(
          motion,
          { return: 1, duration: 0.95, ease: "power2.out" },
          1.98,
        );

      // Load the suspension, release into the drive, then settle under braking.
      timeline
        .to(body, {
          scaleX: 0.985, scaleY: 1.012, rotation: 0.5, y: 3,
          duration: 0.28, ease: "sine.out",
        }, 0)
        .to(shadow, {
          x: 8, y: 11, scale: 0.985, opacity: 0.23,
          duration: 0.28, ease: "sine.out",
        }, 0)
        .to(body, {
          scaleX: 1.018, scaleY: 0.988, rotation: -1.1, y: -6,
          duration: 0.42, ease: "power2.out",
        }, 0.28)
        .to(shadow, {
          x: 18, y: 24, scale: 1.025, opacity: 0.12,
          duration: 0.42, ease: "power2.out",
        }, 0.28)
        .to(trail, { opacity: 0.65, scaleX: 1, duration: 0.5, ease: "power2.out" }, 0.36)
        .to(body, {
          scaleX: 1, scaleY: 1, rotation: 0, y: 0,
          duration: 0.7, ease: "sine.inOut",
        }, 0.95)
        .to(shadow, {
          x: 12, y: 16, scale: 1, opacity: 0.16,
          duration: 0.7, ease: "sine.inOut",
        }, 0.95)
        .to(trail, { opacity: 0, scaleX: 1.35, duration: 0.4, ease: "sine.in" }, 1.48)
        .to(introLines, {
          y: 0, opacity: 1, duration: 0.65, stagger: 0.16, ease: "power2.out",
        }, 1.3)
        .to(body, { rotation: -0.6, y: -3, duration: 0.36, ease: "sine.out" }, 1.98)
        .to(trail, { opacity: 0.35, scaleX: 0.75, duration: 0.2 }, 2.04)
        .to(trail, { opacity: 0, scaleX: 0.15, duration: 0.55, ease: "power2.out" }, 2.28)
        .to(body, {
          x: -10, y: 2, rotation: 0.35, scaleX: 0.992, scaleY: 1.006,
          duration: 0.2, ease: "sine.out",
        }, 2.72)
        .to(body, {
          x: 3, y: -1, rotation: -0.15, scaleX: 1.003, scaleY: 0.998,
          duration: 0.16, ease: "sine.inOut",
        }, 2.92)
        .to(body, {
          x: 0, y: 0, rotation: 0, scaleX: 1, scaleY: 1,
          duration: 0.24, ease: "sine.out",
        }, 3.08)
        .to(guide, { opacity: 0, duration: 0.2 }, 0.04);

      return () => {
        car.style.removeProperty("transform");
        words.style.removeProperty("clip-path");
        intro.style.removeProperty("clip-path");
      };
    });

    return () => media.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="mango-hero"
      aria-labelledby="mango-hero-title"
    >
      <div ref={stageRef} className="mango-hero__stage">
        <div ref={wordsRef} className="mango-hero__words" aria-hidden="true">
          <span>YOU CHOOSE, MANGO MOVES.</span>
        </div>

        <div ref={introRef} className="mango-hero__intro">
          <h1 id="mango-hero-title">
            한국 중고차 수출의
            <br />
            새로운 기준, <strong>망고카</strong>
          </h1>
          <p>
            국경을 넘어 누구나 쉽고 신뢰할 수 있는
            <br />
            중고차 거래 환경을 만들어갑니다.
          </p>
        </div>

        <div ref={carRef} className="mango-hero__car">
          <div className="mango-hero__car-trail" aria-hidden="true">
            <span /><span /><span />
          </div>
          <div className="mango-hero__car-shadow" aria-hidden="true">
            <img
              className="mango-hero__car-image"
              src={`${import.meta.env.BASE_URL}images/santa-fe-top.png`}
              alt=""
              draggable={false}
            />
          </div>
          <div className="mango-hero__car-body">
            <img
              className="mango-hero__car-image"
              src={`${import.meta.env.BASE_URL}images/santa-fe-top.png`}
              alt=""
              fetchPriority="high"
              draggable={false}
            />
          </div>
        </div>

        <div className="mango-hero__guide" aria-hidden="true">
          SCROLL <span />
        </div>
      </div>
    </section>
  );
}

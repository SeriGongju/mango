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

      const motion = { pass: 0, return: 0 };

      gsap.set(car, { x: 0 });
      gsap.set(words, { clipPath: "inset(0 0 0 0)" });
      gsap.set(intro, { clipPath: "inset(0 0 0 100%)" });

      const setCarX = gsap.quickSetter(car, "x", "px");
      const setWordsClip = gsap.quickSetter(words, "clipPath");
      const setIntroClip = gsap.quickSetter(intro, "clipPath");

      function renderScene() {
        const stageWidth = stage.clientWidth;
        const carLeft = car.offsetLeft;
        const carWidth = car.offsetWidth;

        if (motion.pass < 1) {
          const peekWidth = gsap.utils.clamp(120, 250, carWidth * 0.36);
          const startFront = stageWidth - peekWidth;
          const travel = startFront + carWidth;
          const carFront = startFront - travel * motion.pass;

          const eraseEdge = carFront + carWidth * 0.22;
          const revealEdge = carFront + carWidth * 0.92;

          const wordsWidth = words.offsetWidth;
          const wordsRight = words.offsetLeft + wordsWidth;
          const erasedWidth = gsap.utils.clamp(
            0,
            wordsWidth,
            wordsRight - eraseEdge,
          );

          const hiddenIntroWidth = gsap.utils.clamp(
            0,
            intro.offsetWidth,
            revealEdge - intro.offsetLeft,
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

      renderScene();

      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        onUpdate: renderScene,
        scrollTrigger: {
          trigger: hero,
          start: () => `top ${getComputedStyle(stage).top}`,
          end: () => `+=${hero.clientHeight - stage.clientHeight}`,
          scrub: true,
          onRefresh: renderScene,
        },
      });

      timeline
        .to(motion, { pass: 1, duration: 0.58 }, 0)
        .to(
          motion,
          { return: 1, duration: 0.24, ease: "power3.out" },
          0.66,
        )
        .to({}, { duration: 0.1 }, 0.9);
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
          <img
            className="mango-hero__car-image"
            src={`${import.meta.env.BASE_URL}images/santa-fe-top.png`}
            alt=""
            fetchPriority="high"
            draggable={false}
          />
        </div>

        <div className="mango-hero__guide" aria-hidden="true">
          SCROLL <span />
        </div>
      </div>
    </section>
  );
}
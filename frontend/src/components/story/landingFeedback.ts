// Bounded landing feedback.
const ARRIVAL = 0.78;
const REARM = ARRIVAL - 0.06;

/** A bounded arrival event, separate from the scroll-scrubbed trajectories.
 * It finishes even when scrolling stops, and reverse scrolling rearms it. */
export function createLandingFeedback(section: HTMLElement) {
  const landing = section.querySelector<HTMLElement>('.mango-cards__landing');
  const panel = section.querySelector<HTMLElement>('.mango-cards__panel');
  const glow = section.querySelector<HTMLElement>('.mango-cards__glow');
  const ring = section.querySelector<HTMLElement>('.mango-cards__landing-ring');
  const visual = section.querySelector<HTMLElement>('.mango-cards__web__visual-wr');
  const particles = [...section.querySelectorAll<HTMLElement>('.mango-cards__landing-particle')];
  let landed = false;
  let runId = 0;
  let runs: Animation[] = [];

  function cancel() {
    runId++;
    for (const animation of runs) animation.cancel();
    runs = [];
    section.dataset.landingState = 'idle';
  }

  function play() {
    cancel();
    const thisRun = runId;
    section.dataset.landingState = 'playing';
    section.dataset.landingCount = String(Number(section.dataset.landingCount ?? 0) + 1);
    const animate = (
      element: HTMLElement | null,
      frames: Keyframe[],
      options: KeyframeAnimationOptions,
    ) => {
      if (element) runs.push(element.animate(frames, options));
    };
    animate(
      landing,
      [
        { transform: 'translateY(0) scale(1)', offset: 0 },
        { transform: 'translateY(-10px) scale(0.98, 1.035)', offset: 0.14 },
        { transform: 'translateY(5px) scale(1.035, 0.955)', offset: 0.28 },
        { transform: 'translateY(-3px) scale(0.994, 1.012)', offset: 0.52 },
        { transform: 'translateY(1px) scale(1.006, 0.994)', offset: 0.74 },
        { transform: 'translateY(0) scale(1)', offset: 1 },
      ],
      { duration: 800, easing: 'ease-out' },
    );
    animate(
      panel,
      [
        { transform: 'translateX(0)' },
        { transform: 'translateX(-4px)' },
        { transform: 'translateX(3px)' },
        { transform: 'translateX(-2px)' },
        { transform: 'translateX(1px)' },
        { transform: 'translateX(0)' },
      ],
      { duration: 290, delay: 200, easing: 'linear' },
    );
    animate(
      glow,
      [
        { scale: '1' },
        { scale: '1.07', offset: 0.22 },
        { scale: '0.99', offset: 0.55 },
        { scale: '1' },
      ],
      { duration: 720, delay: 200, easing: 'ease-out' },
    );
    animate(
      ring,
      [
        { transform: 'scale(0.98)', opacity: 0 },
        { transform: 'scale(1.01)', opacity: 0.65, offset: 0.08 },
        { transform: 'scale(1.18)', opacity: 0 },
      ],
      { duration: 440, delay: 200, easing: 'ease-out' },
    );
    animate(
      visual,
      [
        { transform: 'translateY(0) rotate(0)' },
        { transform: 'translateY(-14px) rotate(-2deg)', offset: 0.2 },
        { transform: 'translateY(3px) rotate(0.8deg)', offset: 0.5 },
        { transform: 'translateY(0) rotate(0)' },
      ],
      { duration: 650, delay: 230, easing: 'ease-out' },
    );
    const radius = (glow?.offsetWidth ?? panel?.offsetWidth ?? 400) / 2;
    particles.forEach((particle, index) => {
      const angle = (((index / particles.length) * 360 - 90) * Math.PI) / 180;
      const start = radius * 0.96;
      const end = radius * (1.13 + (index % 3) * 0.035);
      const from = `translate(${Math.cos(angle) * start}px, ${Math.sin(angle) * start}px)`;
      const to = `translate(${Math.cos(angle) * end}px, ${Math.sin(angle) * end}px)`;
      animate(
        particle,
        [
          { transform: `${from} scale(0.35)`, opacity: 0 },
          { transform: `${from} scale(1)`, opacity: 0.9, offset: 0.12 },
          { transform: `${to} scale(0.15)`, opacity: 0 },
        ],
        {
          duration: 540 + (index % 4) * 35,
          delay: 210 + (index % 3) * 20,
          easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
        },
      );
    });
    Promise.allSettled(runs.map((animation) => animation.finished)).then(() => {
      if (thisRun === runId) {
        runs = [];
        section.dataset.landingState = 'idle';
      }
    });
  }

  return {
    sync(progress: number) {
      cancel();
      landed = progress >= ARRIVAL;
    },
    update(progress: number, rawProgress: number) {
      if (progress < REARM) {
        if (landed) cancel();
        landed = false;
      } else if (!landed && progress >= ARRIVAL) {
        landed = true;
        if (rawProgress <= 1.02 && !document.hidden) play();
      }
    },
    destroy() {
      cancel();
      delete section.dataset.landingState;
      delete section.dataset.landingCount;
    },
  };
}

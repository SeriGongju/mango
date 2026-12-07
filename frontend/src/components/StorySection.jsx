import { useEffect, useId, useRef } from "react";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger.js";
import Matter from "matter-js";
import dustMask from "../assets/story/dust-mask.svg";
import infrastructureIcon from "../assets/story/icons/infrastructure.svg";
import paymentIcon from "../assets/story/icons/payment.svg";
import vehicleStockIcon from "../assets/story/icons/vehicle-stock.svg";
import { StyledStorySection } from "./StorySection.styles.js";

const MANGO_SOURCES = [
  {
    label: "INFRASTRUCTURE",
    title: "해운·물류 인프라 부족",
    highlight: "인프라 부족",
    icon: infrastructureIcon,
    detail: "외부 선사 의존 및 운임 협상력 제한",
  },
  {
    label: "PAYMENT",
    title: "까다로운 결제 조건",
    highlight: "까다로운",
    icon: paymentIcon,
    detail: "선결제 중심의 제한적인 결제 방식",
  },
  {
    label: "INVENTORY",
    title: "한정된 차량 재고",
    highlight: "한정된",
    icon: vehicleStockIcon,
    detail: "제한적인 차량 소싱 및 매물 다양성 부족",
  },
];

const { Bodies, Body, Composite, Engine, Events } = Matter;
const clamp = (n) => Math.max(0, Math.min(1, n));

function bakeCardCollisions(g) {
  const webTopAt = (progress) => {
    const t = clamp((progress - g.riseStart) / (g.riseEnd - g.riseStart));
    return (
      g.webTop + g.fromY * (1 - t) + (g.webHeight * (1 - (0.9 + t * 0.1))) / 2
    );
  };

  let lo = g.riseStart;
  let hi = g.riseEnd;
  const last = g.cards[g.cards.length - 1];
  for (let step = 0; step < 24; step++) {
    const mid = (lo + hi) / 2;
    if (webTopAt(mid) <= last.y + last.height) hi = mid;
    else lo = mid;
  }

  const hitAt = hi;
  const steps = 150;
  const engine = Engine.create({
    positionIterations: 12,
    velocityIterations: 10,
    constraintIterations: 4,
  });
  engine.gravity.y = 0;

  const records = g.cards.map((box) => ({
    box,
    body: Bodies.rectangle(
      box.x + box.width / 2,
      box.y + box.height / 2,
      box.width,
      box.height,
      {
        restitution: 0.7,
        friction: 0.12,
        frictionAir: 0.012,
        density: 0.0012,
        chamfer: { radius: Math.min(16, box.height / 4) },
      },
    ),
    hit: false,
  }));

  const indices = new Map(
    records.map((record, index) => [record.body.id, index]),
  );
  const web = Bodies.rectangle(
    g.webX,
    webTopAt(hitAt) + g.webHeight / 2,
    g.webWidth,
    g.webHeight,
    {
      isStatic: true,
      restitution: 0.3,
      chamfer: { radius: 23 },
    },
  );

  Composite.add(engine.world, [...records.map((record) => record.body), web]);
  const contacts = [];
  const lastPairFrame = new Map();
  let frame = 0;
  const progressAt = (f) => hitAt + ((1 - hitAt) * f) / steps;

  function onCollision(event) {
    for (const pair of event.pairs) {
      const a = pair.bodyA;
      const b = pair.bodyB;
      const moving = a === web ? b : b === web ? a : null;
      const support = pair.collision.supports[0];

      if (moving) {
        const index = indices.get(moving.id);
        if (index === undefined || records[index].hit) continue;

        records[index].hit = true;
        Body.setVelocity(moving, { x: [-1.6, 2.2, -1.2][index % 3], y: -9 });
        Body.setAngularVelocity(moving, [-0.05, 0.06, -0.04][index % 3]);
        contacts.push({
          progress: progressAt(frame),
          x: support?.x ?? moving.position.x,
          y: webTopAt(progressAt(frame)),
          strength: 0.8,
          cards: [index],
          kind: "web",
        });
        continue;
      }

      const ai = indices.get(a.id);
      const bi = indices.get(b.id);
      if (ai === undefined || bi === undefined) continue;

      const speed = Math.hypot(
        a.velocity.x - b.velocity.x,
        a.velocity.y - b.velocity.y,
      );
      const key = [ai, bi].sort().join("-");
      if (speed < 3 || frame - (lastPairFrame.get(key) ?? -100) < 18) continue;

      lastPairFrame.set(key, frame);
      contacts.push({
        progress: progressAt(frame),
        x: support?.x ?? (a.position.x + b.position.x) / 2,
        y: support?.y ?? (a.position.y + b.position.y) / 2,
        strength: Math.min(0.65, speed / 14),
        cards: [ai, bi],
        kind: "card",
      });
    }
  }

  Events.on(engine, "collisionStart", onCollision);
  const frames = records.map(() => []);

  for (frame = 0; frame <= steps; frame++) {
    if (frame) {
      Body.setPosition(
        web,
        { x: g.webX, y: webTopAt(progressAt(frame)) + g.webHeight / 2 },
        true,
      );
      Engine.update(engine, 1000 / 60);
    }

    records.forEach(({ body, box }, index) => {
      frames[index].push({
        progress: progressAt(frame),
        x: body.position.x - box.x - box.width / 2,
        y: body.position.y - box.y - box.height / 2,
        rotation: (body.angle * 180) / Math.PI,
        opacity: clamp((body.position.y + box.height) / (box.height * 1.2)),
      });
    });
  }

  Events.off(engine, "collisionStart", onCollision);
  Composite.clear(engine.world, false, true);
  Engine.clear(engine);

  return { hitAt, frames, contacts };
}

function collisionKeyframes(bake, prefix) {
  const percent = (n) => `${(stretchEntrance(n) * 100).toFixed(5)}%`;
  const round = (n) => n.toFixed(4);

  return bake.frames
    .map((frames, index) => {
      const hits = bake.contacts.filter((hit) => hit.cards.includes(index));
      const transform = frames
        .map(
          (f) =>
            `${percent(f.progress)}{transform:translate(${round(f.x)}px,${round(f.y)}px) rotate(${round(f.rotation)}deg)}`,
        )
        .join("");

      const opacity = frames
        .map((f) => `${percent(f.progress)}{opacity:${round(f.opacity)}}`)
        .join("");

      const pulse = [0, ...Array.from({ length: 301 }, (_, i) => i / 300)]
        .map((progress) => {
          const power = Math.max(
            0,
            ...hits.map((hit) => {
              const age = progress - hit.progress;
              return age >= 0 && age <= 0.045
                ? hit.strength * (1 - age / 0.045)
                : 0;
            }),
          );
          return `${percent(progress)}{opacity:${round(power)}}`;
        })
        .join("");

      return `@keyframes ${prefix}-flight-${index}{0%{transform:translate(0,0) rotate(0)}${transform}}\n@keyframes ${prefix}-fade-${index}{0%{opacity:1}${opacity}}\n@keyframes ${prefix}-edge-${index}{${pulse}}`;
    })
    .join("\n");
}

const ARRIVAL = 0.78;
const REARM = ARRIVAL - 0.06;

function createLandingFeedback(section) {
  const landing = section.querySelector(".mango-cards__landing");
  const panel = section.querySelector(".mango-cards__panel");
  const glow = section.querySelector(".mango-cards__glow");
  const ring = section.querySelector(".mango-cards__landing-ring");
  const visual = section.querySelector(".mango-cards__web__visual-wr");
  const particles = [
    ...section.querySelectorAll(".mango-cards__landing-particle"),
  ];
  let landed = false;
  let runId = 0;
  let runs = [];

  function cancel() {
    runId++;
    for (const animation of runs) animation.cancel();
    runs = [];
    section.dataset.landingState = "idle";
  }

  function play() {
    cancel();
    const thisRun = runId;
    section.dataset.landingState = "playing";
    section.dataset.landingCount = String(
      Number(section.dataset.landingCount ?? 0) + 1,
    );

    function animate(element, frames, options) {
      if (element) runs.push(element.animate(frames, options));
    }

    animate(
      landing,
      [
        { transform: "translateY(0) scale(1)", offset: 0 },
        { transform: "translateY(-10px) scale(0.98, 1.035)", offset: 0.14 },
        { transform: "translateY(5px) scale(1.035, 0.955)", offset: 0.28 },
        { transform: "translateY(-3px) scale(0.994, 1.012)", offset: 0.52 },
        { transform: "translateY(1px) scale(1.006, 0.994)", offset: 0.74 },
        { transform: "translateY(0) scale(1)", offset: 1 },
      ],
      { duration: 800, easing: "ease-out" },
    );
    animate(
      panel,
      [
        { transform: "translateX(0)" },
        { transform: "translateX(-4px)" },
        { transform: "translateX(3px)" },
        { transform: "translateX(-2px)" },
        { transform: "translateX(1px)" },
        { transform: "translateX(0)" },
      ],
      { duration: 290, delay: 200, easing: "linear" },
    );
    animate(
      glow,
      [
        { scale: "1" },
        { scale: "1.07", offset: 0.22 },
        { scale: "0.99", offset: 0.55 },
        { scale: "1" },
      ],
      { duration: 720, delay: 200, easing: "ease-out" },
    );
    animate(
      ring,
      [
        { transform: "scale(0.98)", opacity: 0 },
        { transform: "scale(1.01)", opacity: 0.65, offset: 0.08 },
        { transform: "scale(1.18)", opacity: 0 },
      ],
      { duration: 440, delay: 200, easing: "ease-out" },
    );
    animate(
      visual,
      [
        { transform: "translateY(0) rotate(0)" },
        { transform: "translateY(-14px) rotate(-2deg)", offset: 0.2 },
        { transform: "translateY(3px) rotate(0.8deg)", offset: 0.5 },
        { transform: "translateY(0) rotate(0)" },
      ],
      { duration: 650, delay: 230, easing: "ease-out" },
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
          easing: "cubic-bezier(0.16, 1, 0.3, 1)",
        },
      );
    });

    Promise.allSettled(runs.map((animation) => animation.finished)).then(() => {
      if (thisRun === runId) {
        runs = [];
        section.dataset.landingState = "idle";
      }
    });
  }

  return {
    sync(progress) {
      cancel();
      landed = progress >= ARRIVAL;
    },
    update(progress, rawProgress) {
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

const RISE_START = 0.16;
const RISE_END = 0.78;
const ENTRY_SCROLL_MULTIPLIER = 4;
const STORY_SCROLL_SCALE = 1 + RISE_START * (ENTRY_SCROLL_MULTIPLIER - 1);

// Give the falling cards more scroll distance while preserving collision speed.
function stretchEntrance(progress) {
  return (
    (progress +
      Math.min(progress, RISE_START) * (ENTRY_SCROLL_MULTIPLIER - 1)) /
    STORY_SCROLL_SCALE
  );
}

function restoreProgress(progress) {
  const stretched = progress * STORY_SCROLL_SCALE;
  return progress <= stretchEntrance(RISE_START)
    ? stretched / ENTRY_SCROLL_MULTIPLIER
    : stretched - RISE_START * (ENTRY_SCROLL_MULTIPLIER - 1);
}

function useCardAnimation(sectionRef, effect, sources) {
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    const inner = section.querySelector(".mango-cards__inner");
    const copy = section.querySelector(".mango-cards__copy");
    const list = section.querySelector(".mango-cards__list");
    const slots = [...section.querySelectorAll(".mango-cards__slot")];
    const usesNative =
      CSS.supports("animation-timeline: scroll()") &&
      CSS.supports("animation-range: 0% 100%") &&
      !new URLSearchParams(location.search).has("js-timeline");
    const landingFeedback = createLandingFeedback(section);
    let disposed = false;
    let frame = 0;
    let resizeFrame = 0;
    let refreshFrame = 0;
    let lastTrackHeight = "";
    const refreshPins = () => {
      cancelAnimationFrame(refreshFrame);
      refreshFrame = requestAnimationFrame(() => {
        if (!disposed) ScrollTrigger.refresh();
      });
    };
    let bounds = { top: 0, distance: 1 };
    let animations = [];
    let bake = null;
    let geometryKey = "";
    const prefix = `mango-physics-${(section.getAttribute("aria-labelledby") ?? "cards").replace(/[^a-zA-Z0-9_-]/g, "")}`;
    const physicsStyle =
      effect === "A" ? document.createElement("style") : null;
    if (physicsStyle) document.head.appendChild(physicsStyle);

    const bind = (element, name, start, end, ease = "linear") => {
      element.classList.add("mango-cards__motion");
      element.style.setProperty("--motion-name", name);
      element.style.setProperty(
        "--motion-start",
        String(stretchEntrance(start)),
      );
      element.style.setProperty("--motion-end", String(stretchEntrance(end)));
      element.style.setProperty("--motion-ease", ease);
    };

    const renderScene = () => {
      frame = 0;
      if (disposed || reducedMotion.matches) return;
      const rawProgress = (scrollY - bounds.top) / bounds.distance;
      const progress = clamp(rawProgress);
      if (!usesNative) {
        for (const { animation, start, end } of animations) {
          animation.currentTime =
            clamp((progress - start) / (end - start)) * 1000;
        }
      }
      landingFeedback.update(
        restoreProgress(progress),
        restoreProgress(rawProgress),
      );
    };
    const requestScene = () => {
      if (!frame) frame = requestAnimationFrame(renderScene);
    };

    const measure = () => {
      resizeFrame = 0;
      if (disposed) return;
      if (reducedMotion.matches) {
        landingFeedback.sync(0);
        for (const { animation } of animations) animation.cancel();
        section.classList.remove("is-animated", "uses-js-timeline");
        animations = [];
        if (lastTrackHeight !== "static") {
          lastTrackHeight = "static";
          refreshPins();
        }
        return;
      }
      const mobile = matchMedia("(max-width: 900px)").matches;
      const innerStyle = getComputedStyle(inner);
      const padding =
        parseFloat(innerStyle.paddingTop) +
        parseFloat(innerStyle.paddingBottom);
      const webHeight = mobile ? 460 : 636;
      const requiredHeight = mobile
        ? copy.offsetHeight +
          parseFloat(innerStyle.rowGap) +
          Math.max(list.offsetHeight, webHeight) +
          padding
        : Math.max(list.offsetHeight, webHeight) + padding;
      const headerHeight = Math.max(
        0,
        parseFloat(
          getComputedStyle(section).getPropertyValue("--story-header-height"),
        ) || 0,
      );
      const availableHeight = Math.max(1, window.innerHeight - headerHeight);
      const stageHeight = Math.max(availableHeight, Math.ceil(requiredHeight));
      const fromY =
        effect === "A"
          ? 720
          : Math.max(stageHeight * 0.86, list.offsetHeight + 100);
      const webTop = mobile ? 0 : list.offsetHeight / 2 - webHeight / 2;
      const cardBounds = slots.map((slot) => ({
        bottom: slot.offsetTop + slot.offsetHeight,
      }));

      section.style.setProperty("--stage-height", `${stageHeight}px`);
      section.style.setProperty(
        "--sticky-top",
        `${headerHeight + Math.min(0, availableHeight - stageHeight)}px`,
      );
      const trackHeight = `${stageHeight + innerHeight * (effect === "A" ? 1.2 : 2.25) * STORY_SCROLL_SCALE}px`;
      section.style.setProperty("--track-height", trackHeight);
      if (lastTrackHeight !== trackHeight) {
        lastTrackHeight = trackHeight;
        refreshPins();
      }
      section.style.setProperty("--web-from-y", `${fromY}px`);
      section.classList.toggle("uses-js-timeline", !usesNative);

      bind(
        section.querySelector(".mango-cards__glow"),
        "mango-circle",
        0,
        0.13,
        "cubic-bezier(0.16, 1, 0.3, 1)",
      );
      bind(
        section.querySelector(".mango-cards__web-motion"),
        effect === "A" ? "mango-web-rise-rigid" : "mango-web-rise",
        RISE_START,
        RISE_END,
      );
      // bind(
      //   section.querySelector(".mango-cards__scroll-hint"),
      //   "mango-hint-out",
      //   0.08,
      //   0.18,
      // );
      if (effect === "A" && slots.length && physicsStyle) {
        const webAnchor = section.querySelector(".mango-cards__web-anchor");
        const geometry = {
          cards: slots.map((slot) => ({
            x: list.offsetLeft + slot.offsetLeft,
            y: list.offsetTop + slot.offsetTop,
            width: slot.offsetWidth,
            height: slot.offsetHeight,
          })),
          webX: list.offsetWidth / 2,
          webTop,
          webWidth: webAnchor.offsetWidth,
          webHeight,
          fromY,
          riseStart: RISE_START,
          riseEnd: RISE_END,
        };
        const nextKey = JSON.stringify(geometry);
        if (geometryKey !== nextKey) {
          geometryKey = nextKey;
          bake = bakeCardCollisions(geometry);
          physicsStyle.textContent = collisionKeyframes(bake, prefix);
          section.dataset.physicsReady = "true";
          section.dataset.hitAt = String(bake.hitAt);
          section.dataset.collisionCount = String(bake.contacts.length);
          const layer = section.querySelector(".mango-cards__contact-fx");
          layer.replaceChildren();
          for (const hit of bake.contacts) {
            const ring = document.createElement("span");
            ring.className = "mango-cards__contact-ring";
            ring.dataset.contactKind = hit.kind;
            ring.style.setProperty("--contact-x", `${hit.x}px`);
            ring.style.setProperty("--contact-y", `${hit.y}px`);
            bind(
              ring,
              "mango-contact-ring",
              hit.progress,
              Math.min(1, hit.progress + 0.045),
            );
            layer.append(ring);
            for (const angle of [-160, -120, -80, -40]) {
              const spark = document.createElement("span");
              const radians = (angle * Math.PI) / 180;
              const distance = 24 + hit.strength * 30;
              spark.className = "mango-cards__contact-spark";
              spark.style.setProperty("--contact-x", `${hit.x}px`);
              spark.style.setProperty("--contact-y", `${hit.y}px`);
              spark.style.setProperty("--spark-angle", `${angle}deg`);
              spark.style.setProperty(
                "--spark-x",
                `${Math.cos(radians) * distance}px`,
              );
              spark.style.setProperty(
                "--spark-y",
                `${Math.sin(radians) * distance}px`,
              );
              bind(
                spark,
                "mango-contact-spark",
                hit.progress,
                Math.min(1, hit.progress + 0.035),
              );
              layer.append(spark);
            }
          }
        }
      }
      slots.forEach((slot, index) => {
        const hit =
          RISE_START +
          clamp((fromY + webTop - cardBounds[index].bottom) / fromY) *
            (RISE_END - RISE_START) *
            0.93;
        const split = hit + 0.042;
        const finish = Math.min(0.97, split + 0.22);
        const flight = slot.querySelector(".mango-cards__flight");
        const card = flight.querySelector(".mango-cards__card");
        const dropStart = (slots.length - 1 - index) * 0.05;

        bind(slot, "mango-card-drop", dropStart, dropStart + 0.045);
        bind(
          flight,
          effect === "A" ? `${prefix}-flight-${index}` : "mango-flight",
          effect === "A" ? 0 : hit,
          effect === "A" ? 1 : finish,
        );
        flight.style.setProperty("--kick-x", `${index % 2 ? 9 : -10}px`);
        flight.style.setProperty("--kick-r", `${index % 2 ? 4 : -5}deg`);
        flight.style.setProperty(
          "--flight-x",
          `${effect === "C" ? 24 : index % 2 ? 100 : -80}px`,
        );
        flight.style.setProperty(
          "--flight-y",
          `${effect === "A" ? (mobile ? -480 : -720) : effect === "C" ? -115 : mobile ? -210 : -340}px`,
        );
        flight.style.setProperty(
          "--flight-r",
          `${effect === "C" ? -3 : index % 2 ? 17 : -18}deg`,
        );
        if (effect === "A") {
          bind(card, `${prefix}-fade-${index}`, 0, 1);
          bind(
            card.querySelector(".mango-cards__contact-edge"),
            `${prefix}-edge-${index}`,
            0,
            1,
          );
        } else if (effect === "B")
          bind(card, "mango-hide", split, split + 0.001);
        else bind(card, "mango-dissolve", split, finish, "steps(32, end)");
        slot
          .querySelectorAll(".mango-cards__shard")
          .forEach((shard, shardIndex) => {
            bind(
              shard,
              "mango-shatter",
              split,
              finish - (shardIndex % 5) * 0.007,
            );
          });
        slot
          .querySelectorAll(".mango-cards__dust-particle")
          .forEach((particle) => {
            const emission = Number(
              particle.style.getPropertyValue("--dust-emission"),
            );
            const start = split + emission * (finish - split);
            bind(particle, "mango-dust", start, Math.min(0.985, start + 0.11));
          });
      });
      section.classList.add("is-animated");

      bounds = {
        top: section.getBoundingClientRect().top + scrollY - headerHeight,
        distance: Math.max(1, section.offsetHeight - availableHeight),
      };
      landingFeedback.sync(
        restoreProgress(clamp((scrollY - bounds.top) / bounds.distance)),
      );
      if (!usesNative) {
        const byTarget = new Map();
        for (const animation of section.getAnimations({ subtree: true })) {
          const target = animation.effect?.target;
          if (target instanceof Element) byTarget.set(target, animation);
        }
        animations = [
          ...section.querySelectorAll(".mango-cards__motion"),
        ].flatMap((element) => {
          const animation = byTarget.get(element);
          if (!animation) return [];
          return [
            {
              animation,
              start: Number(element.style.getPropertyValue("--motion-start")),
              end: Number(element.style.getPropertyValue("--motion-end")),
            },
          ];
        });
        renderScene();
      }
    };
    const requestMeasure = () => {
      if (!resizeFrame) resizeFrame = requestAnimationFrame(measure);
    };

    measure();
    ScrollTrigger.addEventListener("refresh", requestMeasure);
    const observer = new ResizeObserver(requestMeasure);
    observer.observe(copy);
    observer.observe(list);
    window.addEventListener("resize", requestMeasure, { passive: true });
    reducedMotion.addEventListener("change", requestMeasure);
    window.addEventListener("scroll", requestScene, { passive: true });
    document.fonts.ready.then(() => {
      if (!disposed) requestMeasure();
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      cancelAnimationFrame(resizeFrame);
      cancelAnimationFrame(refreshFrame);
      ScrollTrigger.removeEventListener("refresh", requestMeasure);
      observer.disconnect();
      physicsStyle?.remove();
      section.querySelector(".mango-cards__contact-fx")?.replaceChildren();
      delete section.dataset.physicsReady;
      delete section.dataset.hitAt;
      delete section.dataset.collisionCount;
      for (const { animation } of animations) animation.cancel();
      window.removeEventListener("resize", requestMeasure);
      window.removeEventListener("scroll", requestScene);
      landingFeedback.destroy();
      reducedMotion.removeEventListener("change", requestMeasure);
      section.classList.remove("is-animated", "uses-js-timeline");
      for (const element of section.querySelectorAll(".mango-cards__motion")) {
        element.classList.remove("mango-cards__motion");
      }
      animations = [];
    };
  }, [sectionRef, effect, sources]);
}

const noise = (n) => {
  const value = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
};

function createShards() {
  const columns = 5;
  const rows = 3;
  const vertices = Array.from({ length: rows + 1 }, (_, row) =>
    Array.from({ length: columns + 1 }, (_, col) => [
      (col * 100) / columns +
        (col > 0 && col < columns ? (noise(row * 17 + col) - 0.5) * 9 : 0),
      (row * 100) / rows +
        (row > 0 && row < rows ? (noise(row * 31 + col) - 0.5) * 14 : 0),
    ]),
  );
  const triangles = [];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < columns; col++) {
      const a = vertices[row][col];
      const b = vertices[row][col + 1];
      const c = vertices[row + 1][col];
      const d = vertices[row + 1][col + 1];
      if ((row + col) % 2) triangles.push([a, b, c], [b, d, c]);
      else triangles.push([a, b, d], [a, d, c]);
    }
  }
  return triangles.map((points, index) => {
    const x = points.reduce((sum, point) => sum + point[0], 0) / 3;
    const y = points.reduce((sum, point) => sum + point[1], 0) / 3;
    return {
      "--shard-clip": `polygon(${points.map((point) => `${point[0]}% ${point[1]}%`).join(", ")})`,
      "--origin-x": `${x}%`,
      "--origin-y": `${y}%`,
      "--shard-x": `${(x - 50) * 3.2 + (noise(index + 50) - 0.5) * 120}px`,
      "--shard-y": `${-60 - noise(index + 60) * 210 + (y - 50) * 1.3}px`,
      "--shard-z": `${(noise(index + 70) - 0.5) * 150}px`,
      "--shard-rx": `${(noise(index + 80) - 0.5) * 120}deg`,
      "--shard-ry": `${(noise(index + 90) - 0.5) * 140}deg`,
      "--shard-rz": `${(noise(index + 100) - 0.5) * 110}deg`,
    };
  });
}

const SHARDS = createShards();

function SourceCardView({ item, fragment = false, contact = false }) {
  const Heading = fragment ? "p" : "h3";
  const highlightIndex = item.highlight
    ? item.title.indexOf(item.highlight)
    : -1;
  return (
    <article
      className={`mango-cards__card${fragment ? " mango-cards__shard-copy" : ""}`}
    >
      <div className="mango-cards__card__head">
        <p className="mango-cards__card__en">{item.label}</p>
        <Heading className="mango-cards__card__name">
          {highlightIndex < 0 ? (
            item.title
          ) : (
            <>
              {item.title.slice(0, highlightIndex)}
              <span style={{ color: "var(--color-secondary)" }}>
                {item.highlight}
              </span>
              {item.title.slice(highlightIndex + item.highlight.length)}
            </>
          )}
        </Heading>
        <img
          className="mango-cards__card__icon"
          src={item.icon}
          alt=""
          draggable={false}
        />
      </div>
      <p className="mango-cards__card__desc">{item.detail}</p>
      {contact ? (
        <span className="mango-cards__contact-edge" aria-hidden="true" />
      ) : null}
    </article>
  );
}

const dustThreshold = (x, y) =>
  Math.min(
    0.96,
    Math.max(
      0.04,
      0.07 +
        (1 - x) * 0.46 +
        noise(Math.floor(x * 192) + Math.floor(y * 80) * 192 + 1200) * 0.32 +
        Math.sin(y * 10) * 0.045 +
        noise(Math.floor(x * 12) + Math.floor(y * 6) * 12 + 1600) * 0.07,
    ),
  );

const DUST = Array.from({ length: 480 }, (_, index) => {
  const x = (((index % 24) + noise(index + 200) * 0.8) / 24) * 100;
  const y = ((Math.floor(index / 24) + noise(index + 300) * 0.8) / 20) * 100;
  return {
    "--dust-left": `${x}%`,
    "--dust-top": `${y}%`,
    "--dust-size": `${1 + noise(index + 400) ** 2 * 3.2}px`,
    "--dust-x": `${90 + noise(index + 500) * 240}px`,
    "--dust-y": `${-40 - noise(index + 600) * 180}px`,
    "--dust-rotation": `${noise(index + 700) * 240}deg`,
    "--dust-color": [
      "var(--color-secondary)",
      "var(--color-text-secondary)",
      "var(--color-text-tertiary)",
      "var(--color-primary-100)",
      "var(--color-primary)",
    ][index % 5],
    "--dust-emission": dustThreshold(x / 100, y / 100),
  };
});

function MangoCardInteraction({
  id = "mango-card-interaction",
  effect = "A",
  sources = MANGO_SOURCES,
  className = "",
}) {
  const sectionRef = useRef(null);
  const titleId = useId();
  useCardAnimation(sectionRef, effect, sources);

  return (
    <StyledStorySection
      className={`mango-cards ${className}`.trim()}
      id={id}
      ref={sectionRef}
      data-effect={effect}
      style={{ "--dust-mask": `url("${dustMask}")` }}
      aria-labelledby={titleId}
    >
      <div className="mango-cards__stage">
        <div className="mango-cards__inner">
          <div className="mango-cards__copy">
            <h2 className="mango-cards__title" id={titleId}>
              <span className="mango-cards__title__line">
                풍부한 차량 매물, 유연한 결제,
              </span>{" "}
              <span className="mango-cards__title__line mango-cards__title__line--accent">
                더 경쟁력 있는 해상 운송
              </span>
            </h2>
            <p className="mango-cards__desc">
              차량 탐색부터 구매, 결제, 선적까지 망고카에서 한 번에 해결하세요.
            </p>
          </div>
          <div className="mango-cards__panel">
            <div className="mango-cards__glow" aria-hidden="true">
              <span className="mango-cards__landing-ring" />
              <div className="mango-cards__landing-burst">
                {Array.from({ length: 16 }, (_, index) => (
                  <span
                    className="mango-cards__landing-particle"
                    style={{ "--burst-size": `${4 + (index % 4) * 1.5}px` }}
                    key={index}
                  />
                ))}
              </div>
            </div>
            <div className="mango-cards__list">
              {sources.map((item, index) => (
                <div
                  className="mango-cards__slot"
                  key={`${item.label}-${index}`}
                >
                  <div className="mango-cards__flight">
                    <SourceCardView item={item} contact={effect === "A"} />
                    {effect === "B" ? (
                      <div
                        className="mango-cards__fragments"
                        aria-hidden="true"
                        inert
                      >
                        {SHARDS.map((style, index) => (
                          <div
                            className="mango-cards__shard"
                            style={style}
                            key={index}
                          >
                            <div className="mango-cards__shard-surface">
                              <SourceCardView item={item} fragment />
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : null}
                    {effect === "C" ? (
                      <div
                        className="mango-cards__dust"
                        aria-hidden="true"
                        inert
                      >
                        {DUST.map((style, particleIndex) => (
                          <span
                            className="mango-cards__dust-particle"
                            style={style}
                            key={particleIndex}
                          />
                        ))}
                      </div>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
            {effect === "A" ? (
              <div
                className="mango-cards__contact-fx"
                aria-hidden="true"
                inert
              />
            ) : null}
            <div className="mango-cards__web-anchor">
              <div className="mango-cards__web-motion">
                <div className="mango-cards__landing">
                  <article className="mango-cards__web">
                    <div className="mango-cards__web__copy">
                      <h2 className="mango-cards__web__title">망고카에선</h2>

                      <h3>자체 해운·물류 인프라 </h3>
                      <p className="mango-cards__web__desc">
                        그룹 보유 Ro-Ro 선박 6척, 자체 쇼링장 및 글로벌 선사
                        네트워크를 기반으로 경쟁력 있는 운임과 안정적인 선복
                        확보 지원
                      </p>
                      <h3>유연한 결제 조건 </h3>
                      <p className="mango-cards__web__desc">
                        T/T, L/C, CREDIT 등 다양한 결제 방식과 MANGO PAY를 통한
                        선적 확인 후 결제 지원
                      </p>
                      <h3>유연한 결제 조건 </h3>
                      <p className="mango-cards__web__desc">
                        자체 보유 재고와 국내 주요 중고차 플랫폼 및 경매장
                        네트워크를 기반으로 다양한 차량 구매 선택지 제공
                      </p>
                      {/* <p className="mango-cards__web__desc">유연한 결제 조건</p>
                      <p className="mango-cards__web__desc">풍부한 차량 매물</p> */}
                    </div>
                    <img
                      className="mango-cards__web__logo"
                      src={`${import.meta.env.BASE_URL}story/simbol.svg`}
                      alt=""
                      draggable={false}
                    />
                    {/* <p className="mango-cards__web__mark" aria-hidden="true">
                      MANGO
                    </p> */}
                  </article>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </StyledStorySection>
  );
}

export default function StorySection({ effect = "A" }) {
  return (
    <MangoCardInteraction
      id="story"
      className="story-section"
      effect={effect}
    />
  );
}

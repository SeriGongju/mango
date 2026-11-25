import { useEffect, type RefObject } from 'react';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger.js';
import { bakeCardCollisions, collisionKeyframes, type CollisionBake } from './bakeCardCollisions';
import { createLandingFeedback } from './landingFeedback';
import type { SourceCard } from './sources';
import type { CardEffect } from './types';

const clamp = (n: number) => Math.max(0, Math.min(1, n));

// Scroll timeline and effect lifecycle.
const RISE_START = 0.16;
const RISE_END = 0.78;

type BoundAnimation = { animation: Animation; start: number; end: number };

/** CSS owns native scroll animation. Older browsers scrub paused CSS animations
 * with requestAnimationFrame. Scroll never updates React state. */
export default function useCardAnimation(
  sectionRef: RefObject<HTMLElement | null>,
  effect: CardEffect,
  sources: readonly SourceCard[],
) {
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    const inner = section.querySelector<HTMLElement>('.mango-cards__inner')!;
    const copy = section.querySelector<HTMLElement>('.mango-cards__copy')!;
    const list = section.querySelector<HTMLElement>('.mango-cards__list')!;
    const slots = [...section.querySelectorAll<HTMLElement>('.mango-cards__slot')];
    const usesNative =
      CSS.supports('animation-timeline: scroll()') &&
      CSS.supports('animation-range: 0% 100%') &&
      !new URLSearchParams(location.search).has('js-timeline');
    const landingFeedback = createLandingFeedback(section);
    let disposed = false;
    let frame = 0;
    let resizeFrame = 0;
    let refreshFrame = 0;
    let lastTrackHeight = '';
    const refreshPins = () => {
      cancelAnimationFrame(refreshFrame);
      refreshFrame = requestAnimationFrame(() => {
        if (!disposed) ScrollTrigger.refresh();
      });
    };
    let bounds = { top: 0, distance: 1 };
    let animations: BoundAnimation[] = [];
    let bake: CollisionBake | null = null;
    let geometryKey = '';
    const prefix = `mango-physics-${(section.getAttribute('aria-labelledby') ?? 'cards').replace(/[^a-zA-Z0-9_-]/g, '')}`;
    const physicsStyle = effect === 'A' ? document.createElement('style') : null;
    if (physicsStyle) document.head.appendChild(physicsStyle);

    const bind = (
      element: HTMLElement,
      name: string,
      start: number,
      end: number,
      ease = 'linear',
    ) => {
      element.classList.add('mango-cards__motion');
      element.style.setProperty('--motion-name', name);
      element.style.setProperty('--motion-start', String(start));
      element.style.setProperty('--motion-end', String(end));
      element.style.setProperty('--motion-ease', ease);
    };

    const renderScene = () => {
      frame = 0;
      if (disposed || reducedMotion.matches) return;
      const rawProgress = (scrollY - bounds.top) / bounds.distance;
      const progress = clamp(rawProgress);
      if (!usesNative) {
        for (const { animation, start, end } of animations) {
          animation.currentTime = clamp((progress - start) / (end - start)) * 1000;
        }
      }
      landingFeedback.update(progress, rawProgress);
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
        section.classList.remove('is-animated', 'uses-js-timeline');
        animations = [];
        if (lastTrackHeight !== 'static') {
          lastTrackHeight = 'static';
          refreshPins();
        }
        return;
      }
      // Read layout first, write all motion variables afterward.
      const mobile = matchMedia('(max-width: 900px)').matches;
      const innerStyle = getComputedStyle(inner);
      const padding = parseFloat(innerStyle.paddingTop) + parseFloat(innerStyle.paddingBottom);
      const webHeight = mobile ? 460 : 636;
      const requiredHeight = mobile
        ? copy.offsetHeight +
          parseFloat(innerStyle.rowGap) +
          Math.max(list.offsetHeight, webHeight) +
          padding
        : Math.max(list.offsetHeight, webHeight) + padding;
      const stageHeight = Math.max(innerHeight, Math.ceil(requiredHeight));
      const fromY = effect === 'A' ? 720 : Math.max(stageHeight * 0.86, list.offsetHeight + 100);
      const webTop = mobile ? 0 : list.offsetHeight / 2 - webHeight / 2;
      const cardBounds = slots.map((slot) => ({ bottom: slot.offsetTop + slot.offsetHeight }));

      section.style.setProperty('--stage-height', `${stageHeight}px`);
      section.style.setProperty('--sticky-top', `${Math.min(0, innerHeight - stageHeight)}px`);
      const trackHeight = `${stageHeight + innerHeight * (effect === 'A' ? 1.2 : 2.25)}px`;
      section.style.setProperty('--track-height', trackHeight);
      // Adjacent GSAP pins must measure again after this section changes height.
      if (lastTrackHeight !== trackHeight) {
        lastTrackHeight = trackHeight;
        refreshPins();
      }
      section.style.setProperty('--web-from-y', `${fromY}px`);
      section.classList.toggle('uses-js-timeline', !usesNative);

      bind(
        section.querySelector<HTMLElement>('.mango-cards__glow')!,
        'mango-circle',
        0,
        0.13,
        'cubic-bezier(0.16, 1, 0.3, 1)',
      );
      bind(
        section.querySelector<HTMLElement>('.mango-cards__web-motion')!,
        effect === 'A' ? 'mango-web-rise-rigid' : 'mango-web-rise',
        RISE_START,
        RISE_END,
      );
      bind(
        section.querySelector<HTMLElement>('.mango-cards__scroll-hint')!,
        'mango-hint-out',
        0.08,
        0.18,
      );
      if (effect === 'A' && slots.length && physicsStyle) {
        const webAnchor = section.querySelector<HTMLElement>('.mango-cards__web-anchor')!;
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
          section.dataset.physicsReady = 'true';
          section.dataset.hitAt = String(bake.hitAt);
          section.dataset.collisionCount = String(bake.contacts.length);
          const layer = section.querySelector<HTMLElement>('.mango-cards__contact-fx')!;
          layer.replaceChildren();
          for (const hit of bake.contacts) {
            const ring = document.createElement('span');
            ring.className = 'mango-cards__contact-ring';
            ring.dataset.contactKind = hit.kind;
            ring.style.setProperty('--contact-x', `${hit.x}px`);
            ring.style.setProperty('--contact-y', `${hit.y}px`);
            bind(ring, 'mango-contact-ring', hit.progress, Math.min(1, hit.progress + 0.045));
            layer.append(ring);
            for (const angle of [-160, -120, -80, -40]) {
              const spark = document.createElement('span');
              const radians = (angle * Math.PI) / 180;
              const distance = 24 + hit.strength * 30;
              spark.className = 'mango-cards__contact-spark';
              spark.style.setProperty('--contact-x', `${hit.x}px`);
              spark.style.setProperty('--contact-y', `${hit.y}px`);
              spark.style.setProperty('--spark-angle', `${angle}deg`);
              spark.style.setProperty('--spark-x', `${Math.cos(radians) * distance}px`);
              spark.style.setProperty('--spark-y', `${Math.sin(radians) * distance}px`);
              bind(spark, 'mango-contact-spark', hit.progress, Math.min(1, hit.progress + 0.035));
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
        const flight = slot.querySelector<HTMLElement>('.mango-cards__flight')!;
        const card = flight.querySelector<HTMLElement>('.mango-cards__card')!;
        bind(
          slot,
          'mango-enter',
          index * 0.025,
          0.1 + index * 0.025,
          'cubic-bezier(0.16, 1, 0.3, 1)',
        );
        bind(
          flight,
          effect === 'A' ? `${prefix}-flight-${index}` : 'mango-flight',
          effect === 'A' ? 0 : hit,
          effect === 'A' ? 1 : finish,
        );
        flight.style.setProperty('--kick-x', `${index % 2 ? 9 : -10}px`);
        flight.style.setProperty('--kick-r', `${index % 2 ? 4 : -5}deg`);
        flight.style.setProperty('--flight-x', `${effect === 'C' ? 24 : index % 2 ? 100 : -80}px`);
        flight.style.setProperty(
          '--flight-y',
          `${effect === 'A' ? (mobile ? -480 : -720) : effect === 'C' ? -115 : mobile ? -210 : -340}px`,
        );
        flight.style.setProperty('--flight-r', `${effect === 'C' ? -3 : index % 2 ? 17 : -18}deg`);
        if (effect === 'A') {
          bind(card, `${prefix}-fade-${index}`, 0, 1);
          bind(
            card.querySelector<HTMLElement>('.mango-cards__contact-edge')!,
            `${prefix}-edge-${index}`,
            0,
            1,
          );
        } else if (effect === 'B') bind(card, 'mango-hide', split, split + 0.001);
        else bind(card, 'mango-dissolve', split, finish, 'steps(32, end)');
        slot.querySelectorAll<HTMLElement>('.mango-cards__shard').forEach((shard, shardIndex) => {
          // All fragments detach at the same moment; their lifetimes vary slightly.
          bind(shard, 'mango-shatter', split, finish - (shardIndex % 5) * 0.007);
        });
        slot.querySelectorAll<HTMLElement>('.mango-cards__dust-particle').forEach((particle) => {
          const emission = Number(particle.style.getPropertyValue('--dust-emission'));
          const start = split + emission * (finish - split);
          bind(particle, 'mango-dust', start, Math.min(0.985, start + 0.11));
        });
      });
      section.classList.add('is-animated');

      bounds = {
        top: section.getBoundingClientRect().top + scrollY,
        distance: Math.max(1, section.offsetHeight - innerHeight),
      };
      landingFeedback.sync(clamp((scrollY - bounds.top) / bounds.distance));
      if (!usesNative) {
        // Collect animations once, then read inline timing variables. Pausing
        // and reading computed styles per particle would force repeated flushes.
        const byTarget = new Map<Element, Animation>();
        for (const animation of section.getAnimations({ subtree: true })) {
          const target = (animation.effect as KeyframeEffect | null)?.target;
          if (target instanceof Element) byTarget.set(target, animation);
        }
        animations = [...section.querySelectorAll<HTMLElement>('.mango-cards__motion')].flatMap(
          (element) => {
            const animation = byTarget.get(element);
            if (!animation) return [];
            return [
              {
                animation,
                start: Number(element.style.getPropertyValue('--motion-start')),
                end: Number(element.style.getPropertyValue('--motion-end')),
              },
            ];
          },
        );
        renderScene();
      }
    };
    const requestMeasure = () => {
      if (!resizeFrame) resizeFrame = requestAnimationFrame(measure);
    };

    measure();
    ScrollTrigger.addEventListener('refresh', requestMeasure);
    const observer = new ResizeObserver(requestMeasure);
    observer.observe(copy);
    observer.observe(list);
    window.addEventListener('resize', requestMeasure, { passive: true });
    reducedMotion.addEventListener('change', requestMeasure);
    window.addEventListener('scroll', requestScene, { passive: true });
    document.fonts.ready.then(() => {
      if (!disposed) requestMeasure();
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      cancelAnimationFrame(resizeFrame);
      cancelAnimationFrame(refreshFrame);
      ScrollTrigger.removeEventListener('refresh', requestMeasure);
      observer.disconnect();
      physicsStyle?.remove();
      section.querySelector('.mango-cards__contact-fx')?.replaceChildren();
      delete section.dataset.physicsReady;
      delete section.dataset.hitAt;
      delete section.dataset.collisionCount;
      for (const { animation } of animations) animation.cancel();
      window.removeEventListener('resize', requestMeasure);
      window.removeEventListener('scroll', requestScene);
      landingFeedback.destroy();
      reducedMotion.removeEventListener('change', requestMeasure);
      section.classList.remove('is-animated', 'uses-js-timeline');
      for (const element of section.querySelectorAll<HTMLElement>('.mango-cards__motion')) {
        element.classList.remove('mango-cards__motion');
      }
      animations = [];
    };
  }, [sectionRef, effect, sources]);
}

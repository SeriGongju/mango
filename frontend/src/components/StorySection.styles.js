import styled from "styled-components";
import pretendardUrl from "../assets/story/PretendardVariable.woff2?url";

export const StyledStorySection = styled.section`
  @font-face {
    font-family: Pretendard;
    src: url("${pretendardUrl}") format("woff2");
    font-style: normal;
    font-weight: 100 900;
    font-display: swap;
  }

  & {
    --story-header-height: var(--header-height, 144px);
    --story-viewport-height: calc(100svh - var(--story-header-height));
    --mango-accent: var(--color-primary);
    --mango-background: var(--color-primary-50);
    --mango-font:
      Pretendard, "Noto Sans KR", "Noto Sans CJK KR", "Apple SD Gothic Neo",
      "Malgun Gothic", NanumGothic, sans-serif;
    position: relative;
    font-family: var(--mango-font);
    color: var(--color-text-primary);
    background: var(--mango-background);
  }

  &,
  & *,
  & *::before,
  & *::after {
    box-sizing: border-box;
  }

  .mango-cards__stage {
    position: relative;
    overflow: clip;
  }

  .mango-cards__inner {
    position: relative;
    width: min(1440px, calc(100% - 48px));
    min-height: var(--story-viewport-height);
    margin-inline: auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: clamp(48px, 7vw, 100px);
  }

  .mango-cards__copy {
    position: relative;
    z-index: 2;
    flex: 1;
    min-width: 0;
  }

  .mango-cards__title {
    margin: 0;
    font-size: 32px;
    font-size: round(nearest, clamp(32px, 3.3vw, 52px), 4px);
    font-weight: 800;
    line-height: 1.2;
    letter-spacing: -0.025em;
  }

  .mango-cards__title__line {
    display: block;
    word-break: keep-all;
  }

  .mango-cards__title__line--accent {
    color: var(--color-primary);
  }

  .mango-cards__desc {
    margin: 16px 0 0;
    font-size: round(nearest, clamp(16px, 2.6vw, 20px), 4px);
    line-height: 1.4;
    letter-spacing: -0.025em;
    color: var(--color-text-secondary);
    word-break: keep-all;
  }

  .mango-cards__desc__line {
    display: block;
  }

  .mango-cards__desc strong {
    font-weight: 700;
  }

  .mango-cards__panel {
    position: relative;
    z-index: 1;
    flex: 1;
    max-width: 100%;
  }

  .mango-cards__glow {
    position: absolute;
    z-index: 0;
    left: 50%;
    top: 50%;
    width: 612px;
    height: 612px;
    border-radius: 50%;
    background: color-mix(in srgb, var(--color-primary) 10%, transparent);
    transform: translate(-50%, -50%);
    pointer-events: none;
  }

  .mango-cards__list {
    position: relative;
    z-index: 3;
    display: flex;
    flex-direction: column;
    gap: 24px;
  }

  .mango-cards__slot {
    --drop-tilt: -12deg;
    --bounce-tilt: 4deg;

    position: relative;
  }

  .mango-cards__flight {
    position: relative;
    transform-origin: 50% 70%;
  }

  .mango-cards__card {
    position: relative;
    width: 100%;
    padding: 24px;
    border-radius: 16px;
    background: var(--color-gray-0);
    transform-origin: center;
  }

  .mango-cards__card__head {
    position: relative;
    padding: 0 80px 16px 0;
    border-bottom: 1px solid var(--color-gray-200);
  }

  .mango-cards__card__en {
    margin: 0;
    font-size: 12px;
    font-weight: 700;
    line-height: 1.2;
    text-transform: uppercase;
    color: var(--color-primary);
  }

  .mango-cards__card__name {
    margin: 12px 0 0;
    font-size: 24px;
    font-weight: 800;
    line-height: 1.2;
  }

  .mango-cards__card__icon {
    position: absolute;
    right: 0;
    top: -15px;
    width: 67px;
    height: 88px;
    padding: 4px;
    object-fit: contain;
    pointer-events: none;
  }

  .mango-cards__card__desc {
    margin: 16px 0 0;
    font-size: 16px;
    line-height: 22px;
    color: var(--color-text-secondary);
    word-break: keep-all;
  }

  .mango-cards__card__desc strong {
    font-weight: 700;
  }

  .mango-cards__web-anchor {
    position: relative;
    z-index: 2;
    width: 464px;
    height: 636px;
    margin: 24px 0 0 -36px;
  }

  .mango-cards__web-motion {
    position: relative;
    width: 100%;
    height: 100%;
  }

  .mango-cards__web {
    position: relative;
    width: 100%;
    height: 100%;
    border-radius: 23px;
    overflow: hidden;
    background: var(--mango-accent);
    color: var(--color-text-white);
  }

  .mango-cards__web__copy {
    position: relative;
    z-index: 2;
    padding: 76px 40px 0 60px;
  }

  .mango-cards__web__title {
    margin: 0 0 20px;
    font-size: 40px;
    font-weight: 900;
    line-height: 1.3;
    letter-spacing: -0.025em;
  }

  .mango-cards__web__desc {
    margin: 20px 0 0;
    font-size: 16px;
    line-height: 1.4;
    letter-spacing: -0.025em;
    color: var(--color-text-color-gray-100);
  }

  .mango-cards__web__mark {
    position: absolute;
    z-index: 1;
    left: 28px;
    bottom: 0;
    margin: 0;
    font-size: 100px;
    line-height: 1.3;
    font-weight: 700;
    letter-spacing: 0;
  }

  .mango-cards__web__visual-wr {
    position: absolute;
    z-index: 2;
    left: 8px;
    top: 252px;
    width: 448px;
  }

  .mango-cards__web__visual {
    display: block;
    width: 100%;
    height: auto;
  }

  .mango-cards__fragments {
    position: absolute;
    z-index: 4;
    inset: 0;
    pointer-events: none;
    perspective: 900px;
  }

  .mango-cards__shard {
    position: absolute;
    inset: 0;
    opacity: 0;
    transform-origin: var(--origin-x) var(--origin-y);
  }

  .mango-cards__shard-surface {
    position: absolute;
    inset: 0;
    clip-path: var(--shard-clip);
  }

  .mango-cards__shard-copy {
    width: 100%;
    height: 100%;
  }

  .mango-cards__scroll-hint {
    display: none;
  }

  @keyframes mango-enter {
    from {
      opacity: 0;
      transform: translateY(28px) scale(0.78);
    }

    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  @keyframes mango-circle {
    from {
      opacity: 0;
      scale: 0.7;
    }

    to {
      opacity: 1;
      scale: 1;
    }
  }

  @keyframes mango-flight {
    0% {
      transform: translate(0, 0) rotate(0);
    }

    18% {
      transform: translate(var(--kick-x), -28px) rotate(var(--kick-r));
    }

    100% {
      transform: translate(var(--flight-x), var(--flight-y))
        rotate(var(--flight-r));
    }
  }

  @keyframes mango-hide {
    0% {
      opacity: 1;
    }

    0.01%,
    100% {
      opacity: 0;
    }
  }

  @keyframes mango-shatter {
    0% {
      opacity: 0;
      transform: translate3d(0, 0, 0) rotateX(0) rotateY(0) rotateZ(0) scale(1);
    }

    0.01% {
      opacity: 1;
    }

    65% {
      opacity: 0.85;
    }

    100% {
      opacity: 0;
      transform: translate3d(var(--shard-x), var(--shard-y), var(--shard-z))
        rotateX(var(--shard-rx)) rotateY(var(--shard-ry))
        rotateZ(var(--shard-rz)) scale(0.4);
    }
  }

  @keyframes mango-web-rise {
    0% {
      opacity: 0;
      transform: translateY(var(--web-from-y)) scale(0.9);
    }

    10% {
      opacity: 1;
    }

    93% {
      opacity: 1;
      transform: translateY(-7px) scale(1.015, 0.99);
    }

    100% {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  @keyframes mango-hint-out {
    from {
      opacity: 1;
    }

    to {
      opacity: 0;
    }
  }

  @media (prefers-reduced-motion: no-preference) {
    &.is-animated {
      height: var(--track-height, 300svh);
      view-timeline: --mango-progress block;
      view-timeline-inset: var(--story-header-height) 0px;
    }

    &.is-animated .mango-cards__stage {
      position: sticky;
      top: var(--sticky-top, var(--story-header-height));
      height: var(--stage-height, var(--story-viewport-height));
    }

    &.is-animated .mango-cards__inner {
      height: 100%;
      min-height: 0;
    }

    &.is-animated .mango-cards__web-anchor {
      position: absolute;
      left: 50%;
      top: calc(50% - 318px);
      margin: 0 0 0 -232px;
    }

    &.is-animated .mango-cards__scroll-hint {
      position: absolute;
      bottom: 24px;
      left: 50%;
      display: flex;
      align-items: center;
      gap: 12px;
      white-space: nowrap;
      color: var(--color-text-tertiary);
      font-size: 12px;
      transform: translateX(-50%);
    }

    .mango-cards__scroll-line {
      width: 1px;
      height: 22px;
      background: var(--color-primary-100);
    }

    &.is-animated .mango-cards__motion {
      animation-name: var(--motion-name);
      animation-duration: 1s;
      animation-timing-function: var(--motion-ease, linear);
      animation-fill-mode: both;
      animation-play-state: paused;
    }

    &.is-animated .mango-cards__shard {
      opacity: 1;
    }

    @supports ((animation-timeline: scroll()) and (animation-range: 0% 100%)) {
      &.is-animated:not(.uses-js-timeline) .mango-cards__motion {
        animation-timeline: --mango-progress;
        animation-range: contain calc(var(--motion-start) * 100%) contain
          calc(var(--motion-end) * 100%);
        animation-play-state: running;
        animation-duration: auto;
      }
    }
  }

  @media (max-width: 1100px) {
    .mango-cards__inner {
      gap: 48px;
      padding-inline: 0;
    }

    .mango-cards__panel {
      margin-inline: 36px;
    }

    .mango-cards__title {
      font-size: 36px;
    }

    .mango-cards__desc {
      font-size: 16px;
    }
  }

  @media (max-width: 767px) {
    .mango-cards__inner {
      width: calc(100% - 32px);
    }
  }

  @media (max-width: 900px) {
    .mango-cards__inner {
      flex-direction: column;
      align-items: stretch;
      justify-content: center;
      gap: 30px;
      padding-block: 92px 64px;
    }

    .mango-cards__copy {
      flex: none;
      width: 100%;
      max-width: 420px;
      margin-inline: auto;
    }

    .mango-cards__title {
      font-size: 28px;
      font-size: round(nearest, clamp(28px, 7.2vw, 36px), 4px);
      font-weight: 750;
    }

    .mango-cards__desc {
      margin-top: 16px;
      font-size: 14px;
      line-height: 1.45;
    }

    .mango-cards__panel {
      flex: none;
      align-self: center;
      width: min(100%, 380px);
      margin: 0;
    }

    .mango-cards__glow {
      width: 460px;
      height: 460px;
    }

    .mango-cards__list {
      gap: 10px;
    }

    &.is-animated .mango-cards__list,
    &.is-animated .mango-cards__contact-fx {
      clip-path: inset(-12px -100vw -100vh -100vw);
    }

    .mango-cards__card {
      padding: 16px 20px;
      border-radius: 14px;
    }

    .mango-cards__card__head {
      padding: 0 64px 12px 0;
    }

    .mango-cards__card__en {
      font-size: 12px;
    }

    .mango-cards__card__name {
      font-size: 20px;
      margin-top: 8px;
    }

    .mango-cards__card__icon {
      top: -13px;
      width: 57px;
      height: 75px;
    }

    .mango-cards__card__desc {
      margin-top: 12px;
      font-size: 14px;
      line-height: 1.5;
    }

    .mango-cards__web-anchor {
      width: 100%;
      height: 460px;
      margin: 20px 0 0;
    }

    .mango-cards__web {
      border-radius: 17px;
    }

    .mango-cards__web__copy {
      padding: 48px 28px 0;
    }

    .mango-cards__web__title {
      font-size: 32px;
    }

    .mango-cards__web__desc {
      margin-top: 12px;
      font-size: 14px;
    }

    .mango-cards__web__visual-wr {
      width: calc(100% + 12px);
      left: -6px;
      top: 188px;
    }

    .mango-cards__web__mark {
      left: 18px;
      right: auto;
      bottom: 6px;
      font-size: 72px;
    }

    &.is-animated .mango-cards__web-anchor {
      left: 0;
      top: 0;
      margin: 0;
    }
  }

  .mango-cards__card__icon-bg {
    fill: var(--color-text-secondary);
  }

  &[data-effect="C"] .mango-cards__flight > .mango-cards__card {
    mask-image: var(--dust-mask);
    mask-size: 100% 3300%;
    mask-position: 0 0;
    mask-repeat: no-repeat;
  }

  .mango-cards__dust {
    position: absolute;
    inset: 0;
    z-index: 4;
    pointer-events: none;
  }

  .mango-cards__dust-particle {
    position: absolute;
    left: var(--dust-left);
    top: var(--dust-top);
    width: var(--dust-size);
    height: var(--dust-size);
    border-radius: 1px;
    background: var(--dust-color);
    opacity: 0;
  }

  @keyframes mango-dissolve {
    0% {
      opacity: 1;
      mask-position: 0 0;
    }

    96.875% {
      opacity: 1;
    }

    100% {
      opacity: 0;
      mask-position: 0 100%;
    }
  }

  @keyframes mango-dust {
    0% {
      opacity: 0;
      transform: translate(0, 0) rotate(0) scale(1);
    }

    0.01%,
    20% {
      opacity: 1;
    }

    50% {
      opacity: 0.8;
      transform: translate(
          calc(var(--dust-x) * 0.4),
          calc(var(--dust-y) * 0.65)
        )
        rotate(calc(var(--dust-rotation) * 0.6)) scale(0.65);
    }

    75% {
      opacity: 0.4;
    }

    100% {
      opacity: 0;
      transform: translate(var(--dust-x), var(--dust-y))
        rotate(var(--dust-rotation)) scale(0.15);
    }
  }

  &[data-effect="A"] .mango-cards__flight {
    transform-origin: 50% 50%;
  }

  .mango-cards__contact-edge {
    position: absolute;
    inset: 0;
    border: 2px solid color-mix(in srgb, var(--color-primary) 70%, transparent);
    border-radius: inherit;
    box-shadow: 0 8px 24px
      color-mix(in srgb, var(--color-primary) 15%, transparent);
    opacity: 0;
    pointer-events: none;
  }

  .mango-cards__contact-fx {
    position: absolute;
    inset: 0;
    z-index: 5;
    pointer-events: none;
  }

  .mango-cards__contact-ring,
  .mango-cards__contact-spark {
    position: absolute;
    left: var(--contact-x);
    top: var(--contact-y);
    opacity: 0;
    pointer-events: none;
  }

  .mango-cards__contact-ring {
    width: 48px;
    height: 48px;
    margin: -24px 0 0 -24px;
    border: 1.5px solid
      color-mix(in srgb, var(--color-primary) 65%, transparent);
    border-radius: 50%;
  }

  .mango-cards__contact-spark {
    width: 13px;
    height: 2px;
    border-radius: 2px;
    background: var(--mango-accent);
    transform-origin: 0 50%;
  }

  @keyframes mango-contact-ring {
    0% {
      opacity: 0;
      transform: scale(0.2);
    }

    0.01% {
      opacity: 0.65;
    }

    100% {
      opacity: 0;
      transform: scale(1.5);
    }
  }

  @keyframes mango-contact-spark {
    0% {
      opacity: 0;
      transform: translate(0, 0) rotate(var(--spark-angle)) scaleX(0.6);
    }

    0.01% {
      opacity: 0.85;
    }

    100% {
      opacity: 0;
      transform: translate(var(--spark-x), var(--spark-y))
        rotate(var(--spark-angle)) scaleX(0.1);
    }
  }

  @keyframes mango-web-rise-rigid {
    0% {
      opacity: 0;
      transform: translateY(var(--web-from-y)) scale(0.9);
    }

    20% {
      opacity: 1;
    }

    100% {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  .mango-cards__landing {
    position: relative;
    width: 100%;
    height: 100%;
    transform-origin: 50% 50%;
  }

  .mango-cards__landing-ring {
    position: absolute;
    inset: 0;
    border: 2px solid color-mix(in srgb, var(--color-primary) 50%, transparent);
    border-radius: 50%;
    opacity: 0;
    pointer-events: none;
  }

  .mango-cards__landing-burst {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }

  .mango-cards__landing-particle {
    position: absolute;
    left: calc(50% - 3px);
    top: calc(50% - 3px);
    width: var(--burst-size);
    height: var(--burst-size);
    border-radius: 50%;
    background: var(--mango-accent);
    opacity: 0;
  }

  .mango-cards__landing-particle:nth-child(3n) {
    height: 3px;
    width: 10px;
    border-radius: 2px;
  }

  & ::selection {
    color: var(--color-text-primary);
    background: var(--color-primary-100);
  }

  .mango-cards__slot:nth-child(even) {
    --drop-tilt: 10deg;
    --bounce-tilt: -3deg;
  }

  @keyframes mango-card-drop {
    0% {
      opacity: 0;
      transform: translateY(-180px) rotate(var(--drop-tilt));
      animation-timing-function: ease-in;
    }

    12% {
      opacity: 1;
    }

    48% {
      opacity: 1;
      transform: translateY(0) rotate(var(--drop-tilt));
      animation-timing-function: ease-out;
    }

    66% {
      transform: translateY(-22px) rotate(var(--bounce-tilt));
      animation-timing-function: ease-in;
    }

    83% {
      transform: translateY(0) rotate(0deg);
      animation-timing-function: ease-out;
    }

    92% {
      transform: translateY(-5px) rotate(0deg);
      animation-timing-function: ease-in;
    }

    100% {
      opacity: 1;
      transform: translateY(0) rotate(0deg);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .mango-cards__fragments {
      display: none;
    }

    .mango-cards__inner {
      padding-block: 100px 64px;
    }

    .mango-cards__dust {
      display: none;
    }

    &[data-effect="C"] .mango-cards__flight > .mango-cards__card {
      mask-image: none;
    }

    .mango-cards__contact-edge,
    .mango-cards__contact-fx {
      display: none;
    }

    .mango-cards__landing-ring,
    .mango-cards__landing-burst {
      display: none;
    }
  }
  .mango-cards__web {
    position: relative;
  }

  .mango-cards__web__logo {
    position: absolute;
    right: clamp(20px, 3vw, 36px);
    bottom: clamp(20px, 3vw, 36px);
    display: block;
    width: clamp(96px, 11vw, 140px);
    height: auto;
    pointer-events: none;
  }

  .mango-cards__web__title + h3 {
    margin-top: 0;
  }

  .mango-cards__web__copy > h3 {
    margin-bottom: 0;
  }

  .mango-cards__web__copy > h3 + .mango-cards__web__desc {
    margin-top: 12px;
  }
`;

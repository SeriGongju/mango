import styled from "styled-components";

export const StyledSellerServiceSection = styled.section`
  & {
    --seller-accent: var(--color-primary);
    --seller-card-height: 64px;

    box-sizing: border-box;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-items: center;
    width: 100%;
    min-height: 100svh;
    padding-block: 48px;
    color: var(--color-text-secondary);
    font-family: Pretendard, system-ui, sans-serif;
  }

  & *,
  & *::before,
  & *::after {
    box-sizing: border-box;
  }

  &.seller-service--stepped {
    min-height: calc(100dvh - var(--seller-header-height));
    padding-block: 32px;
  }

  &.seller-service--stepped .seller-service__char {
    display: inline-block;
  }

  &.seller-service--stepped .seller-service__step {
    background-color: color-mix(
    in srgb,
  var(--color-secondary-25),
  var(--color-gray-0) var(--seller-focus)
    );
  }
  &.seller-service--stepped .seller-service__char,
  &.seller-service--touch-motion .seller-service__char {
    display: inline-block;
  }

  &.seller-service--stepped .seller-service__step,
  &.seller-service--touch-motion .seller-service__step {
    background-color: color-mix(
       in srgb,
  var(--color-secondary-25),
  var(--color-gray-0) var(--seller-focus)
      transparent
    );
  }
  &.seller-service--touch-motion .seller-service__step {
    --step-active: 0;
    --step-focus: 0;
  }
  .seller-service__inner.layout-inner {
    width: min(1440px, calc(100% - 48px));
    margin-inline: auto;
    padding-inline: 0;
  }

  .seller-service__header {
    margin-bottom: clamp(32px, 6vh, 68px);
    text-align: center;
  }

  .seller-service__eyebrow {
    margin: 0 0 12px;
    color: var(--seller-accent);
    font-size: 16px;
    font-weight: 700;
  }

  .seller-service__header h2,
  .seller-service__copy h3 {
    margin: 0;
    line-height: 1.25;
    letter-spacing: -0.045em;
    word-break: keep-all;
  }

  .seller-service__header h2 {
    font-size: round(clamp(24px, 3.3vw, 52px), 4px);
  }

  .seller-service__emphasis {
    position: relative;
    display: inline-block;
    isolation: isolate;
  }

  .seller-service__highlight {
    position: absolute;
    z-index: -1;
    inset: 57% -0.08em 3%;
    border-radius: 4px;
    background: var(--color-primary-100);
    transform-origin: left center;
  }

  .seller-service__content {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: center;
    gap: clamp(32px, 7vw, 110px);
  }

  .seller-service__copy h3 {
    font-size: round(clamp(20px, 2.6vw, 32px), 4px);
  }

  .seller-service__header h2 + p,
  .seller-service__copy p:last-child {
    margin: 16px 0 0;
    color: var(--color-text-secondary);
    line-height: 1.65;
    font-size: round(nearest, clamp(16px, 2.6vw, 20px), 4px);
  }

  .seller-service__copy p:last-child {
    max-width: 46ch;
    font-size: round(clamp(14px, 2.6vw, 16px), 4px);
  }

  .seller-service__steps {
    position: relative;
    display: grid;
    gap: 12px;
    margin: 0;
    padding: 0 0 0 28px;
    list-style: none;
  }

  .seller-service__step {
    --step-active: 1;

    position: relative;
    display: flex;
    align-items: center;
    min-height: var(--seller-card-height);
    padding: 12px 16px;
    border-radius: 8px;
    background-color: color-mix(
    in srgb,
  var(--color-secondary-25),
  var(--color-gray-0) var(--seller-focus)
    );
    font-weight: 650;
  }

  .seller-service__step::before,
  .seller-service__step::after {
    position: absolute;
    z-index: 1;
    top: 50%;
    left: -28px;
    width: 12px;
    aspect-ratio: 1;
    border-radius: 50%;
    transform: translateY(-50%);
    content: "";
  }

  .seller-service__step::before {
    border: 1px solid var(--color-gray-200);
    background: var(--color-gray-100);
  }

  .seller-service__step::after {
    background: var(--seller-accent);
    opacity: var(--step-active);
  }

  .seller-service__step-label {
    display: inline-flex;
    align-items: baseline;
    gap: 12px;
    color: var(--color-text-primary);
    font-size: 16px;
  }

  .seller-service__step-subtext {
    color: var(--color-text-secondary);
    font-size: round(clamp(14px, 2.6vw, 16px), 4px);
    font-weight: 500;
  }

  .seller-service__line {
    position: absolute;
    inset: calc(var(--seller-card-height) / 2) auto
      calc(var(--seller-card-height) / 2) 5px;
    width: 2px;
    background: var(--color-gray-200);
    pointer-events: none;
  }

  .seller-service__line-fill {
    display: block;
    width: 100%;
    height: 100%;
    background: var(--seller-accent);
    transform-origin: top;
  }

  .seller-service__sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
    @media (min-width: 768px) and (prefers-reduced-motion: no-preference) {
  &.seller-service--stepped .seller-service__steps {
    /* 카드가 오른쪽으로 움직일 공간 */
    padding-inline-end: 12px;
  }

  &.seller-service--stepped .seller-service__step {
    --seller-focus: clamp(0, var(--step-focus, 0), 1);

    background-color: color-mix(
      in srgb,
  var(--color-secondary-25),
  var(--color-gray-0) var(--seller-focus)
    );

    box-shadow:
      inset 0 0 0 1px color-mix(
        in srgb,
        var(--color-primary-100) calc(var(--seller-focus) * 100%),
        var(--color-gray-200)
      ),
      0 8px 24px rgb(24 59 86 / calc(var(--seller-focus) * 0.12));

    /* 카드만 이동하고 타임라인 점은 제자리에 유지 */
    translate: calc(var(--seller-focus) * 12px) 0;
  }

  &.seller-service--stepped .seller-service__step::before,
  &.seller-service--stepped .seller-service__step::after {
    translate: calc(var(--seller-focus) * -12px) 0;
  }

  &.seller-service--stepped .seller-service__step-label {
    flex-direction: column;
    gap: 4px;
    line-height: 1.4;
  }
}
  @media (width < 768px) {
    &,
    &.seller-service--stepped {
      min-height: auto;
      padding-block: 40px;
    }

    .seller-service__inner.layout-inner {
      width: calc(100% - 32px);
    }

    .seller-service__header {
      margin-bottom: 32px;
    }

    .seller-service__content {
      grid-template-columns: minmax(0, 1fr);
      gap: 24px;
    }
    .seller-service__eyebrow {
      font-size: 12px;
    }

    .seller-service__step-label {
      flex-wrap: wrap;
      column-gap: 12px;
      row-gap: 4px;
      min-width: 0;
      overflow-wrap: anywhere;
    }
  }
    .seller-service__viewport {
  min-width: 0;
}

.seller-service__card-image {
  display: none;
}

&.seller-service--deck .seller-service__viewport {
  overflow: hidden;
}

&.seller-service--deck .seller-service__steps {
  --seller-slide: 0;
  --seller-card-width: 78%;
  --seller-card-gap: 16px;

  display: flex;
  gap: var(--seller-card-gap);
  padding: 0 0 16px;
  transform: translateX(
    calc(-1 * var(--seller-slide) * (var(--seller-card-width) + var(--seller-card-gap)))
  );
}

&.seller-service--deck .seller-service__step {
  --step-focus: 0;
  --seller-focus: calc(var(--step-focus) * 100%);

  flex: 0 0 var(--seller-card-width);
  flex-direction: column;
  align-items: stretch;
  justify-content: space-between;
  gap: 20px;
  min-height: clamp(264px, 45dvh, 416px);
  padding: clamp(20px, 2.4vw, 36px);
  border-radius: 16px;
  background-color: color-mix(
   in srgb,
  var(--color-secondary-25),
  var(--color-gray-0) var(--seller-focus)
  );
  translate: 0 calc((1 - var(--step-focus)) * 16px);
}

&.seller-service--deck .seller-service__step::before,
&.seller-service--deck .seller-service__step::after,
&.seller-service--deck .seller-service__line {
  display: none;
}

&.seller-service--deck .seller-service__step-label {
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  color: var(--color-secondary);
  font-size: round(clamp(20px, 2.6vw, 32px), 4px);
  line-height: 1.15;
}

&.seller-service--deck .seller-service__card-image {
  display: block;
  width: 100%;
  height: clamp(128px, 26dvh, 240px);
  object-fit: contain;
  object-position: center bottom;
}
`;

import styled, { keyframes } from "styled-components";

const scrollArrowBounce = keyframes`
 0%, 100% { transform: translateY(0) rotate(45deg); }
  42% { transform: translateY(8px) rotate(45deg); }
  68% { transform: translateY(2px) rotate(45deg); }
  84% { transform: translateY(4px) rotate(45deg); }
`;

export const StyledHeroSection = styled.section`
  & {
    --hero-header-height: var(--header-height, 144px);
    --hero-screen-height: calc(100dvh - var(--hero-header-height));
    --hero-scroll-distance: clamp(220px, 28svh, 360px);
    --hero-gutter: max(24px, calc((100% - 1440px) / 2));
    --hero-content-width: min(1440px, calc(100% - 48px));

    background: var(--color-secondary-25);
    color: var(--color-secondary);
    font-family: Pretendard, system-ui, sans-serif;
  }

  .mango-hero__stage {
    position: relative;
    isolation: isolate;
    box-sizing: border-box;
    display: grid;
    grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.35fr);
    grid-template-areas: "intro car";
    align-items: center;
    gap: clamp(24px, 5vw, 80px);
    width: 100%;
    min-height: var(--hero-screen-height);
    padding-block: 48px;
    padding-inline: 24px;
    padding-inline: round(nearest, var(--hero-gutter), 4px);
    overflow: clip;
  }

  .mango-hero__intro {
    position: relative;
    z-index: 1;
    grid-area: intro;
    display: grid;
    gap: 20px;
    min-width: 0;
    text-align: left;
  }

  .mango-hero__intro h1,
  .mango-hero__intro p {
    margin: 0;
    word-break: keep-all;
  }

  .mango-hero__intro h1 {
    color: inherit;
    font-size: 28px;
    font-size: round(nearest, clamp(28px, 3.4vw, 56px), 4px);
    font-weight: 500;
    line-height: 1.16;
    letter-spacing: -0.055em;
  }

  .mango-hero__intro strong {
    color: inherit;
    font-weight: 750;
  }

  .mango-hero__intro p {
    font-size: 16px;
    font-size: round(nearest, clamp(16px, 1.3vw, 32px), 4px);
    font-weight: 600;
    line-height: 1.4;
  }

  .mango-hero__car {
    position: relative;
    z-index: 2;
    grid-area: car;
    width: 100%;
    aspect-ratio: 2 / 1;
    container-type: inline-size;
    pointer-events: none;
  }

  .mango-hero__car-body,
  .mango-hero__car-shadow {
    position: absolute;
    inset: 0;
  }

  .mango-hero__car-image {
    position: absolute;
    top: 50%;
    left: 50%;
    display: block;
    width: 50cqw;
    max-width: none;
    height: 100cqw;
    object-fit: contain;
    transform: translate(-50%, -50%) rotate(-90deg);
  }

  .mango-hero__car-shadow,
  .mango-hero__car-trail,
  .mango-hero__words,
  .mango-hero__guide {
    display: none;
  }

  @media (max-width: 767px) {
    & {
      --hero-gutter: 16px;
    }

    .mango-hero__stage {
      grid-template-columns: minmax(0, 1fr);
      grid-template-areas:
        "intro"
        "car";
      align-content: center;
      gap: 24px;
    }

    .mango-hero__intro p br {
      display: none;
    }
  }

  @media (prefers-reduced-motion: no-preference) {
    & {
      height: calc(var(--hero-screen-height) + var(--hero-scroll-distance));
    }

    .mango-hero__stage {
      position: sticky;
      top: var(--hero-header-height);
      height: var(--hero-screen-height);
      padding-block: 0;
    }

    .mango-hero__words,
    .mango-hero__guide {
      position: absolute;
      inset-inline: 0;
      pointer-events: none;
    }

    .mango-hero__words {
      z-index: 0;
      top: 50%;
      display: flex;
      width: var(--hero-content-width);
      margin-inline: auto;
      transform: translateY(-50%);
      font-size: 32px;
      font-size: round(nearest, clamp(32px, 5vw, 100px), 4px);
      font-weight: 600;
      line-height: 1;
      letter-spacing: -0.065em;
    }

    .mango-hero__car-shadow {
      display: block;
      opacity: 0.16;
      filter: brightness(0) blur(12px);
    }

    .mango-hero__car-trail {
      position: absolute;
      top: 28%;
      left: 82%;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      width: 62%;
      height: 44%;
      opacity: 0;
    }

    .mango-hero__car-trail span {
      height: 1px;
      background: linear-gradient(
        90deg,
        color-mix(in srgb, var(--color-secondary) 36%, transparent),
        transparent
      );
    }

    .mango-hero__car-trail span:nth-child(2) {
      width: 66%;
      margin-inline-start: 0;
      margin-inline-start: round(nearest, 8%, 4px);
    }

    .mango-hero__car-trail span:last-child {
      width: 84%;
    }

    .mango-hero__guide {
      z-index: 3;
      bottom: 5%;
      display: grid;
      justify-items: center;
      gap: 10px;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.18em;
    }

    .mango-hero__guide span {
      width: 8px;
      height: 8px;
      border-right: 2px solid currentColor;
      border-bottom: 2px solid currentColor;
      transform: rotate(45deg);
      animation: ${scrollArrowBounce} 1.2s ease-in-out infinite;
    }
  }
  @media (max-width: 767px) and (prefers-reduced-motion: no-preference) {
    & {
      --hero-content-width: calc(100% - 32px);
      --hero-screen-height: calc(100svh - var(--hero-header-height));
      --hero-scroll-distance: clamp(160px, 28svh, 240px);
    }

    .mango-hero__stage {
      position: sticky;
      grid-template-rows: auto auto;
      grid-template-areas:
        "intro"
        "car";
      align-content: center;
      row-gap: 24px;
      padding-block: 24px 64px;
      padding-inline: 16px;
    }

    .mango-hero__intro {
      gap: 12px;
    }

    .mango-hero__car {
      justify-self: center;
      width: min(100%, 440px, 44svh);
    }

    .mango-hero__words {
      position: static;
      grid-area: car;
      align-self: center;
      justify-self: center;
      justify-content: center;
      width: 100%;
      margin: 0;
      transform: none;
      text-align: center;
      font-size: clamp(24px, 7vw, 44px);
      font-size: round(nearest, clamp(24px, 7vw, 44px), 4px);
    }

    .mango-hero__words span {
      max-width: 14ch;
    }

    .mango-hero__guide {
      bottom: 16px;
      gap: 8px;
    }
  }
`;

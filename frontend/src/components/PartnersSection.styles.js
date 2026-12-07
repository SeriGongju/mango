import styled from "styled-components";

export const StyledPartnersSection = styled.section`
  & {
    position: relative;
    isolation: isolate;
    display: grid;
    align-items: center;
    min-height: min(820px, 100svh);
    overflow: clip;
    padding-block: 48px;
    padding-block: round(nearest, clamp(48px, 8vw, 104px), 4px);
    box-sizing: border-box;
    background: var(--color-gray-0);
    color: var(--color-text-primary);
    margin: 100px 0px;
    min-height: 288px;
    row-gap: 32px;
  }

  .partners__marquee {
    position: absolute;
    z-index: -1;
    inset: 0;
    display: grid;
    align-content: space-evenly;
    pointer-events: none;
    user-select: none;
    align-content: center;
    column-gap: clamp(20px, 2.5vw, 48px);
  }

  .partners__track {
    display: flex;
    width: max-content;
    animation: partners-slide 32s linear infinite;
  }

  .partners__row:nth-child(even) .partners__track {
    animation-direction: reverse;
    animation-duration: 38s;
  }

  .partners__group {
    min-width: 100cqi;
    display: flex;
    flex: 0 0 auto;
    align-items: center;
    justify-content: space-around;
    gap: clamp(32px, 7vw, 62px);
    min-width: 100vw;
    padding-inline: 20px;
    padding-inline: round(nearest, clamp(20px, 3.5vw, 52px), 4px);
    box-sizing: border-box;
    color: var(--color-text-white);
    font-size: 24px;
    font-size: round(nearest, clamp(24px, 3.1vw, 36px), 4px);
    font-weight: 750;
    letter-spacing: -0.04em;
    white-space: nowrap;
  }

  .partners__inner {
    grid-area: 1 / 1;
    min-width: 0;
  }

  .partners__feature {
    display: grid;
    justify-items: center;
    gap: 16px;
    padding: 16px;
    padding: round(nearest, clamp(16px, 2vw, 20px), 4px);
    box-sizing: border-box;
    background: var(--color-secondary);
    color: var(--color-text-white);
    text-align: center;
  }

  .partners__feature h2 {
    margin: 0;
    color: inherit;
    font-size: 28px;
    font-weight: 700;
    line-height: 1.14;
    letter-spacing: -0.045em;
    word-break: keep-all;
  }

  .partners__image {
    display: block;
    width: 100%;
    aspect-ratio: 1;
    max-width: 240px;
    object-fit: contain;
  }

  .partners__count,
  .partners__names {
    margin: 0;
  }

  .partners__count strong {
    color: var(--color-primary);
    font-size: 20px;
  }

  .partners__names {
    color: var(--color-secondary-50);
    font-size: 12px;
    line-height: 1.55;
  }

  @keyframes partners-slide {
    to {
      transform: translateX(-50%);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .partners__track {
      animation: none;
    }
  }

  & {
    min-height: auto;
    padding-block: 24px;
    padding-block: round(nearest, clamp(24px, 3vw, 40px), 4px);
  }

  .partners__image {
    max-width: clamp(100px, 10vw, 144px);
  }

  .partners__marquee {
    width: 100%;
    margin-inline: auto;
    overflow: hidden;
    container-type: inline-size;
  }

  .partners__group {
    min-width: 100cqi;
    gap: clamp(16px, 3vw, 56px);
  }

  .partners__logo {
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: clamp(108px, 12vw, 160px);
    height: 44px;
  }

  .partners__logo img {
    display: block;
    width: min(100%, 136px);
    height: 32px;
    object-fit: contain;
  }

  .partners__names {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: 0;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  & {
    grid-template-columns: minmax(0, 1fr);
    min-height: auto;
  }

  .partners__marquee,
  .partners__inner {
    grid-area: 1 / 1;
    min-width: 0;
  }

  .partners__marquee {
    position: relative;
    inset: auto;
    width: 100%;
    margin-inline: auto;
    overflow: hidden;
    container-type: inline-size;

    grid-template-rows: repeat(4, 44px);
    row-gap: clamp(16px, 2vw, 24px);
    align-content: center;
  }

  @media (hover: hover) {
    &:hover .partners__track {
      animation-play-state: paused;
    }
  }
  & {
    display: grid;
    row-gap: 32px;
  }

  & > .partners__inner {
    grid-area: 1 / 1;
  }

  & > .partners__marquee {
    grid-area: 2 / 1;
  }
  .partners__row--network .partners__logo img {
    display: block;
    width: 160px;
    max-width: 100%;
    height: auto;
    max-height: none;
  }
`;

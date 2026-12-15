import styled from "styled-components";

export const StyledGlobalNetworkSection = styled.section`
  & {
    --network-accent: var(--color-secondary);
    --network-header-height: var(--header-height, 144px);
    --network-viewport-height: calc(100svh - var(--network-header-height));

    position: relative;
    box-sizing: border-box;
    width: 100%;
    padding-block: 56px;
    overflow: clip;
    color: var(--color-text-primary);
  }

  .global-network__inner.layout-inner {
    position: relative;
    box-sizing: border-box;
    width: min(1440px, calc(100% - 48px));
    margin-inline: auto;
    padding-inline: 0;
  }

  .global-network__title {
    margin: 0 0 32px;
    color: var(--network-accent);
    font-size: round(clamp(20px, 2.6vw, 24px), 4px);
    letter-spacing: -0.045em;
  }

  .global-network__scenes {
    display: grid;
    gap: 40px;
  }

  .global-network__scene {
    display: grid;
    min-width: 0;
    gap: 20px;
  }

  .global-network__scene h3 {
    margin: 0;
    color: inherit;
    font-size: 28px;
    font-size: round(clamp(20px, 3.3vw, 52px), 4px);
    line-height: 1.13;
    letter-spacing: -0.055em;
    word-break: keep-all;
  }

  .global-network__photo {
    width: 100%;
    aspect-ratio: 4 / 3;
    overflow: hidden;
    background: var(--color-secondary-50);
  }

  .global-network__photo img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .global-network__details p {
    margin: 0;
    line-height: 1.6;
    word-break: keep-all;
  }

  .global-network__details .global-network__label {
    margin-bottom: 12px;
    color: var(--network-accent);
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.07em;
  }
  .global-network__details > h2 {
    margin: 0;
    font-size: round(nearest, clamp(16px, 2.6vw, 20px), 4px);
  }

  .global-network__details .global-network__address {
    margin-top: 16px;
    color: var(--color-text-secondary);
    font-size: round(clamp(14px, 2.6vw, 16px), 4px);
    overflow-wrap: anywhere;
  }

  .global-network__number {
    display: none;
  }

  @media (max-width: 767px) {
    .global-network__inner.layout-inner {
      width: calc(100% - 32px);
    }
    .global-network__title {
      margin-bottom: 12px;
    }
    .global-network__details .global-network__address {
      margin-top: 8px;
    }
  }

  @media (min-width: 900px) and (min-height: 720px) and (prefers-reduced-motion: no-preference) {
    & {
      padding-block: 0;
    }

    .global-network__inner {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      align-items: center;
      min-height: var(--network-viewport-height);
    }

    .global-network__title {
      position: absolute;
      z-index: 2;
      inset-inline-start: 0;
      inset-block-end: calc(50% + clamp(16px, 1.87vw, 29.4px) + 12px);
      margin: 0;
      font-size: round(clamp(16px, 2.6vw, 24px), 4px);
      line-height: 1.2;
    }

    .global-network__scenes {
      grid-template-columns: minmax(0, 1fr);
      gap: 0;
    }

    .global-network__scene {
      grid-area: 1 / 1;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr) minmax(0, 1fr);
      align-items: center;
      gap: clamp(20px, 3.4vw, 40px);
    }

    .global-network__photo {
      height: min(650px, calc(var(--network-viewport-height) * 0.7));
      aspect-ratio: auto;
    }

    .global-network__number {
      position: absolute;
      inset-block-end: clamp(24px, 5svh, 56px);
      inset-inline-start: 0;
      display: block;
      color: var(--network-accent);
      font-size: 52px;
      font-size: round(nearest, clamp(52px, 6.5vw, 72px), 4px);
      font-weight: 700;
      line-height: 1;
      font-variant-numeric: tabular-nums;
    }
  }
`;

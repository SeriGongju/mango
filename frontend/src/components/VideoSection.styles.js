import styled from "styled-components";

export const StyledVideoSection = styled.section`
  & {
    position: relative;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: center;
    gap: 24px;
    padding: 56px 0;
    overflow: hidden;
    color: var(--color-text-primary);
  }

  .video-section__copy {
    display: grid;
    gap: 6px;
    margin-block: 0;
    font-size: clamp(28px, 3.8vw, 64px);
    line-height: 1.14;
    letter-spacing: -0.055em;
    text-align: center;
    word-break: keep-all;
  }

  .video-section__copy.layout-inner {
    box-sizing: border-box;
    width: min(1440px, calc(100% - 48px));
    margin-inline: auto;
    padding-inline: 0;
  }

  .video-section__label {
    margin: 0;
    color: var(--color-primary);
    font-size: 18px;
    font-weight: 750;
    letter-spacing: 0.08em;
  }

  & h1.video-section__headline {
    display: grid;
    gap: 0.28em;
    margin: 0;
    color: var(--color-text-primary);
    font: inherit;
  }

  & h1.video-section__headline span {
    color: inherit;
  }

  .video-section__headline-row {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.24em;
  }

  .video-section__slot {
    display: none;
  }

  .video-section__frame {
    aspect-ratio: 16 / 9;
    overflow: hidden;
    border-radius: 8px;
    background: var(--color-text-primary);
  }

  .video-section__frame video {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  @media (max-width: 767px) {
    .video-section__copy.layout-inner {
      width: calc(100% - 32px);
    }
  }

  @media (min-width: 768px) and (min-height: 500px) and (prefers-reduced-motion: no-preference) {
    & {
      align-content: start;
      height: 100svh;
      padding-block: 0;
    }

    .video-section__copy {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      align-items: start;
      gap: clamp(24px, 4vw, 80px);
      padding-block-start: clamp(64px, 20svh, 180px);
      font-size: clamp(24px, 3.5vw, 68px);
      text-align: left;
    }

    .video-section__label {
      margin-top: 0.4em;
    }

    .video-section__headline-row {
      justify-content: flex-start;
    }

    .video-section__slot {
      display: block;
      flex: 0 0 clamp(42px, 6vw, 116px);
      aspect-ratio: 2.25 / 1;
    }

    .video-section__frame.layout-inner {
      position: absolute;
      z-index: 1;
      inset: 0;
      width: 100%;
      max-width: none;
      margin-inline: 0;
      aspect-ratio: auto;
      transform-origin: center;
    }
  }
`;

import styled from "styled-components";

export const StyledClosingSection = styled.section`
  color: var(--color-text-primary);
  font-family: Pretendard, system-ui, sans-serif;

  .closing__inner.layout-inner {
    box-sizing: border-box;
    width: calc(100% - 48px);
    max-width: 1440px;
    margin-inline: auto;
    padding-inline: 0;
  }

  .closing__profile {
    display: flex;
    align-items: center;
    gap: clamp(16px, 2vw, 24px);
  }

  .closing__avatar {
    flex-shrink: 0;
    width: clamp(72px, 9vw, 132px);
    aspect-ratio: 1;
    border-radius: 50%;
    background: #fff;
    object-fit: contain;
  }

  .closing__identity h2 {
    margin: 0;
    font-size: clamp(24px, 2.5vw, 36px);
    line-height: 1.2;
    letter-spacing: -0.035em;
  }

  .closing__identity p {
    margin: 6px 0 0;
    color: var(--color-text-secondary);
    font-size: clamp(14px, 1.5vw, 18px);
  }

  .closing__subscribe {
    flex-shrink: 0;
    margin-inline-start: auto;
    padding: 12px 20px;
    border: 1px solid #e5e5e5;
    border-radius: 999px;
    background: #0f0f0f;
    color: #f1f1f1;
    font-size: 14px;
    font-weight: 700;
    text-decoration: none;
    transition: opacity 400ms ease-in-out;
  }

  .closing__subscribe:hover {
    opacity: 0.85;
  }

  .closing__nav {
    display: flex;
    gap: 8px;
    margin-top: clamp(24px, 3vw, 40px);
    padding-inline: 4px;
    border-bottom: 1px solid #e2e2e2;
    overflow-x: auto;
  }

  .closing__nav a {
    flex-shrink: 0;
    padding: 9px 14px 14px;
    border-bottom: 3px solid transparent;
    color: var(--color-text-tertiary);
    font-size: 15px;
    font-weight: 600;
    text-decoration: none;
  }

  .closing__nav a:hover,
  .closing__nav a:active,
  .closing__nav a:focus-visible,
  .closing__nav .closing__nav-current {
    color: var(--color-text-primary);
  }

  .closing__nav .closing__nav-current {
    border-bottom-color: var(--color-text-primary);
  }

  .closing__featured {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    margin-top: clamp(24px, 3vw, 36px);
    scroll-margin-top: 88px;
  }

  .closing__copy h3 {
    margin: 0;
    font-size: round(clamp(20px, 2.6vw, 32px), 4px);
  }

  .closing__copy p {
    font-size: round(clamp(14px, 2.6vw, 16px), 4px);
  }

  .closing__media {
    position: relative;
    width: 100%;
    aspect-ratio: 21 / 9;
    overflow: hidden;
    border-radius: 12px;
    background: #17191c;
  }

  .closing__media video {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  .closing__play {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    width: 100%;
    padding: 0;
    border: 0;
    background: transparent;
    cursor: pointer;
  }

  .closing__play span {
    display: grid;
    place-items: center;
    width: 52px;
    aspect-ratio: 1;
    border-radius: 50%;
    background: rgb(23 25 28 / 82%);
    color: #fff;
    font-size: 18px;
  }

  .closing__play:hover span {
    background: #17191c;
  }

  :is(.closing__nav a, .closing__subscribe):focus-visible {
    outline: 2px solid var(--color-text-primary);
    outline-offset: 3px;
  }

  .closing__play:focus-visible {
    outline: 2px solid #fff;
    outline-offset: -5px;
  }

  @media (max-width: 767px) {
    .closing__inner.layout-inner {
      width: calc(100% - 32px);
    }

    .closing__subscribe {
      padding: 9px 12px;
      font-size: 13px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .closing__subscribe {
      transition: none;
    }
  }
`;

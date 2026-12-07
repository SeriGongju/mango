import styled from "styled-components";

export const StyledBuyerServiceSection = styled.section`
  & {
    --buyer-label-color: var(--color-secondary);
    box-sizing: border-box;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-items: center;
    padding-block: 56px;
    padding-block: round(nearest, clamp(56px, 9vw, 120px), 4px);
    padding-inline: 0;
    color: var(--color-text-primary);
    font-family: Pretendard, system-ui, sans-serif;
  }

  .buyer-service__header {
    text-align: center;
  }

  .buyer-service__label {
    margin: 0 0 20px;
    color: var(--buyer-label-color);
    font-weight: 700;
  }

  .buyer-service__header h2 {
    margin: 0;
    font-size: 28px;
    font-size: round(nearest, clamp(28px, 4.5vw, 60px), 4px);
    line-height: 1.15;
    letter-spacing: -0.05em;
    word-break: keep-all;
  }

  .buyer-service__header em {
    color: var(--color-primary);
    font-style: normal;
  }

  .buyer-service__description {
    max-width: 48ch;
    margin: 20px auto 0;
    color: var(--color-text-secondary);
    line-height: 1.65;
    word-break: keep-all;
  }

  .buyer-service__steps {
    width: min(100%, 720px);
    margin: 28px;
    margin: round(nearest, clamp(28px, 5svh, 52px), 4px) auto 0;
    padding: 0;
    list-style: none;
  }

  .buyer-service__step {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 20px;
    min-height: 56px;
    font-size: 40px;
    font-weight: 700;
    text-align: center;
    word-break: keep-all;
  }

  .buyer-service__number {
    color: var(--buyer-label-color);
    font-size: 24px;
    font-variant-numeric: tabular-nums;
  }
  .buyer-service__step-content {
    display: flex;
    flex-direction: column;
    gap: 0.375rem;
    min-width: 0;
  }

  .buyer-service__step-description {
    margin: 0;
    font-size: clamp(0.875rem, 1.2vw, 1rem);
    font-weight: 400;
    line-height: 1.5;
    color: var(--color-text-tertiary);
  }

  @media (min-width: 768px) and (min-height: 650px) and (prefers-reduced-motion: no-preference) {
    & {
      min-height: var(--section-viewport-height);
      padding-block: 48px;
    }

    .buyer-service__steps {
      --step-height: 100px;

      position: relative;
      height: calc(var(--step-height) * 2);
      overflow: hidden;
      mask-image: linear-gradient(black 55%, transparent);
    }

    .buyer-service__step {
      position: absolute;
      inset: 0 0 auto;
      height: var(--step-height);
      opacity: var(--step-opacity, 0);
      transform: translateY(var(--step-offset, 0%));
    }

    .buyer-service__number {
      opacity: var(--step-emphasis, 1);
    }
  }
`;

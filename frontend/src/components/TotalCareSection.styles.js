import styled from "styled-components";

export const StyledTotalCareSection = styled.section`
  & {
    --total-care-header-height: var(--header-height, 144px);
    --total-care-viewport-height: calc(
      100svh - var(--total-care-header-height)
    );

    box-sizing: border-box;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-items: center;
    width: 100%;
    padding-block: 56px;
    padding-block: round(nearest, clamp(56px, 8vw, 112px), 4px);
    overflow: hidden;
    color: var(--color-text-primary);
    font-family: Pretendard, system-ui, sans-serif;
  }

  .total-care__inner.layout-inner {
    box-sizing: border-box;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 32px;
    width: min(1440px, calc(100% - 48px));
    margin-inline: auto;
    padding-inline: 0;
  }

  .total-care__label {
    margin: 0 0 12px;
    color: var(--color-primary);
    font-weight: 750;
    font-size: 12px;
  }

  .total-care__copy h2 {
    max-width: 12em;
    margin: 0;
    color: inherit;
    font-size: round(clamp(24px, 3.3vw, 52px), 4px);
    line-height: 1.14;
    letter-spacing: -0.055em;
    word-break: keep-all;
  }

  .total-care__description,
  .total-care__note,
  .total-care__card-description {
    font-size: round(clamp(16px, 2.6vw, 20px), 4px);
    line-height: 1.55;
    word-break: keep-all;
  }

  .total-care__description {
    max-width: 34ch;
    margin: 16px 0px;
    color: var(--color-text-secondary);
    font-size: round(nearest, clamp(16px, 2.6vw, 20px), 4px);
  }

  .total-care__cards {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
  }

  .total-care__card {
    display: flex;
    flex-direction: column;
    min-width: 0;
    overflow: hidden;
    border: 1px solid var(--color-gray-200);
    border-radius: 8px;
    background: var(--color-gray-0);
    box-shadow: 0 16px 44px
      color-mix(in srgb, var(--color-text-primary) 10%, transparent);
  }

  .total-care__card img {
    display: block;
    flex-shrink: 0;
    width: 100%;
    aspect-ratio: 16 / 9;
    object-fit: contain;
    background: var(--color-secondary-50);
  }

  .total-care__card-copy {
    display: flex;
    flex: 1;
    flex-direction: column;
    padding: 20px;
    padding: round(nearest, clamp(20px, 3vw, 32px), 4px);
  }

  .total-care__card h3 {
    margin: 0;
    color: inherit;
    font-size: round(nearest, clamp(16px, 2.6vw, 20px), 4px);
    font-weight: 700;
    word-break: keep-all;
  }

  .total-care__card-description {
    margin: 12px 0px 60px 0px;
    color: var(--color-text-secondary);
    font-size: round(clamp(14px, 2.6vw, 16px), 4px);
  }

  .total-care__note {
    margin: 0;
    color: var(--color-text-primary);
    font-weight: 700;
  }

  .total-care__details {
    margin: auto 0 4px;
  }

  @media (max-width: 767px) {
    .total-care__inner.layout-inner {
      width: calc(100% - 32px);
      gap: 0;
    }
    .total-care__card-description {
      margin-bottom: 0;
    }
  }

  @media (min-width: 900px) and (min-height: 650px) and (prefers-reduced-motion: no-preference) {
    & {
      min-height: var(--total-care-viewport-height);
      padding-block: 24px;
      padding-block: round(nearest, clamp(24px, 4svh, 44px), 4px);
    }

    .total-care__inner.layout-inner {
      grid-template-columns: minmax(0, 1fr) minmax(0, 460px);
      align-items: center;
      gap: clamp(48px, 9vw, 140px);
    }

    .total-care__card {
      grid-area: 1 / 1;
    }
  }
`;

import styled from "styled-components";

export const StyledVehicleBrowseSection = styled.section`
  padding-block: clamp(40px, 5vw, 72px);

  .vehicle-browse__inner.layout-inner {
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    width: min(1440px, calc(100% - 48px));
    margin-inline: auto;
    padding-inline: 0;
  }

  .vehicle-browse__title {
    margin: 0;
    color: var(--color-text-primary);
    font-size: clamp(24px, 2.6vw, 32px);
    font-size: round(clamp(24px, 2.6vw, 32px), 4px);
    line-height: 1.25;
    letter-spacing: -0.04em;
    word-break: keep-all;
  }

  .vehicle-browse__description {
    margin: 8px 0 0;
    color: var(--color-text-secondary);
    font-size: clamp(12px, 2.6vw, 16px);
    font-size: round(clamp(12px, 2.6vw, 16px), 4px);
    line-height: 1.6;
    word-break: keep-all;
  }

  .vehicle-browse__button {
    flex-shrink: 0;
  }

  @media (max-width: 767px) {
    .vehicle-browse__inner.layout-inner {
      flex-direction: column;
      align-items: flex-start;
      width: calc(100% - 32px);
    }
  }
`;

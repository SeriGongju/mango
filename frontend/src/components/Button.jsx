import { forwardRef } from "react";
import styled, { css } from "styled-components";

const sizes = {
  small: { height: 36, padding: 12, font: 12, icon: 14 },
  medium: { height: 44, padding: 16, font: 14, icon: 16 },
  large: { height: 52, padding: 20, font: 16, icon: 18 },
};

const tones = {
  primary: css`
    --button-ink: var(--color-primary);
    --button-fill-hover: var(--color-primary-hover);
    --button-fill-pressed: var(--color-primary-pressed);
    --button-soft: var(--color-primary-50);
    --button-soft-hover: var(--color-primary-100);
    --button-soft-pressed: color-mix(in srgb, var(--color-primary) 55%, white);
    --button-outline-hover: var(--button-soft);
    --button-outline-pressed: var(--button-soft-hover);
    --button-text: var(--color-text-tertiary);
  `,
  secondary: css`
    --button-ink: var(--color-secondary);
    --button-fill-hover: color-mix(in srgb, var(--button-ink) 80%, black);
    --button-fill-pressed: color-mix(in srgb, var(--button-ink) 60%, black);
    --button-soft: var(--color-secondary-50);
    --button-soft-hover: color-mix(in srgb, var(--button-ink) 20%, white);
    --button-soft-pressed: color-mix(in srgb, var(--button-ink) 34%, white);
    --button-outline-hover: var(--button-soft-hover);
    --button-outline-pressed: var(--button-soft-pressed);
    --button-text: var(--button-ink);
  `,
  neutral: css`
    --button-ink: var(--color-text-primary);
    --button-fill-hover: var(--color-text-secondary);
    --button-fill-pressed: var(--color-text-tertiary);
    --button-soft: var(--color-gray-100);
    --button-soft-hover: var(--color-gray-200);
    --button-soft-pressed: color-mix(in srgb, var(--button-ink) 16%, white);
    --button-outline-hover: var(--button-soft);
    --button-outline-pressed: var(--button-soft-hover);
    --button-text: var(--button-ink);
  `,
};

const variants = {
  fill: css`
    --button-fg: var(--color-text-white);
    --button-bg: var(--button-ink);
    --button-hover: var(--button-fill-hover);
    --button-pressed: var(--button-fill-pressed);
  `,
  tonal: css`
    --button-fg: var(--button-ink);
    --button-bg: var(--button-soft);
    --button-hover: var(--button-soft-hover);
    --button-pressed: var(--button-soft-pressed);
  `,
  outline: css`
    --button-fg: var(--button-ink);
    --button-border: var(--button-ink);
    --button-bg: var(--color-gray-0);
    --button-hover: var(--button-outline-hover);
    --button-pressed: var(--button-outline-pressed);
  `,
  text: css`
    --button-fg: var(--button-text);
    --button-bg: transparent;
    --button-hover: transparent;
    --button-pressed: transparent;

    &:enabled:hover,
    &[href]:hover {
      color: var(--button-ink);
    }
  `,
};

const ButtonBase = styled.button`
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  max-inline-size: 100%;
  margin: 0;
  padding-block: 0;
  border: 1px solid var(--button-border, transparent);
  border-radius: 4px;
  background: var(--button-bg);
  color: var(--button-fg);
  font: inherit;
  font-weight: 500;
  line-height: 1.2;
  text-align: center;
  text-decoration: none;
  cursor: pointer;
  transition:
    background-color 150ms ease-out,
    color 150ms ease-out,
    border-color 150ms ease-out;

  @media (hover: hover) {
    &:enabled:hover,
    &[href]:hover {
      background: var(--button-hover, var(--button-bg));
    }
  }

  &:enabled:active,
  &[href]:active {
    background: var(--button-pressed, var(--button-bg));
  }

  &:focus-visible {
    outline: 2px solid var(--color-secondary);
    outline-offset: 3px;
  }

  &:disabled {
    --button-fg: var(--color-text-disabled);
    --button-bg: var(--color-gray-200);
    --button-border: transparent;
    cursor: not-allowed;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const ActionButton = styled(ButtonBase)`
  ${({ $tone }) => tones[$tone] ?? tones.primary}
  ${({ $variant }) => variants[$variant] ?? variants.fill}

  ${({ $size }) => {
    const { height, padding, font, icon } = sizes[$size] ?? sizes.medium;
    return css`
      min-block-size: ${height}px;
      padding-inline: ${padding}px;
      font-size: ${font}px;
      --button-icon-size: ${icon}px;
    `;
  }}

  inline-size: ${({ $width, $fixedWidth }) => {
    if ($width === "fill") return "100%";
    if ($width === "fixed") {
      return typeof $fixedWidth === "number" ? `${$fixedWidth}px` : $fixedWidth;
    }
    return "fit-content";
  }};

  ${({ $showBackground, $variant }) =>
    !$showBackground &&
    css`
      --button-bg: transparent;
      --button-hover: transparent;
      --button-pressed: transparent;
      --button-fg: ${$variant === "fill"
        ? "var(--button-ink)"
        : "var(--button-text)"};
    `}

  ${({ $variant }) =>
    $variant === "text" &&
    css`
      &:disabled {
        --button-bg: transparent;
      }
    `}

  ${({ $showBackground }) =>
    !$showBackground &&
    css`
      &:disabled {
        --button-bg: transparent;
      }
    `}
`;

const Icon = styled.span`
  display: inline-flex;
  flex: none;
  align-items: center;

  & > svg {
    width: var(--button-icon-size);
    height: var(--button-icon-size);
  }
`;

function ArrowRightIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M6 12L10 8L6 4"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export const Button = forwardRef(function Button(
  {
    children,
    label,
    variant = "fill",
    tone = "primary",
    size = "medium",
    width = "hug",
    fixedWidth = 160,
    leadingIcon,
    trailingIcon,
    showTrailingIcon = Boolean(trailingIcon),
    showBackground = true,
    href,
    disabled = false,
    type = "button",
    ...props
  },
  ref,
) {
  const isLink = Boolean(href) && !disabled;

  return (
    <ActionButton
      {...props}
      ref={ref}
      as={isLink ? "a" : "button"}
      href={isLink ? href : undefined}
      type={isLink ? undefined : type}
      disabled={isLink ? undefined : disabled}
      $variant={variant}
      $tone={tone}
      $size={size}
      $width={width}
      $fixedWidth={fixedWidth}
      $showBackground={showBackground}
    >
      {leadingIcon && <Icon aria-hidden="true">{leadingIcon}</Icon>}
      {children ?? label}
      {showTrailingIcon && (
        <Icon aria-hidden="true">{trailingIcon ?? <ArrowRightIcon />}</Icon>
      )}
    </ActionButton>
  );
});

const selectableSizes = {
  small: { height: 28, padding: 8, font: 12 },
  medium: { height: 36, padding: 12, font: 14 },
  large: { height: 40, padding: 16, font: 16 },
};

const ToggleButton = styled(ButtonBase)`
  ${({ $size }) => {
    const { height, padding, font } =
      selectableSizes[$size] ?? selectableSizes.medium;
    return css`
      min-block-size: ${height}px;
      padding-inline: ${padding}px;
      font-size: ${font}px;
    `;
  }}

  border-radius: ${({ $shape }) => ($shape === "pill" ? "999px" : "4px")};
  --button-fg: var(--color-text-primary);
  --button-bg: var(--color-gray-100);
  --button-hover: var(--color-gray-200);

  ${({ $variant }) =>
    $variant === "outline" &&
    css`
      --button-bg: var(--color-gray-0);
      --button-border: var(--color-text-disabled);
      --button-hover: var(--color-primary-50);
    `}

  &[aria-pressed="true"]:enabled {
    ${({ $variant }) =>
      $variant === "outline"
        ? css`
            --button-fg: var(--color-primary);
            --button-border: var(--color-primary);
          `
        : css`
            --button-fg: var(--color-text-white);
            --button-bg: var(--color-text-secondary);
            --button-hover: var(--color-text-tertiary);
          `}
  }
`;

export const SelectableButton = forwardRef(function SelectableButton(
  {
    children,
    label,
    checked = false,
    disabled = false,
    onCheckedChange,
    onClick,
    variant = "outline",
    size = "medium",
    shape = "round",
    ...props
  },
  ref,
) {
  return (
    <ToggleButton
      {...props}
      ref={ref}
      type="button"
      aria-pressed={checked}
      disabled={disabled}
      $variant={variant}
      $size={size}
      $shape={shape}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) onCheckedChange?.(!checked);
      }}
    >
      {children ?? label}
    </ToggleButton>
  );
});

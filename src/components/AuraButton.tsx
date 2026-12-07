import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from 'react';
import styles from './AuraButton.module.css';

type AuraButtonBaseProps = {
  children: ReactNode;
  className?: string;
  endIcon?: ReactNode;
  size?: 'sm' | 'md';
  startIcon?: ReactNode;
  variant?: 'solid' | 'outline';
};

type AuraLinkProps = AuraButtonBaseProps &
  Omit<
    AnchorHTMLAttributes<HTMLAnchorElement>,
    keyof AuraButtonBaseProps | 'href'
  > & {
    href: string;
    selected?: never;
  };

type AuraNativeButtonProps = AuraButtonBaseProps &
  Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    keyof AuraButtonBaseProps | 'type' | 'aria-pressed'
  > & {
    'aria-pressed'?: boolean;
    href?: never;
    selected?: boolean;
    type?: ButtonHTMLAttributes<HTMLButtonElement>['type'];
  };

export type AuraButtonProps = AuraLinkProps | AuraNativeButtonProps;

function renderContent(
  children: ReactNode,
  startIcon?: ReactNode,
  endIcon?: ReactNode
) {
  return (
    <>
      <span className={styles.aura} aria-hidden="true" />
      <span className={styles.glowBase} aria-hidden="true" />
      <span className={styles.glowHover} aria-hidden="true" />
      <span className={styles.face} aria-hidden="true" />
      <span className={styles.content}>
        {startIcon && (
          <span className={styles.icon} aria-hidden="true">
            {startIcon}
          </span>
        )}
        <span className={styles.label}>{children}</span>
        {endIcon && (
          <span className={styles.icon} aria-hidden="true">
            {endIcon}
          </span>
        )}
      </span>
    </>
  );
}

function getClassName(
  variant: NonNullable<AuraButtonBaseProps['variant']>,
  size: NonNullable<AuraButtonBaseProps['size']>,
  selected: boolean,
  className?: string
) {
  return [
    styles.button,
    styles[variant],
    styles[size],
    selected && styles.selected,
    className,
  ]
    .filter(Boolean)
    .join(' ');
}

export function AuraButton(props: AuraButtonProps) {
  if (typeof props.href === 'string') {
    const {
      href,
      target,
      rel,
      children,
      className,
      endIcon,
      size = 'md',
      startIcon,
      variant = 'solid',
      ...linkAttributes
    } = props;

    return (
      <a
        {...linkAttributes}
        className={getClassName(variant, size, false, className)}
        href={href}
        rel={rel}
        target={target}
      >
        {renderContent(children, startIcon, endIcon)}
      </a>
    );
  }

  const {
    type = 'button',
    selected,
    'aria-pressed': ariaPressed,
    children,
    className,
    endIcon,
    size = 'md',
    startIcon,
    variant = 'solid',
    ...buttonAttributes
  } = props;

  return (
    <button
      {...buttonAttributes}
      aria-pressed={selected ?? ariaPressed}
      className={getClassName(variant, size, selected === true, className)}
      type={type}
    >
      {renderContent(children, startIcon, endIcon)}
    </button>
  );
}

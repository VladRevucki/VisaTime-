import React, { memo } from 'react';
import styles from './Button.module.scss';

const Button = memo(function Button({
  children,
  className = '',
  onClick,
  type = 'button',
  ariaLabel,
  ...props
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      className={`${styles.button} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
});

export default Button;

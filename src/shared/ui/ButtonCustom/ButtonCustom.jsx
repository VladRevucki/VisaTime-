import React, { memo } from 'react';
import styles from './ButtonCustom.module.scss';

const ButtonCustom = memo(function ButtonCustom({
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
      className={`${styles.buttonCustom} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
});

export default ButtonCustom;

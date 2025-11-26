import type { ButtonHTMLAttributes } from 'react';
import styles from './FloatingButton.module.css';
import { IcPlus } from '../../asset/icon';

type FloatingButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

export default function FloatingButton({
  children,
  ...props
}: FloatingButtonProps) {
  return (
    <button className={styles.button} {...props}>
      <IcPlus className={styles.icon} />
      {children}
    </button>
  );
}

import type { InputHTMLAttributes } from 'react';
import styles from './Input.module.css';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  rightIcon?: React.ReactNode;
  className?: string;
}

export default function Input({
  type = 'text',
  placeholder,
  value,
  onChange = () => {},
  rightIcon,
  className,
  ...props
}: InputProps) {
  return (
    <div className={`${styles.wrapper} ${className}`}>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={styles.input}
        {...props}
      />
      {rightIcon && <div className={styles.rightIcon}>{rightIcon}</div>}
    </div>
  );
}

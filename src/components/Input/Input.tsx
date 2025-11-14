import type { InputHTMLAttributes } from 'react';
import styles from './Input.module.css';

export default function Input({
  type,
  placeholder,
  value,
  onChange,
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={styles.wrapper}>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={styles.input}
        {...props}
      />
    </div>
  );
}

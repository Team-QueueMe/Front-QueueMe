import type { TextareaHTMLAttributes } from 'react';
import styles from './TextArea.module.css';

export default function TextArea({
  value,
  placeholder,
  onChange,
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <div className={styles.wrapper}>
      <textarea
        className={styles.textarea}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
      />
    </div>
  );
}

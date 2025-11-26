import React, { useState } from 'react';
import styles from './Input.module.css';

export default function Input() {
  const [input, setInput] = useState('');
  return (
    <div className={styles.inputContainer}>
      <div className={styles.inputBar}>
        <input
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
          }}
          className={styles.input}
        />
        <div className={styles.submitBtn}>
          <p className={styles.submitText}>Submit</p>
        </div>
      </div>
    </div>
  );
}

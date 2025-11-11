import React from 'react';
import styles from './AIReport.module.css';

export default function AIReport() {
  return (
    <div className={styles.wrapper}>
      <section className={styles.sectionWrapper}>
        <h1 className={styles.title}>Write Report · 09:00 – 10:00</h1>
        <p className={styles.description}>
          AI reasoning: Morning focus levels are highest, making it ideal for
          deep work.
        </p>
        <div className={styles.buttonContainer}>
          <button>Accept</button>
          <button>Skip</button>
        </div>
      </section>
      <button>Generate AI Todo</button>
    </div>
  );
}

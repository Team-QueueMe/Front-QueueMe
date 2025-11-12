import React from "react";

import styles from "./ProgressBar.module.css";

export default function ProgressBar({ progress }: { progress: number }) {
  return (
    <div className={styles.barContainer}>
      <div className={styles.bar}>
        <div
          className={styles.colorBar}
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <p className={styles.text}>{`${progress}%`}</p>
    </div>
  );
}

import React from "react";

import ProgressBar from "./ProgressBar";
import styles from "./ProgressCard.module.css";

type Progress = {
  user: string;
  progress: number;
  comment: string;
};

export default function ProgressCard({ user, progress, comment }: Progress) {
  return (
    <div className={styles.card}>
      <p className={styles.user}>{user}</p>
      <ProgressBar progress={progress} />
      <p className={styles.text}>today's comment</p>
      <p className={styles.comment}>{`"${comment}"`}</p>
    </div>
  );
}

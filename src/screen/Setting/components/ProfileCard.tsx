import React from "react";

import styles from "./ProfileCard.module.css";

type profile = {
  name: string;
  email: string;
};

export default function ProfileCard({ name, email }: profile) {
  return (
    <div className={styles.profileContainer}>
      <p className={styles.name}>{name}</p>
      <p className={styles.email}>{email}</p>
    </div>
  );
}

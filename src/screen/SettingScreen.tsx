import React from "react";

import ProfileCard from "../component/ProfileCard";
import styles from "./SettingScreen.module.css";

export default function SettingScreen() {
  return (
    <div className={styles.settingContainer}>
      <p className={styles.title}>Community</p>
      <div className={styles.settingBarContainer}>
        <ProfileCard
          name={"Aria Montgomery"}
          email={"aria.montgomery@example.com"}
        />
      </div>
    </div>
  );
}

import React from "react";

import ProfileCard from "./components/ProfileCard";
import IconButton from "./components/IconButton";
import Logout from "../../asset/icon/logout.png";
import styles from "./SettingScreen.module.css";

export default function SettingScreen() {
  return (
    <div className={styles.settingContainer}>
      <p className={styles.title}>Settings</p>
      <div className={styles.settingBarContainer}>
        <ProfileCard
          name={"Aria Montgomery"}
          email={"aria.montgomery@example.com"}
        />
        <div className={styles.logoutContainer}>
          <IconButton
            icon={Logout}
            text={"Log Out"}
            style={{
              color: "var(--red)",
              backgroundColor: "var(--gray-800)",
              border: "1px solid var(--gray-700)",
            }}
          />
        </div>
      </div>
    </div>
  );
}

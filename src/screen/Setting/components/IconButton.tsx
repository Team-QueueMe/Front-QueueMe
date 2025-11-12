import React from "react";

import styles from "./IconButton.module.css";

type iconButton = {
  icon: string;
  text: string;
  style: React.CSSProperties;
};

export default function IconButton({ icon, text, style }: iconButton) {
  return (
    <div style={style} className={styles.btnContainer}>
      <img src={icon} />
      <p>{text}</p>
    </div>
  );
}

import React, { PropsWithChildren } from 'react';
import styles from './Tag.module.css';

interface TagProps extends PropsWithChildren {
  color: string;
}

export default function Tag({ children, color }: TagProps) {
  return (
    <div className={styles.tag} style={{ backgroundColor: color }}>
      {children}
    </div>
  );
}

import React, { useState } from 'react';

import ProgressCard from './components/ProgressCard';
import Input from '../../components/Input/Input';
import styles from './CommunityScreen.module.css';

export default function CommunityScreen() {
  const [input, setInput] = useState('');
  return (
    <div className={styles.communityContainer}>
      <p className={styles.title}>Community</p>
      <div className={styles.cardContainer}>
        <ProgressCard user={'User 1'} progress={2} comment={'tough day!'} />
        <ProgressCard user={'User 1'} progress={4} comment={'tough day!'} />
        <ProgressCard user={'User 1'} progress={8} comment={'tough day!'} />
        <ProgressCard user={'User 1'} progress={16} comment={'tough day!'} />
        <ProgressCard user={'User 1'} progress={32} comment={'tough day!'} />
        <ProgressCard user={'User 1'} progress={64} comment={'tough day!'} />
        <ProgressCard user={'User 1'} progress={100} comment={'tough day!'} />
      </div>
      <Input
        placeholder={'오늘 소감을 적어주세요'}
        value={input}
        onChange={(e) => {
          setInput(e.target.value);
        }}
        className={styles.input}
      />
    </div>
  );
}

import ProfileCard from './components/ProfileCard';
import styles from './SettingScreen.module.css';
import Button from '../../components/Button/Button';
import { IcLogOut } from '../../asset/icon';

export default function SettingScreen() {
  return (
    <div className={styles.settingContainer}>
      <p className={styles.title}>Settings</p>
      <div className={styles.settingBarContainer}>
        <ProfileCard
          name={'Aria Montgomery'}
          email={'aria.montgomery@example.com'}
        />
        <div className={styles.logoutContainer}>
          <Button
            variant="secondary"
            style={{ color: 'var(--red)', fontSize: '15px' }}
          >
            <IcLogOut />
            Log Out
          </Button>
        </div>
      </div>
    </div>
  );
}

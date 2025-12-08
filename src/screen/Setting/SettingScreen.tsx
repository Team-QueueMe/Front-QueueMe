import { useNavigate } from 'react-router';
import { useQuery } from '@tanstack/react-query';

import ProfileCard from './components/ProfileCard';
import { logout, getUser } from '../../apis';
import styles from './SettingScreen.module.css';
import Button from '../../components/Button/Button';
import { IcLogOut } from '../../asset/icon';

export default function SettingScreen() {
  const navigate = useNavigate();
  const { data, error, isLoading } = useQuery({
    queryKey: ['user'],
    queryFn: getUser,
  });
  return (
    <div className={styles.settingContainer}>
      <h1 className={styles.title}>Settings</h1>
      <div className={styles.settingBarContainer}>
        <ProfileCard name={data?.name} email={data?.email} />
        <div
          className={styles.logoutContainer}
          onClick={async () => {
            const result = await logout();
            if (result.status === 200) {
              navigate('/login');
            }
          }}
        >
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

import { IcLogo } from '../../../asset/icon';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <h1 className={styles.logoText}>QueueMe</h1>
      <IcLogo className={styles.logo} />
    </header>
  );
}

import { login } from '../../apis';
import Logo from '../../asset/image/logo.png';
import Google from '../../asset/image/google.png';
import styles from './LoginScreen.module.css';
import Button from '../../components/Button/Button';

export default function LoginScreen() {
  return (
    <div className={styles.loginContainer}>
      <img src={Logo} alt="Queue Me Logo" className={styles.image} />

      <p className={styles.title}>Queue Me</p>

      <Button className={styles.button} onClick={login}>
        <img src={Google} alt="Google Logo" className={styles.buttonIcon} />
        <p className={styles.buttonText}>Google Login</p>
      </Button>
    </div>
  );
}

import React from 'react';

import { login } from '../../apis';
import Logo from '../../asset/image/logo.png';
import Google from '../../asset/icon/google.png';
import styles from './LoginScreen.module.css';

export default function LoginScreen() {
  const loginLogic = () => {
    login();
  };
  return (
    <div className={styles.loginContainer}>
      <img src={Logo} alt="Queue Me Logo" className={styles.image} />

      <p className={styles.title}>Queue Me</p>

      {/*버튼 컴포넌트 생기면 교체*/}
      <div className={styles.button} onClick={loginLogic}>
        <img src={Google} alt="Google Logo" className={styles.buttonIcon} />
        <p className={styles.buttonText}>Google Login</p>
      </div>
    </div>
  );
}

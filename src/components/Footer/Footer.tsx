import React from 'react';
import { IcCalendar, IcList, IcSetting, IcUser } from '../../asset/icon';
import styles from './Footer.module.css';
import { NavLink, useNavigate, useLocation } from 'react-router';

export default function Footer() {
  const navigate = useNavigate();
  const location = useLocation();
  const pathname = location.pathname;

  const isListMenu = pathname === '/list';
  const isCalendarMenu = pathname === '/calendar';
  const isUserMenu = pathname === '/user';
  const isSettingMenu = pathname === '/setting';

  return (
    <footer className={styles.footer}>
      <NavLink to="/list">
        <IcList
          className={`${styles.icon} ${isListMenu ? styles.active : ''}`}
        />
      </NavLink>
      <NavLink to="/list">
        <IcCalendar
          className={`${styles.icon} ${isCalendarMenu ? styles.active : ''}`}
        />
      </NavLink>
      <NavLink to="/user">
        <IcUser
          className={`${styles.icon} ${isUserMenu ? styles.active : ''}`}
        />
      </NavLink>
      <NavLink to="/setting">
        <IcSetting
          className={`${styles.icon} ${isSettingMenu ? styles.active : ''}`}
        />
      </NavLink>
    </footer>
  );
}

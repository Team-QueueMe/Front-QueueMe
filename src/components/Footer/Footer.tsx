import React from 'react';
import { IcCalendar, IcList, IcSetting, IcUser } from '../../asset/icon';
import styles from './Footer.module.css';
import { NavLink, useLocation } from 'react-router';

export default function Footer() {
  const location = useLocation();
  const pathname = location.pathname;

  const isListMenu = pathname === '/';
  const isCalendarMenu = pathname === '/calendar';
  const isCommunityMenu = pathname === '/community';
  const isSettingMenu = pathname === '/setting';

  return (
    <footer className={styles.footer}>
      <NavLink to="/">
        <IcList
          className={`${styles.icon} ${isListMenu ? styles.active : ''}`}
        />
      </NavLink>
      <NavLink to="/calendar">
        <IcCalendar
          className={`${styles.icon} ${isCalendarMenu ? styles.active : ''}`}
        />
      </NavLink>
      <NavLink to="/community">
        <IcUser
          className={`${styles.icon} ${isCommunityMenu ? styles.active : ''}`}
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

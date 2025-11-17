import { Outlet, useLocation } from 'react-router';
import Footer from './components/Footer/Footer';
import React from 'react';
import Header from './screen/Main/components/Header';

export default function Layout() {
  const location = useLocation();
  const pathname = location.pathname;

  const isMainPage = pathname === '/';

  return (
    <div>
      {isMainPage && <Header />}
      <Outlet />
      <Footer />
    </div>
  );
}

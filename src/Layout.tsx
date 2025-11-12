import { Outlet } from 'react-router';
import Footer from './components/Footer/Footer';
import React from 'react';

export default function Layout() {
  return (
    <div>
      <Outlet />
      <Footer />
    </div>
  );
}

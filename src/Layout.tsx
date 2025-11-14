import { Outlet, useLocation } from 'react-router';
import Footer from './components/Footer/Footer';
import FloatingButton from './components/FloatingButton/FloatingButton';

export default function Layout() {
  const location = useLocation();
  const pathname = location.pathname;

  const isMainPage = pathname === '/';
  const isCalendarPage = pathname === '/calendar';

  return (
    <div>
      <Outlet />
      <Footer />
      {(isMainPage || isCalendarPage) && <FloatingButton />}
    </div>
  );
}

import { Outlet, useLocation } from 'react-router';
import Footer from './components/Footer/Footer';
import FloatingButton from './components/FloatingButton/FloatingButton';
import { useState } from 'react';
import AddTaskBottomSheet from './components/AddTaskBottomSheet/AddTaskBottomSheet';

export default function Layout() {
  const [isAddTaskBottomSheetOpen, setIsAddTaskBottomSheetOpen] =
    useState(false);

  const location = useLocation();
  const pathname = location.pathname;

  const isMainPage = pathname === '/';
  const isCalendarPage = pathname === '/calendar';

  const handleAddTask = () => {
    setIsAddTaskBottomSheetOpen(true);
  };

  return (
    <>
      <Outlet />
      <Footer />
      {(isMainPage || isCalendarPage) && (
        <FloatingButton onClick={handleAddTask} />
      )}
      {isAddTaskBottomSheetOpen && (
        <AddTaskBottomSheet onSubmit={handleAddTask} />
      )}
    </>
  );
}

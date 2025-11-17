import { Outlet, useLocation } from 'react-router';
import Footer from './components/Footer/Footer';
import FloatingButton from './components/FloatingButton/FloatingButton';
import { useState } from 'react';
import AddTaskBottomSheet from './components/AddTaskBottomSheet/AddTaskBottomSheet';
import Header from './screen/Main/components/Header';

export default function Layout() {
  const [isAddTaskBottomSheetOpen, setIsAddTaskBottomSheetOpen] =
    useState(false);

  const location = useLocation();
  const pathname = location.pathname;

  const isMainPage = pathname === '/';
  const isCalendarPage = pathname === '/calendar';

  const handleAddTask = () => {
    // TODO: 할 일 등록 API 호출
    setIsAddTaskBottomSheetOpen(false);
  };

  return (
    <>
      {isMainPage && <Header />}
      <Outlet />
      <Footer />
      {(isMainPage || isCalendarPage) && (
        <FloatingButton onClick={() => setIsAddTaskBottomSheetOpen(true)} />
      )}
      {isAddTaskBottomSheetOpen && (
        <AddTaskBottomSheet
          onSubmit={handleAddTask}
          onClose={() => setIsAddTaskBottomSheetOpen(false)}
        />
      )}
    </>
  );
}

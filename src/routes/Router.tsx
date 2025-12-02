import { createBrowserRouter } from 'react-router';
import LoginScreen from '../screen/Login/LoginScreen';
import CommunityScreen from '../screen/Community/CommunityScreen';
import SettingScreen from '../screen/Setting/SettingScreen';
import Layout from '../Layout';
import MainScreen from '../screen/Main/MainScreen';
import CalendarScreen from '../screen/Calendar/CalendarScreen';
import AuthSuccess from '../screen/Login/AuthSuccess';

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginScreen />,
  },
  {
    element: <Layout />,
    children: [
      {
        path: '/',
        element: <MainScreen />,
      },
      {
        path: '/calendar',
        element: <CalendarScreen />,
      },
      {
        path: '/community',
        element: <CommunityScreen />,
      },
      {
        path: '/setting',
        element: <SettingScreen />,
      },
      {
        path: '/auth/success',
        element: <AuthSuccess />,
      },
    ],
  },
]);

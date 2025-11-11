import { createBrowserRouter } from 'react-router';
import React from 'react';
import LoginScreen from '../screen/Login/LoginScreen';
import CommunityScreen from '../screen/Community/CommunityScreen';
import SettingScreen from '../screen/Setting/SettingScreen';
import Layout from '../Layout';
import MainScreen from '../screen/Main/MainScreen';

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
        path: '/community',
        element: <CommunityScreen />,
      },
      {
        path: '/setting',
        element: <SettingScreen />,
      },
    ],
  },
]);

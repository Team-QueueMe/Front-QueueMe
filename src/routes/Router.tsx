import { createBrowserRouter } from 'react-router';
import LoginScreen from '../screen/LoginScreen';
import React from 'react';

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginScreen />,
  },
]);

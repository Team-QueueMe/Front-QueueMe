import React from 'react';
import { RouterProvider } from 'react-router';
import { router } from './routes/Router';
import './styles/global.css';

function App() {
  return (
    <div
      style={{
        maxWidth: 'var(--default-width)',
        height: '100vh',
        backgroundColor: 'var(--gray-800)',
        margin: '0 auto',
      }}
    >
      <RouterProvider router={router} />
    </div>
  );
}

export default App;

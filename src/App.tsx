import { RouterProvider } from 'react-router';
import { router } from './routes/Router';
import './styles/global.css';

function App() {
  return (
    <div
      style={{
        maxWidth: 'var(--default-width)',
        height: '100vh',
        backgroundColor: 'var(--black)',
        margin: '0 auto',
        overflow: 'hidden',
      }}
    >
      <RouterProvider router={router} />
    </div>
  );
}

export default App;

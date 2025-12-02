import { useEffect } from 'react';
import { useNavigate } from 'react-router';

export default function AuthSuccess() {
  const navigate = useNavigate();
  useEffect(() => {
    const currentURL = new URL(window.location.href).searchParams;
    const token = currentURL.get('code') ?? '';
    if (token) {
      localStorage.setItem('accessToken', token);
      navigate('/');
    }
  }, [navigate]);

  return <div>Loading...</div>;
}

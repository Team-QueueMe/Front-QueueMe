import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { getLoginInfo } from '../../apis';

export default function AuthSuccess() {
  const navigate = useNavigate();
  const onSuccess = async () => {
    const currentURL = new URL(window.location.href).searchParams;
    const gOAuth = currentURL.get('code') ?? '';
    console.log(gOAuth);
    if (gOAuth) {
      const result = await getLoginInfo(gOAuth);
      console.log(result.data.access_token);
      localStorage.setItem('accessToken', result.data.access_token);
      if (result.data.access_token) {
        navigate('/');
      }
    }
  };
  useEffect(() => {
    onSuccess();
  }, []);

  return <div>Loading...</div>;
}

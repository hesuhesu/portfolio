import { useEffect, useState } from 'react';
import AuthPage from './features/AuthPage';
import MyList from './features/MyList';
import { useLocation } from 'react-router-dom';

const Main = () => {
  const location = useLocation();
  const [auth, setAuth] = useState<boolean>(false);

  useEffect(() => {
    if (location.state?.flagYn === 'Y') {
      setAuth(true);
    }
  }, [location]);

  return <>{!auth ? <AuthPage setAuth={setAuth} /> : <MyList />}</>;
};

export default Main;

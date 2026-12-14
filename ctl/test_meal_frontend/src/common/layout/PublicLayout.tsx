import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { useResetData } from '../hooks/useResetData';
import useGoToNavigation from '../hooks/useGoToNavigation';

const PublicLayout = () => {
  const { goToNavigation } = useGoToNavigation();
  const { resetData } = useResetData();

  useEffect(() => {
    resetData();
  }, [resetData]);

  const handleGoToLogin = () => {
    goToNavigation('login', {}, false);
  };

  return (
    <div className='public_wrap'>
      <div className='login_contents_wrap'>
        <a className='mb-36px' onClick={handleGoToLogin}>
          <img
            alt='test_meal_frontend LOGO'
            src={`${import.meta.env.VITE_BASE_URL}/assets/images/logo_bk.png`}
            width={194}
            height={42}
          />
        </a>
        <Outlet />
      </div>
    </div>
  );
};

export default PublicLayout;

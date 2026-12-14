import { Link, useRouteError } from 'react-router-dom';
import useGoToNavigation from '../common/hooks/useGoToNavigation';

export default function NotFound() {
  const error: any = useRouteError();
  const path = import.meta.env.VITE_URL_PATH ?? '';

  const { goToNavigation } = useGoToNavigation();

  const handleLogin = () => goToNavigation('login', {}, true);

  return (
    <div className='notfound-container'>
      <div className='notfound-icon fadeInUp-3'>🚫</div>
      <h1 className='notfound-title fadeInUp-5'>페이지를 찾을 수 없습니다</h1>
      <p className='notfound-message fadeInUp-7'>
        {error?.message ||
          '요청하신 페이지가 존재하지 않거나, 이동되었을 수 있습니다.'}
      </p>
      <p className='notfound-message fadeInUp-7 mb-32px'>
        관리자에게 문의해주세요.
      </p>
      <div className='notfound-buttons'>
        <Link
          to={path}
          className='notfound-button fadeInUp-9'
          onClick={handleLogin}
        >
          🏠 로그인으로
        </Link>
        <Link
          to={`${path}/dashboard`}
          className='notfound-button secondary fadeInUp-9'
        >
          📊 대시보드로
        </Link>
      </div>
    </div>
  );
}

import { Link, useRouteError } from 'react-router-dom';

export default function NotFound() {
  const error: any = useRouteError();
  const path = process.env['REACT_APP_URL_PATH'] ?? '/';

  const handleLogout = () => localStorage.removeItem('hanahearing_accessToken');

  const isMobile = /Mobi|Android|iPhone|iPad|iPod/i.test(
    typeof navigator !== 'undefined' ? navigator.userAgent : '',
  );

  return (
    <div className="notfound-container">
      <div className="notfound-icon">🚫</div>
      <h1 className="notfound-title">404 - 페이지를 찾을 수 없습니다</h1>
      <p className="notfound-message">
        {error?.message ||
          '요청하신 페이지가 존재하지 않거나, 이동되었을 수 있습니다.'}
      </p>
      <div className="notfound-buttons">
        <Link to={path} className="notfound-button" onClick={handleLogout}>
          🏠 로그인으로
        </Link>
        <Link
          to={isMobile ? `${path}/mobile/dashboard` : `${path}/dashboard`}
          className="notfound-button secondary"
        >
          📊 대시보드로
        </Link>
      </div>
    </div>
  );
}

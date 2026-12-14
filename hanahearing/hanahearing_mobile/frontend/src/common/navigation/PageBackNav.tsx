import { useNavigate } from 'react-router-dom';
import { toAppPath } from '@/common/utils/routePath';

type PageBackNavProps = {
  to?: string;
  label?: string;
  fallbackTo?: string;
};

/** 이전 화면 이동 — prev_nav 스타일 */
function PageBackNav({
  to,
  label = '나가기',
  fallbackTo = toAppPath('home'),
}: PageBackNavProps) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (to) {
      navigate(to);
      return;
    }
    if (window.history.length > 1) {
      navigate(-1);
      return;
    }
    navigate(fallbackTo);
  };

  return (
    <button type="button" className="prev_nav" onClick={handleClick}>
      {label}
    </button>
  );
}

export default PageBackNav;

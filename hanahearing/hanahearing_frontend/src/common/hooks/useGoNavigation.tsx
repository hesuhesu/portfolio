import { useNavigate } from 'react-router-dom';

export default function useGoToNavigation() {
  const navigate = useNavigate();

  const goToNavigation = (
    url: string | -1 | number,
    state: {},
    isReplace: boolean,
  ) => {
    if (typeof url === 'number') {
      navigate(url, { replace: isReplace });
    } else {
      const isMobile = /Mobi|Android|iPhone|iPad|iPod/i.test(
        typeof navigator !== 'undefined' ? navigator.userAgent : '',
      );
      navigate(process.env.PUBLIC_URL + '/' + url, {
        state,
        replace: isReplace,
      });
    }
  };

  return { goToNavigation };
}

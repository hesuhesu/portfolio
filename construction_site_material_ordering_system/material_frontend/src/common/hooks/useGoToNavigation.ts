import { useNavigate } from 'react-router-dom';

export default function useGoToNavigation() {
  const navigate = useNavigate();

  const goToNavigation = (
    url: string | -1 | number,
    state: {},
    isReplace: boolean,
  ) => {
    if (typeof url === 'number') {
      navigate(url);
    } else {
      navigate(`${import.meta.env.VITE_URL_PATH}/${url}`, {
        state,
        replace: isReplace,
      });
    }
  };

  return { goToNavigation };
}

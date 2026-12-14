import { useMutation } from '@tanstack/react-query';
import useGoToNavigation from '../../../../common/hooks/useGoToNavigation';

export const usePostV1AuthAmLogin = () => {
  const { goToNavigation } = useGoToNavigation();
  return useMutation({
    mutationFn: (login_id, login_pw) => postV1AuthAmLoginApi(login_id, login_pw),
    onSuccess: (res, variable) => {
      if (res?.data?.code === '1000') {
        
      }
    },
    onError: () => {},
  });
};

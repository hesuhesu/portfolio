import { useMutation } from '@tanstack/react-query';
import { postV1AuthAmLoginApi } from '../../api/Login'

export const usePostV1AuthAmLogin = () => {
  
  return useMutation({
    mutationFn: ({login_id, login_pw} : {login_id: string; login_pw: string}) => postV1AuthAmLoginApi(login_id, login_pw),
    onSuccess: (res, variable) => {
      if (res?.data?.code === '1000') {
        
      }
    },
    onError: () => {},
  });
};

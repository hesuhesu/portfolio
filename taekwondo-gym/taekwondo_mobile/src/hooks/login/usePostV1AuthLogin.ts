import { useMutation } from '@tanstack/react-query';
import { postV1AuthLoginApi } from '../../api/Login';

export const usePostV1AuthLogin = () => {
  return useMutation({
    mutationFn: ({login_id, login_pw} : {login_id: string; login_pw: string}) => postV1AuthLoginApi(login_id, login_pw),
  });
};
import { useMutation } from '@tanstack/react-query';
import { authCodeFindeApi } from '../../../../api/login/FindId';

export const useAuthCodeFind = () => {
  return useMutation({
    mutationFn: (data: string) => authCodeFindeApi(data),
  });
};

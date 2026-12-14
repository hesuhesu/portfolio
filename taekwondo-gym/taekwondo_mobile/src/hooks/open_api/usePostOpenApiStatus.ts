import { useMutation } from '@tanstack/react-query';
import { postOpenApiStatusApi } from '../../api/open_api';

export const usePostOpenApiStatus = () => {
  return useMutation({
    mutationFn: (g_number: string) => {
      const sanitizedGNumber = g_number.replace(/-/g, ''); // 하이픈 제거
      return postOpenApiStatusApi(sanitizedGNumber);
    },
  });
};

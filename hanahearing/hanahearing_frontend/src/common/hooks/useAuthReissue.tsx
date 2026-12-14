// src/hooks/useAuthReissue.ts
import { useMutation } from '@tanstack/react-query';
import { baseApi } from '../utils/axiosConfig';
import { reissueAccessToken } from '../utils/authTokenRefresh';

/** PrivateLayout 등 — reissue 실패 UX는 authTokenRefresh → handleSessionExpired */
export const useAuthReissue = () => {
  return useMutation({
    mutationFn: () => reissueAccessToken(baseApi),
  });
};

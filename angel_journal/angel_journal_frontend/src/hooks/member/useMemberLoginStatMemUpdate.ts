import { useMutation } from '@tanstack/react-query';
import { postMemberLoginStatMemUpdate } from '../../api/member';
import dayjs from 'dayjs';

export const useMemberLoginStatMemUpdate = () => {
  return useMutation({
    meta: {
      showSpinner: false,
    },
    mutationFn: () => postMemberLoginStatMemUpdate(),
    onSuccess: () => {},
    onError: () => {},
  });
};

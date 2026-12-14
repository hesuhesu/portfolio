import { useMutation } from '@tanstack/react-query';
import { PostCallHistoryApiForm } from '../interface/call_history';
import { postCallHistoryApi } from '../../../../../api/dashboard/call_history';

export const usePostCallHistory = () =>
  useMutation({
    mutationFn: (data: PostCallHistoryApiForm) => postCallHistoryApi(data),
  });

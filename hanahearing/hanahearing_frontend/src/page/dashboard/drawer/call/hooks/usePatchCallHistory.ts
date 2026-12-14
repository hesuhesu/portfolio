import { useMutation } from '@tanstack/react-query';
import { patchCallHistoryCallHistoryIdApi } from '../../../../../api/dashboard/call_history';

export const usePatchCallHistory = () =>
  useMutation({
    mutationFn: (data: any) => patchCallHistoryCallHistoryIdApi(data),
  });

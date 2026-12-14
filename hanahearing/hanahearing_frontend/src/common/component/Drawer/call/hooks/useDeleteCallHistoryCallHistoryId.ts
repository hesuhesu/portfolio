import { useMutation } from '@tanstack/react-query';
import { deleteCallHistoryCallHistoryIdApi } from '../../../../../api/dashboard/call_history';

export const useDeleteCallHistoryCallHistoryId = () =>
  useMutation({
    mutationFn: (callHistoryId: number) =>
      deleteCallHistoryCallHistoryIdApi(callHistoryId),
  });

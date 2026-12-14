import { useMutation } from '@tanstack/react-query';
import {
  patchCallHistoryCallHistoryIdApi,
  patchCallHistoryCallHistoryIdPhoneNumberApi,
} from '../../../../../api/dashboard/call_history';

export const usePatchCallHistoryCallHistoryIdPhoneNumber = () =>
  useMutation({
    mutationFn: (data: any) =>
      patchCallHistoryCallHistoryIdPhoneNumberApi(data),
  });

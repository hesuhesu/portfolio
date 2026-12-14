import { useMutation, useQueryClient } from '@tanstack/react-query';
import { patchMemberMainExcelOptionApi } from '../../api/member';
import { PatchMemberMainExcelOptionApiForm } from '../../interface/member';

export const usePatchMemberMainExcelOption = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: PatchMemberMainExcelOptionApiForm) =>
      patchMemberMainExcelOptionApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getMemberMainExcelOption'] });
      }
    },
    meta: { showSpinner: false },
  });
};

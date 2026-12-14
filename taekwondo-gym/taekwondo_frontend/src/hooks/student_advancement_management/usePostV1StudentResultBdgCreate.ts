import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostV1StudentResultBdgCreateApiForm } from '../../interface/student_audit_management';
import { postV1StudentResultBdgCreateApi } from '../../api/student_audit_management';
import { showToastAtom } from '../../common/state';
import { useSetAtom } from 'jotai';
import { useHandleErrorCode } from '../../common/hooks/useHandleErrorCode';
import { useTranslation } from 'react-i18next';

export const usePostV1StudentResultBdgCreate = () => {
  const { t } = useTranslation();
  const qc = useQueryClient();
  const handleErrorCode = useHandleErrorCode();
  const showToast = useSetAtom(showToastAtom);
  return useMutation({
    mutationFn: (data: PostV1StudentResultBdgCreateApiForm) =>
      postV1StudentResultBdgCreateApi(data),
    onSuccess: (res) => {
      if (Number(res?.data?.code) === 1000) {
        qc.invalidateQueries({
          queryKey: ['postV1StudentResultSelectSave'],
        });
        return;
      }
      handleErrorCode({code: res?.data?.code, string: String(res?.data?.message)});
    },
    onError: () => {
      showToast({
        string: t('unknownError'),
        type: 1,
      });
    },
  });
};

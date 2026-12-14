import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostV1StudentAttInsertApiForm } from '../../interface/student_management';
import { postV1StudentAttInsertApi } from '../../api/student_management';
import { useHandleErrorCode } from '../../common/hooks/useHandleErrorCode';
import { showToastAtom } from '../../common/state';
import { useSetAtom } from 'jotai';
import { useTranslation } from 'react-i18next';

export const usePostV1StudentAttInsert = (string?: string) => {
  const { t } = useTranslation();
  const qc = useQueryClient();
  const handleErrorCode = useHandleErrorCode();
  const showToast = useSetAtom(showToastAtom);
  return useMutation({
    mutationFn: (data: PostV1StudentAttInsertApiForm) =>
      postV1StudentAttInsertApi(data),
    onSuccess: (res) => {
      if (Number(res?.data?.code) === 1000) {
        qc.invalidateQueries({
            queryKey: ['postV1StudentAttSelect'],
          });
          qc.invalidateQueries({
            queryKey: ['postV1StudentAttSelectMonth'],
          });
          qc.invalidateQueries({
            queryKey: ['postV1StudentAttSelectAll'],
          });
          qc.invalidateQueries({
            queryKey: ['postV1StudentAttDetailInfo'],
          });
        if (string) {
          showToast({
            string: string,
            type: 0,
          });
        }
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

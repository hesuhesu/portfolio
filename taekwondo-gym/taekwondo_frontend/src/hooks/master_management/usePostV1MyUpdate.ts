import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postV1MyUpdateApi } from '../../api/master_management';
import { PostV1MyUpdateApiForm } from '../../interface/master_management';
import { useHandleErrorCode } from '../../common/hooks/useHandleErrorCode';
import { showToastAtom } from '../../common/state';
import { useSetAtom } from 'jotai';
import { useTranslation } from 'react-i18next';

export const usePostV1MyUpdate = (string?: string) => {

  const { t } = useTranslation();

  const handleErrorCode = useHandleErrorCode();
  const showToast = useSetAtom(showToastAtom);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: PostV1MyUpdateApiForm) => postV1MyUpdateApi(data),
    onSuccess: (res) => {
      if (Number(res?.data?.code) === 1000) {
        qc.invalidateQueries({
          queryKey: ['postV1MySelect'],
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

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postV1AuthJoinApi } from '../../api/master_management';
import { PostV1AuthJoinApiForm } from '../../interface/master_management';
import { useHandleErrorCode } from '../../common/hooks/useHandleErrorCode';
import { showToastAtom } from '../../common/state';
import { useSetAtom } from 'jotai';
import { useTranslation } from 'react-i18next';

export const usePostV1AuthJoin = (string?: string) => {
  const { t } = useTranslation();
  const qc = useQueryClient();
  const handleErrorCode = useHandleErrorCode();
  const showToast = useSetAtom(showToastAtom);
  return useMutation({
     mutationFn: (data: PostV1AuthJoinApiForm) => postV1AuthJoinApi(data),
    onSuccess: (res) => {
      if (Number(res?.data?.code) === 1000) {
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

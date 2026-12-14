import { useMutation } from '@tanstack/react-query';
import { postV1MyUpdateTelNoApi } from '../../api/master_management';
import { PostV1MyUpdateTelNoApiForm } from '../../interface/master_management';
import { showToastAtom } from '../../common/state';
import { useHandleErrorCode } from '../../common/hooks/useHandleErrorCode';
import { useSetAtom } from 'jotai';
import { useTranslation } from 'react-i18next';

export const usePostV1MyUpdateTelNo = (string?: string) => {
  const { t } = useTranslation();
  const showToast = useSetAtom(showToastAtom);
  const handleErrorCode = useHandleErrorCode();
  return useMutation({
    mutationFn: (data: PostV1MyUpdateTelNoApiForm) => postV1MyUpdateTelNoApi(data),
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

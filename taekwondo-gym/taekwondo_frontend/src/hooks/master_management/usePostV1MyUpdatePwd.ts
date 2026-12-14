import { useMutation } from '@tanstack/react-query';
import { postV1MyUpdatePwdApi } from '../../api/master_management';
import { PostV1MyUpdatePwdApiForm } from '../../interface/master_management';
import { useHandleErrorCode } from '../../common/hooks/useHandleErrorCode';
import { showToastAtom } from '../../common/state';
import { useSetAtom } from 'jotai';
import { useTranslation } from 'react-i18next';

export const usePostV1MyUpdatePwd = (string?: string) => {
  const { t } = useTranslation();
  const showToast = useSetAtom(showToastAtom);
  const handleErrorCode = useHandleErrorCode();
  return useMutation({
    mutationFn: (data: PostV1MyUpdatePwdApiForm) => postV1MyUpdatePwdApi(data),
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

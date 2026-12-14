import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useHandleErrorCode } from '../../common/hooks/useHandleErrorCode';
import { showToastAtom } from '../../common/state';
import { useSetAtom } from 'jotai';
import { getErrorMessage } from '../../common/utils/getErrorMessage';
import { PostV1FcmFcmInsApiForm } from '../../interface/fcm';
import { postV1FcmFcmInsApi } from '../../api/fcm';
import { useTranslation } from 'react-i18next';

export const usePostV1FcmFcmIns = (string?: string) => {

  const { t } = useTranslation();

  const qc = useQueryClient();
  const handleErrorCode = useHandleErrorCode();
  const showToast = useSetAtom(showToastAtom);
  return useMutation({
    mutationFn: (data: PostV1FcmFcmInsApiForm) =>
      postV1FcmFcmInsApi(data),
    onSuccess: (res) => {
      if (Number(res?.data?.code) === 1000) {
        // qc.invalidateQueries({
        //   queryKey: ['test'],
        // });
        if (string) {
          showToast({
            string: string,
            type: 0,
          });
        }
        return;
      }
      handleErrorCode({code: res?.data?.code, string: String(res?.data?.message)});
      // getErrorMessage(res?.data?.code);
    },
    onError: () => {
      showToast({
        string: t('unknownError'),
        type: 1,
      });
    },
  });
};

import { useMutation } from '@tanstack/react-query';
import { putV1TaekwondoAttApi } from '../../api/qr_api';
import { useHandleErrorCode } from '../../common/hooks/useHandleErrorCode';
import { showToastAtom } from '../../common/state';
import { useSetAtom } from 'jotai';
import { useTranslation } from 'react-i18next';

export const usePutV1TaekwondoAtt = (string?: string) => {
  const { t } = useTranslation();
  const handleErrorCode = useHandleErrorCode();
  const showToast = useSetAtom(showToastAtom);
  return useMutation({
    mutationFn: ({gym_id, user_id, att_type, qr_dt} : {gym_id: string| null; user_id: string; att_type: string; qr_dt: string}) =>
      putV1TaekwondoAttApi(gym_id, user_id, att_type, qr_dt),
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

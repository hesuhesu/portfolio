import { useMutation } from '@tanstack/react-query';
import { postV1CommonSendSmsApi } from '../../api/common';
import { useHandleErrorCode } from '../../common/hooks/useHandleErrorCode';
import { showToastAtom } from '../../common/state';
import { useSetAtom } from 'jotai';
import { useTranslation } from 'react-i18next';

export const usePostV1CommonSendSms = () => {

  const { t } = useTranslation();

  const handleErrorCode = useHandleErrorCode();
  const showToast = useSetAtom(showToastAtom);
  return useMutation({
    mutationFn: ({sms_to, sms_se, sms_cert_cd, sms_msg} : {sms_to: string; sms_se: string; sms_cert_cd?: string, sms_msg?: string}) => {
      return sms_cert_cd
        ? postV1CommonSendSmsApi({sms_to: sms_to, sms_se: sms_se, sms_cert_cd: sms_cert_cd})
        : sms_msg 
        ? postV1CommonSendSmsApi({sms_to: sms_to, sms_se: sms_se, sms_msg: sms_msg}) 
        : postV1CommonSendSmsApi({sms_to: sms_to, sms_se: sms_se});
    },
    onSuccess: (res) => {
          if (Number(res?.data?.code) === 1000) return;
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

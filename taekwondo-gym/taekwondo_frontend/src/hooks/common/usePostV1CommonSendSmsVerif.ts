import { useMutation } from '@tanstack/react-query';
import { postV1CommonSendSmsVerifApi } from '../../api/common';
import { showToastAtom } from '../../common/state';
import { useSetAtom } from 'jotai';
import { useTranslation } from 'react-i18next';

export const usePostV1CommonSendSmsVerif = () => {

  const { t } = useTranslation();

  const showToast = useSetAtom(showToastAtom);
  return useMutation({
    mutationFn: ({
      sms_to,
      sms_cert_cd,
      sms_se,
    }: {
      sms_to: string;
      sms_cert_cd: string;
      sms_se: string;
    }) => postV1CommonSendSmsVerifApi(sms_to, sms_cert_cd, sms_se),
    onError: () => {
      showToast({
        string: t('unknownError'),
        type: 1,
      });
    },
  });
};

import { useMutation } from '@tanstack/react-query';
import { postV1CommonSendEmailApi } from '../../api/common';
import { useHandleErrorCode } from '../../common/hooks/useHandleErrorCode';
import { showToastAtom } from '../../common/state';
import { useSetAtom } from 'jotai';
import { useTranslation } from 'react-i18next';

export const usePostV1CommonSendEmail = () => {

  const { t } = useTranslation();

  const handleErrorCode = useHandleErrorCode();
  const showToast = useSetAtom(showToastAtom);
  return useMutation({
    mutationFn: ({eml_to, eml_se} : {eml_to: string; eml_se: string}) => postV1CommonSendEmailApi(eml_to, eml_se),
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

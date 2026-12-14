import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostV1PromSystemCreateApiForm } from '../../interface/stamp_advancement_management';
import { postV1PromSystemCreateApi } from '../../api/stamp_advancement_management';
import { showToastAtom } from '../../common/state';
import { useSetAtom } from 'jotai';
import { useHandleErrorCode } from '../../common/hooks/useHandleErrorCode';
import { useTranslation } from 'react-i18next';

export const usePostV1PromSystemCreate = () => {
  const { t } = useTranslation();
  const qc = useQueryClient();
  const showToast = useSetAtom(showToastAtom);
  const handleErrorCode = useHandleErrorCode();
  return useMutation({
    mutationFn: (data: PostV1PromSystemCreateApiForm) =>
      postV1PromSystemCreateApi(data),
    onSuccess: (res: any) => {
      if (Number(res?.data?.code) === 1000) {
        qc.invalidateQueries({
          queryKey: ['postV1PromSystemList'],
        });
        showToast({
          string:
            t('systemRegisterSuccessWithDeleteNotice'),
          type: 0,
        });
        return;
      }
      handleErrorCode({code: res?.data?.code, string: String(res?.data?.message)});
    },
    onError: () => {
      showToast({
        string: t('svgFileFail'),
        type: 1,
      });
    },
  });
};

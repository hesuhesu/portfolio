import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostV1PromSystemUpdateApiForm } from '../../interface/stamp_advancement_management';
import { postV1PromSystemUpdateApi } from '../../api/stamp_advancement_management';
import { useSetAtom } from 'jotai';
import { showToastAtom } from '../../common/state';
import { useHandleErrorCode } from '../../common/hooks/useHandleErrorCode';
import { useTranslation } from 'react-i18next';

export const usePostV1PromSystemUpdate = () => {
  const { t } = useTranslation();
  const qc = useQueryClient();
  const showToast = useSetAtom(showToastAtom);
  const handleErrorCode = useHandleErrorCode();
  return useMutation({
    mutationFn: (data: PostV1PromSystemUpdateApiForm) =>
      postV1PromSystemUpdateApi(data),
    onSuccess: (res: any) => {
      if (Number(res?.data?.code) === 1000) {
        qc.invalidateQueries({
          queryKey: ['postV1PromSystemList'],
        });
        showToast({
          string:
            t('systemUpdateNotice'),
          type: 0,
        });
        return;
      }
      handleErrorCode({code: res?.data?.code, string: String(res?.data?.message)});
    },
    onError: () => {
      showToast({
        string: t('systemUpdateFail'),
        type: 1,
      });
    },
  });
};

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostV1PromItemCreateApiForm } from '../../interface/stamp_advancement_management';
import { postV1PromItemCreateApi } from '../../api/stamp_advancement_management';
import { useSetAtom } from 'jotai';
import { showToastAtom } from '../../common/state';
import { useTranslation } from 'react-i18next';

export const usePostV1PromItemCreate = () => {
  const { t } = useTranslation();
  const qc = useQueryClient();
  const showToast = useSetAtom(showToastAtom);
  return useMutation({
    mutationFn: (data: PostV1PromItemCreateApiForm) =>
      postV1PromItemCreateApi(data),
    onSuccess: (res) => {
      if (Number(res?.data?.code) === 1000) {
        qc.invalidateQueries({
          queryKey: ['postV1PromItemList'],
        });
        showToast({ string: t('auditItemRegisterSuccess'), type: 0 });
        return;
      }
      showToast({ string: String(res?.data?.message), type: 1 });
    },
    onError: () => {
      showToast({ string: t('auditItemRegisterFail'), type: 1 });
    },
  });
};

import { useMutation, useQueries, useQueryClient } from '@tanstack/react-query';
import { PostV1PromItemDeleteApiForm } from '../../interface/stamp_advancement_management';
import { postV1PromItemDeleteApi } from '../../api/stamp_advancement_management';
import { showToastAtom } from '../../common/state';
import { useSetAtom } from 'jotai';
import { useTranslation } from 'react-i18next';

export const usePostV1PromItemDelete = () => {
  const { t } = useTranslation();
  const qc = useQueryClient();
  const showToast = useSetAtom(showToastAtom);
  return useMutation({
    mutationFn: (data: PostV1PromItemDeleteApiForm) =>
      postV1PromItemDeleteApi(data),
    onSuccess: (res) => {
      if (Number(res?.data?.code) === 1000) {
        qc.invalidateQueries({
          queryKey: ['postV1PromItemList'],
        });
        showToast({ string: t('auditItemDeleteSuccess'), type: 0 });
        return;
      }
      showToast({ string: String(res?.data?.message), type: 1 });
    },
    onError: () => {
      showToast({ string: t('auditItemDeleteFail'), type: 1 });
    },
  });
};

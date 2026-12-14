import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostV1PromItemWholeUpdateApiForm } from '../../interface/stamp_advancement_management';
import { postV1PromItemWholeUpdateApi } from '../../api/stamp_advancement_management';
import { showToastAtom } from '../../common/state';
import { useSetAtom } from 'jotai';
import { useTranslation } from 'react-i18next';

export const usePostV1PromItemWholeUpdate = () => {
  const { t } = useTranslation();
  const qc = useQueryClient();
  const showToast = useSetAtom(showToastAtom);
  return useMutation({
    mutationFn: (data: PostV1PromItemWholeUpdateApiForm) =>
      postV1PromItemWholeUpdateApi(data),
    onSuccess: (res) => {
      if (Number(res?.data?.code) === 1000) {
        qc.invalidateQueries({
          queryKey: ['postV1PromItemList'],
        });
        showToast({ string: t('auditItemBulkUpdateSuccess'), type: 0 });
        return;
      }
      showToast({ string: String(res?.data?.message), type: 1 });
    },
    onError: () => {
      showToast({ string: t('auditItemBulkUpdateFail'), type: 1 });
    },
  });
};

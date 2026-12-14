import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PatchV1GymNoticeApiForm } from '../../interface/stamp_admin_management';
import { patchV1GymNotice } from '../../api/stamp_admin_management';
import { showToastAtom } from '../../common/state';
import { useSetAtom } from 'jotai';
import { useTranslation } from 'react-i18next';

export const usePatchV1GymNotice = (body: PatchV1GymNoticeApiForm, callback?: () => void) => {
  const { t } = useTranslation();
  const qc = useQueryClient();
  const showToast = useSetAtom(showToastAtom);
  return useMutation({
    mutationFn: () => patchV1GymNotice(body),
    onSuccess: (res) => {
      if (res.status === 200) {
        qc.invalidateQueries({ queryKey: ['getV1GymNoticeList'] });
        qc.invalidateQueries({ queryKey: ['getV1GymNoticeFileView'] });
        showToast({ string: t('noticeUpdateSuccess'), type: 0 });
        callback && callback();
        return;
      }

      showToast({ string: res.data?.data?.message, type: 1 });
    },
    onError: () => {},
  });
};

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { gymInfo, jwtInfo, showToastAtom } from '../../common/state';
import { useAtomValue, useSetAtom } from 'jotai';
import { deleteV1GymInquiryList } from '../../api/service_admin_management';
import { DeleteV1GymInquiryListReq } from '../../interface/service_admin_management';
import { useTranslation } from 'react-i18next';

export const useDeleteV1GymInquiry = (seq: number | null, callback?: () => void) => {
  const { t } = useTranslation();
  const qc = useQueryClient();
  const showToast = useSetAtom(showToastAtom);
  const gym = useAtomValue(gymInfo);
  const jwt = useAtomValue(jwtInfo);

  const body: DeleteV1GymInquiryListReq = {
    gym_id: gym?.gymId || '',
    g_master_id: jwt?.sub || '',
    inq_seq: seq!,
  };
  return useMutation({
    mutationFn: () => deleteV1GymInquiryList(body),
    onSuccess: (res) => {
      if (res.status === 200) {
        qc.invalidateQueries({ queryKey: ['getV1GymInquiryList'] });
        showToast({ 
          string: t('inquiryDeleteSuccess'), 
          type: 0 });
        callback && callback();
        return;
      }

      showToast({ string: res.data?.data?.message, type: 1 });
    },
    onError: () => {},
  });
};

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postV1GymServiceApplyApi } from '../../api/stamp_subscribe_service_register';
import { useHandleErrorCode } from '../../common/hooks/useHandleErrorCode';
import { showToastAtom } from '../../common/state';
import { useSetAtom } from 'jotai';
import { useTranslation } from 'react-i18next';

// Get 요청 시 사용 X, 데이터 조회 목적이 아닌 수정, 삭제 등 데이터 조작용 로직
export const usePostV1GymServiceApply = (string?: string) => {
  const { t } = useTranslation();
  const qc = useQueryClient();
  const handleErrorCode = useHandleErrorCode();
  const showToast = useSetAtom(showToastAtom);
  return useMutation({
    mutationFn: ({ gym_id, g_master_id }: { gym_id: string | null; g_master_id: string | null }) =>
      postV1GymServiceApplyApi(gym_id, g_master_id),
    onSuccess: (res) => {
      if (Number(res?.data?.code) === 1000) {
        qc.invalidateQueries({
          queryKey: ['postV1GymServiceInfo'],
        });
        if (string) {
          showToast({
            string: string,
            type: 0,
          });
        }
        return;
      }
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

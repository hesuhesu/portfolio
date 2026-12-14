import { useMutation } from '@tanstack/react-query';
import { postV1GymServiceApplyTempApi } from '../../api/stamp_subscribe_service_register';
import { useHandleErrorCode } from '../../common/hooks/useHandleErrorCode';
import { showToastAtom } from '../../common/state';
import { useSetAtom } from 'jotai';
import { useTranslation } from 'react-i18next';

// Get 요청 시 사용 X, 데이터 조회 목적이 아닌 수정, 삭제 등 데이터 조작용 로직.
// 처음 선언 시 string 은 성공 시 뱉는 toast 가 됨
export const usePostV1GymServiceApplyTemp = (string?: string) => {
  const { t } = useTranslation();
  const handleErrorCode = useHandleErrorCode();
  const showToast = useSetAtom(showToastAtom);
  return useMutation({
    mutationFn: ({ gym_id, g_master_id }: { gym_id: string; g_master_id: string }) =>
      postV1GymServiceApplyTempApi(gym_id, g_master_id),
    onSuccess: (res) => {
      if (Number(res?.data?.code) === 1000) {
        if (string) {
          showToast({
            string: string,
            type: 1,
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

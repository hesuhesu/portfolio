import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useHandleErrorCode } from '../../common/hooks/useHandleErrorCode';
import { globalLoadingAtom, showToastAtom } from '../../common/state';
import { useSetAtom } from 'jotai';
import { getErrorMessage } from '../../common/utils/getErrorMessage';
import { postV1GymPgPaymentResApi } from '../../api/pg';
import { PostV1GymPgPaymentResApiForm } from '../../interface/pg';
import { useTranslation } from 'react-i18next';

// Get 요청 시 사용 X, 데이터 조회 목적이 아닌 수정, 삭제 등 데이터 조작용 로직.
// 처음 선언 시 string 은 성공 시 뱉는 toast 가 됨
export const usePostV1GymPgPaymentRes = (string?: string) => {
  const { t } = useTranslation();
  const qc = useQueryClient();
  const handleErrorCode = useHandleErrorCode();
  const showToast = useSetAtom(showToastAtom);
  const setGlobalLoading = useSetAtom(globalLoadingAtom);
  return useMutation({
    mutationFn: (data: any) =>
      postV1GymPgPaymentResApi(data),
    onSuccess: (res) => {
      if (Number(res?.data?.code) === 1000) {
        // qc.invalidateQueries({
        //   queryKey: ['test'],
        // });
        if (string) {
          showToast({
            string: string,
            type: 0,
          });
        }
        return;
      }
      // 둘 다 넣으셔도 되고 안 넣으시면, 뒤에 메세지는 빼셔도 됩니다
      handleErrorCode({code: res?.data?.code, string: String(res?.data?.message)});
      // getErrorMessage(res?.data?.code);
    },
    onError: () => {
      showToast({
        string: t('unknownError'),
        type: 1,
      });
    },
    onSettled: () => {
      console.log("결제 처리 완료 → 로딩 종료");
      setGlobalLoading(false);
    },
  });
};

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useSetAtom } from 'jotai';
import { useHandleErrorCode } from '../../common/hooks/useHandleErrorCode';
import { showToastAtom } from '../../common/state';
import { test2Api } from '../api';

// Get 요청 시 사용 X, 데이터 조회 목적이 아닌 수정, 삭제 등 데이터 조작용 로직.
// 처음 선언 시 string 은 성공 시 뱉는 toast 가 됨
export const usePostV1GymServiceApplyTemp = (string?: string) => {
  const qc = useQueryClient();
  const handleErrorCode = useHandleErrorCode();
  const showToast = useSetAtom(showToastAtom);
  return useMutation({
    mutationFn: (data: any) => test2Api(data),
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
      if (res?.data?.data?.field) {
        handleErrorCode({
          code: res.data.data.field,
          string: String(res?.data.data.message),
        });
      } else {
        handleErrorCode({
          code: res?.data?.code,
          string: String(res?.data?.message),
        });
      }
      // getErrorMessage(res?.data?.code);
    },
    onError: () => {
      showToast({
        string: '확인할 수 없는 오류',
        type: 1,
      });
    },
  });
};

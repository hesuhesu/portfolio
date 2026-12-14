import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostV1PromSystemUpdateApiForm } from '../../interface/stamp_advancement_management';
import { postV1PromSystemUpdateApi } from '../../api/stamp_advancement_management';
import { useSetAtom } from 'jotai';
import { showToastAtom } from '../../common/state';

export const usePostV1PromSystemUpdate = () => {
  const qc = useQueryClient();
  const showToast = useSetAtom(showToastAtom);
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
            '체계가 성공적으로 수정되었습니다. 원하지 않는 체계가 있을 경우 [체계 삭제 하기] 기능을 사용해 주십시요.',
          type: 0,
        });
        return;
      }
      showToast({
        string: String(res?.data?.message),
        type: 1,
      });
    },
    onError: () => {
      showToast({
        string: '체계 수정에 실패하였습니다. 다시 시도해주세요.',
        type: 1,
      });
    },
  });
};

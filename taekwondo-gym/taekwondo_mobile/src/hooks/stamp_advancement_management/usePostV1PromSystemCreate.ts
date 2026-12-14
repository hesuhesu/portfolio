import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostV1PromSystemCreateApiForm } from '../../interface/stamp_advancement_management';
import { postV1PromSystemCreateApi } from '../../api/stamp_advancement_management';
import { showToastAtom } from '../../common/state';
import { useSetAtom } from 'jotai';

export const usePostV1PromSystemCreate = () => {
  const qc = useQueryClient();
  const showToast = useSetAtom(showToastAtom);
  return useMutation({
    mutationFn: (data: PostV1PromSystemCreateApiForm) =>
      postV1PromSystemCreateApi(data),
    onSuccess: (res: any) => {
      if (Number(res?.data?.code) === 1000) {
        qc.invalidateQueries({
          queryKey: ['postV1PromSystemList'],
        });
        showToast({
          string:
            '체계가 성공적으로 등록되었습니다. 원하지 않는 체계가 있을 경우 [체계 삭제 하기] 기능을 사용해 주십시요.',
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
        string: 'svg 파일 생성 실패',
        type: 1,
      });
    },
  });
};

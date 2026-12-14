import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostV1PromItemWholeUpdateApiForm } from '../../interface/stamp_advancement_management';
import { postV1PromItemWholeUpdateApi } from '../../api/stamp_advancement_management';
import { showToastAtom } from '../../common/state';
import { useSetAtom } from 'jotai';

export const usePostV1PromItemWholeUpdate = () => {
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
        showToast({ string: '심사 항목 일괄 수정에 성공하였습니다.', type: 0 });
        return;
      }
      showToast({ string: String(res?.data?.message), type: 1 });
    },
    onError: () => {
      showToast({ string: '심사 항목 일괄 수정에 실패하였습니다.', type: 1 });
    },
  });
};

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postV1StudentUpdateApi } from '../../api/student_management';
import { PostV1StudentUpdateApiForm } from '../../interface/student_management';
import { useSetAtom } from 'jotai';
import { showToastAtom } from '../../common/state';

export const usePostV1StudentUpdate = () => {
  const qc = useQueryClient();
  const showToast = useSetAtom(showToastAtom);
  return useMutation({
    mutationFn: (data: PostV1StudentUpdateApiForm) =>
      postV1StudentUpdateApi(data),
    onSuccess: (res) => {
      if (Number(res?.data?.code) === 1000) {
        qc.invalidateQueries({
          queryKey: ['postV1StudentSelectAll'],
        });
        showToast({
          string: '수련생 수정 완료',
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
        string: '수련생 등록 실패',
        type: 1,
      });
    },
  });
};

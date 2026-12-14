import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postV1StudentCreateApi } from '../../api/student_management';
import { PostV1StudentCreateApiForm } from '../../interface/student_management';
import { showToastAtom } from '../../common/state';
import { useSetAtom } from 'jotai';

export const usePostV1StudentCreate = () => {
  const qc = useQueryClient();
  const showToast = useSetAtom(showToastAtom);
  return useMutation({
    mutationFn: (data: PostV1StudentCreateApiForm) =>
      postV1StudentCreateApi(data),
    onSuccess: (res) => {
      if (Number(res?.data?.code) === 1000) {
        qc.invalidateQueries({
          queryKey: ['postV1StudentSelectAll'],
        });
        showToast({
          string: '수련생 등록 성공!',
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

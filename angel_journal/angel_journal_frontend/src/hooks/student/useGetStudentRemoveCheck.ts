import { useMutation } from '@tanstack/react-query';
import { getStudentRemoveCheckApi } from '../../api/student';
import { useModal } from '../../common/hooks/useModal';

export const useGetStudentRemoveCheck = (depth: number = 2) => {
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (studentOid: number[]) => getStudentRemoveCheckApi(studentOid),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        return;
      }

      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '학생 정보 체크에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '학생 정보 체크에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};

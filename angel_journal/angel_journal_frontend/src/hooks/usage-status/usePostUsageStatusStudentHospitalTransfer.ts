import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postUsageStatusStudentHospitalTransferApi } from '../../api/usage-status';
import { useModal } from '../../common/hooks/useModal';
import { PostUsageStatusStudentHospitalTransferApiForm } from '../../interface/usage-status';

export const usePostUsageStatusStudentHospitalTransfer = (
  depth: number = 2,
) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PostUsageStatusStudentHospitalTransferApiForm) =>
      postUsageStatusStudentHospitalTransferApi({
        ...data,
        occurFirstFoundTime: data?.occurFirstFoundTime
          ? data?.occurFirstFoundTime
          : null,
        occurTeacherTime: data?.occurTeacherTime
          ? data?.occurTeacherTime
          : null,
        vsCheckTime: data?.vsCheckTime ? data?.vsCheckTime : null,
        treatTime: data?.treatTime ? data?.treatTime : null,
        transferTime: data?.transferTime ? data?.transferTime : null,
      }),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({
          queryKey: ['getUsageStatusStudentHospitalTransfer'],
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents:
          res?.data?.message ?? '병원이송 기록 내용 수정에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      const errorMessage =
        err?.response?.data?.message ??
        err?.data?.message ??
        '병원이송 기록 내용 수정에 실패했습니다.';
      handleModal({
        isOpen: true,
        contents: errorMessage,
        type: 'alert',
        depth: depth,
      });
    },
  });
};

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { putMedicalSurveyOidWaitingStateApi } from '../../api/medical-survey';
import { useModal } from '../../common/hooks/useModal';
import { useSetAtom } from 'jotai';
import { toastAtom } from '../../common/state';

export const usePutMedicalSurveyOidWaitingState = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const setToast = useSetAtom(toastAtom);

  return useMutation({
    mutationFn: ({
      oid,
      state,
    }: {
      oid: number | null;
      state: number | null;
    }) => putMedicalSurveyOidWaitingStateApi({ oid: oid, state: state }),
    onSuccess: (res) => {
      if (res?.status === 204) {
        setToast({
          string: '이미 진료중인 대기자입니다.',
          type: 1,
          size: 'xl',
          delay: 3000,
          show: true,
        });
      }
      qc.invalidateQueries({
        queryKey: ['getMedicalSurveyWaiting'],
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '대기자 상태 수정 실패.',
        type: 'alert',
      });
    },
  });
};

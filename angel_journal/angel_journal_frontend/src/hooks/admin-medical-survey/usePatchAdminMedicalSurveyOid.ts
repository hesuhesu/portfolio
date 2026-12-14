import { useMutation } from '@tanstack/react-query';
import { patchAdminMedicalSurveyOidApi } from '../../api/admin-medical-survey';
import { useModal } from '../../common/hooks/useModal';
import { PatchAdminMedicalSurveyApiOidForm } from '../../interface/admin-medical-survey';

export const usePatchAdminMedicalSurveyOid = () => {
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PatchAdminMedicalSurveyApiOidForm) =>
      patchAdminMedicalSurveyOidApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '문진표 설정 수정에 실패했습니다.',
        type: 'alert',
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '문진표 설정 수정에 실패했습니다.',
        type: 'alert',
      });
    },
  });
};

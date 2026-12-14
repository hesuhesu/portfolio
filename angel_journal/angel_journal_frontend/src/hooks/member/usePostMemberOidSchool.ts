import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postMemberOidSchoolApi } from '../../api/member';
import { useModal } from '../../common/hooks/useModal';
import { PostMemberOidSchoolApiForm } from '../../interface/member';

export const usePostMemberOidSchool = (callbacks?: {
  onError?: (message: string) => void;
  onSuccess?: () => void;
}) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PostMemberOidSchoolApiForm) =>
      postMemberOidSchoolApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getMemberOid'] });
        
        // 성공 콜백 실행
        if (callbacks?.onSuccess) {
          callbacks.onSuccess();
        }
        
        return;
      } else {
        // 🚀 res?.data?.code가 '0000'이 아닐 때 에러 처리
        const errorMessage = res?.data?.message ?? '학교 정보 수정에 실패했습니다.';
        
        // 에러 콜백이 있으면 validation 스타일로, 없으면 모달로
        if (callbacks?.onError) {
          callbacks.onError(errorMessage);
        } else {
          handleModal({
            isOpen: true,
            contents: errorMessage,
            type: 'alert',
          });
        }
      }
    },
    onError: (err: any) => {
      const errorMessage = '학교 정보 수정에 실패했습니다.';
      
      // 에러 콜백이 있으면 validation 스타일로, 없으면 모달로
      if (callbacks?.onError) {
        callbacks.onError(errorMessage);
      } else {
        handleModal({
          isOpen: true,
          contents: errorMessage,
          type: 'alert',
        });
      }
    },
  });
};

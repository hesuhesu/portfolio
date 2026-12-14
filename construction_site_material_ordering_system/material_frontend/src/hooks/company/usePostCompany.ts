import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postCompanyApi } from '../../api/company';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';
import { useModal } from '../../common/hooks/useModal';
import { PostCompanyApiForm } from '../../interface/company';

export const usePostCompany = (depth: number = 5) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  return useMutation({
    mutationFn: (data: PostCompanyApiForm) => postCompanyApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({
          queryKey: ['getCompany'],
        });
        handleModal({
          isOpen: true,
          contents: '등록 신청이 완료되었습니다.',
          type: 'alert',
          depth: depth,
          closeAction: () => {
            goToNavigation('login', {}, false);
          },
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '등록 신청에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '등록 신청에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useModal } from '../../../../../common/hooks/useModal';
import useGoToNavigation from '../../../../../common/hooks/useGoNavigation';
import { PostCustomerFileCustomerIdFileTypeApiForm } from '../../left/default/interface';
import { postCustomerFileCustomerIdFileTypeApi } from '../../../../../api/customer';

export const usePostCustomerFileCustomerIdFileType = () => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  return useMutation({
    mutationFn: (data: PostCustomerFileCustomerIdFileTypeApiForm) =>
      postCustomerFileCustomerIdFileTypeApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000') {
        qc.invalidateQueries({ queryKey: ['getCustomerCustomerId'] });
        qc.invalidateQueries({ queryKey: ['serviceJourney'] });
        resetModal(1);
        handleModal({
          isOpen: true,
          title: '첨부파일 등록',
          contents: '첨부파일 등록에 성공했습니다.',
          type: 'confirm',
          depth: 5,
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '첨부파일 등록',
        contents: res?.data?.message ?? '첨부파일 등록에 실패했습니다.',
        type: 'error',
        depth: 5,
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '첨부파일 등록',
        contents: '첨부파일 등록에 실패했습니다.',
        type: 'error',
        depth: 5,
      });
    },
  });
};

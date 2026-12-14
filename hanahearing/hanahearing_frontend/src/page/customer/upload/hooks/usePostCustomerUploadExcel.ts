import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useModal } from '../../../../common/hooks/useModal';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import { postCustomerUploadExcelApi } from '../../../../api/customer/upload';

export const usePostCustomerUploadExcel = (
  string: string = '처리되었습니다.',
) => {
  const { handleModal, resetModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (file: File | Blob) => postCustomerUploadExcelApi(file),
    onSuccess: (res) => {},
    onError: () => {
      handleModal({
        isOpen: true,
        title: '고객 엑셀 업로드',
        contents: '고객 엑셀 업로드에 실패했습니다.',
        type: 'error',
      });
    },
  });
};

import { useMutation } from '@tanstack/react-query';
import { useModal } from '../useModal';
import { PostCustomerExcelApiForm } from '../../../page/customer/management/interface';
import { postCustomerExcelApi } from '../../../api/customer';
import generateExcelFile from '../../utils/generateExcelFile';
import dayjs from 'dayjs';

export const usePostCustomerExcel = () => {
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PostCustomerExcelApiForm) =>
      postCustomerExcelApi({
        ...data,
        typeList:
          data?.typeList &&
          data.typeList.length === 1 &&
          data.typeList[0] === ''
            ? ['1', '2', '3']
            : data.typeList,
      }),
    onSuccess: (response) => {
      if (response.status === 200) {
        const fileName = `고객리스트_${dayjs().format('YYYY-MM-DD HHmmss')}.xlsx`;
        generateExcelFile(response.data, fileName);
      }
    },
    onError: () => {
      handleModal({
        isOpen: true,
        modalSize: 'md',
        title: '엑셀 다운로드',
        contents: '엑셀 다운로드에 실패했습니다.',
        type: 'error',
      });
    },
  });
};

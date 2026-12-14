import { useMutation } from '@tanstack/react-query';
import { getProductCategoryExcelApi } from '../../../../api/product/category';
import dayjs from 'dayjs';
import generateFile from '../../../../common/utils/generateFile';

export default function useGetProductCategoryExcel() {
  const { mutate } = useMutation({
    mutationFn: () => getProductCategoryExcelApi(),
    onSuccess: (res) => {
      if (res?.status === 200 && res?.data) {
        generateFile(
          res.data,
          `상품분류_${dayjs().format('YYYY_MM_DD_HH:mm')}.xlsx`,
        );
      }
    },
  });

  const downloadFile = () => mutate();

  return { downloadFile };
}

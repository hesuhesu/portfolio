import { useMutation } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { getProductExcelApi } from '../../../../../api/product/management';
import generateFile from '../../../../../common/utils/generateFile';
import { ProductManagementListSearchParamType } from '../../interface/list';

export default function useGetProductListExcel(
  param: ProductManagementListSearchParamType,
) {
  const { mutate } = useMutation({
    mutationFn: () => getProductExcelApi(param),
    onSuccess: (res) => {
      if (res?.status === 200 && res?.data) {
        generateFile(
          res.data,
          `상품목록_${dayjs().format('YYYY_MM_DD_HH:mm')}.xlsx`,
        );
        return;
      }
    },
  });

  const downloadFile = () => mutate();

  return { downloadFile };
}

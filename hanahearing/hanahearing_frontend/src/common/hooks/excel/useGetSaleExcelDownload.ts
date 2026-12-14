import { useMutation } from '@tanstack/react-query';
import dayjs from 'dayjs';
import generateFile from '../../utils/generateFile';
import { getSaleExcelDownloadApi } from '../../../api/sale';

export default function useGetSaleExcelDownload() {
  return useMutation({
    mutationFn: (param: any) => getSaleExcelDownloadApi(param),
    onSuccess: (res) => {
      if (res?.status === 200 && res?.data) {
        generateFile(
          res.data,
          `판매목록_${dayjs().format('YYYY-MM-DD HHmmss')}.xlsx`,
        );
      }
    },
  });
}

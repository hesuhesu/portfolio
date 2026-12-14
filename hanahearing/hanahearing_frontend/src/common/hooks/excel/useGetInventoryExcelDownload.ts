import { useMutation } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { GetInventoryExcelDownloadApiForm } from '../../../page/product/management/interface/inventory';
import { getInventoryExcelDownloadApi } from '../../../api/inventory/inventory';
import generateFile from '../../utils/generateFile';

export default function useGetInventoryExcelDownload() {
  return useMutation({
    mutationFn: (param: GetInventoryExcelDownloadApiForm) =>
      getInventoryExcelDownloadApi(param),
    onSuccess: (res) => {
      if (res?.status === 200 && res?.data) {
        generateFile(
          res.data,
          `재고목록_${dayjs().format('YYYY-MM-DD HHmmss')}.xlsx`,
        );
      }
    },
  });
}

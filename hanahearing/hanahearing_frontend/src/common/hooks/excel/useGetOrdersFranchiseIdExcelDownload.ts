import { useMutation } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { GetOrdersFranchiseIdExcelDownloadApiForm } from '../../../page/order/interface/management';
import { getOrdersFranchiseIdExcelDownloadApi } from '../../../api/order/orderManagementController';
import generateFile from '../../utils/generateFile';

export default function useGetOrdersFranchiseIdExcelDownload() {
  return useMutation({
    mutationFn: (param: GetOrdersFranchiseIdExcelDownloadApiForm) =>
      getOrdersFranchiseIdExcelDownloadApi(param),
    onSuccess: (res) => {
      if (res?.status === 200 && res?.data) {
        generateFile(
          res.data,
          `주문목록_${dayjs().format('YYYY-MM-DD HHmmss')}.xlsx`,
        );
      }
    },
  });
}

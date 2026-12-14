import { useMutation } from '@tanstack/react-query';
import dayjs from 'dayjs';
import generateFile from '../../utils/generateFile';
import { getPostpaidFranchiseIdExcelDownloadApi } from '../../../api/deposit/post_deposit_management';

export default function useGetPostpaidFranchiseIdExcelDownload() {
  return useMutation({
    mutationFn: (param: any) => getPostpaidFranchiseIdExcelDownloadApi(param),
    onSuccess: (res) => {
      if (res?.status === 200 && res?.data) {
        generateFile(
          res.data,
          `후입금목록_${dayjs().format('YYYY-MM-DD HHmmss')}.xlsx`,
        );
      }
    },
  });
}

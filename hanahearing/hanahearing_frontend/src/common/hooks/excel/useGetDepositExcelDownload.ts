import { useMutation } from '@tanstack/react-query';
import dayjs from 'dayjs';
import generateFile from '../../utils/generateFile';
import { getDepositExcelDownloadApi } from '../../../api/deposit/deposit_management';

export default function useGetDepositExcelDownload() {
  return useMutation({
    mutationFn: (param: any) => getDepositExcelDownloadApi(param),
    onSuccess: (res) => {
      if (res?.status === 200 && res?.data) {
        generateFile(
          res.data,
          `예치금목록_${dayjs().format('YYYY-MM-DD HHmmss')}.xlsx`,
        );
      }
    },
  });
}

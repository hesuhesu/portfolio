import { useMutation } from '@tanstack/react-query';
import dayjs from 'dayjs';
import generateFile from '../../utils/generateFile';
import { getRepairExcelDownloadApi } from '../../../api/repair';

export default function useGetRepairExcelDownload() {
  return useMutation({
    mutationFn: (param: any) => getRepairExcelDownloadApi(param),
    onSuccess: (res) => {
      if (res?.status === 200 && res?.data) {
        generateFile(
          res.data,
          `수리목록_${dayjs().format('YYYY-MM-DD HHmmss')}.xlsx`,
        );
      }
    },
  });
}

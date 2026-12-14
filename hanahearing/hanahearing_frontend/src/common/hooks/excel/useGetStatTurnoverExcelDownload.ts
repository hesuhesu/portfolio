import { useMutation } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { getStatTurnoverExcelDownloadApi } from '../../../api/statistics';
import generateFile from '../../utils/generateFile';

type GetStatTurnoverExcelDownloadParam = {
  franchiseId: number | null;
  startAt: string;
  endAt: string;
  hearingAidInclude?: boolean;
  hearingAidExclude?: boolean;
  repair?: boolean;
  sortBy?: string | null;
  sortDir?: 'asc' | 'desc' | null;
};

export default function useGetStatTurnoverExcelDownload() {
  return useMutation({
    mutationFn: (param: GetStatTurnoverExcelDownloadParam) =>
      getStatTurnoverExcelDownloadApi(param),
    onSuccess: (res) => {
      if (res?.status === 200 && res?.data) {
        generateFile(
          res.data,
          `가맹점_매출입_현황_${dayjs().format('YYYY-MM-DD HHmmss')}.xlsx`,
        );
      }
    },
  });
}

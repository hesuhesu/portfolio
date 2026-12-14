import { useMutation } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { getFranchisePointCashExchangeExcelApi } from '../../../../api/franchise/main';
import generateFile from '../../../../common/utils/generateFile';
import { GetPointCashExchangeSearchForm } from '../../interface/main';

export default function useGetFranchisePointCashExchangeExcelDownload() {
  return useMutation({
    mutationFn: (param: GetPointCashExchangeSearchForm) =>
      getFranchisePointCashExchangeExcelApi(param),
    onSuccess: (res, variables) => {
      if (res?.status === 200 && res?.data) {
        generateFile(
          res.data,
          `환전신청목록_${variables.year}${String(variables.month).padStart(2, '0')}_${dayjs().format('YYYYMMDDHHmmss')}.xlsx`,
        );
      }
    },
  });
}

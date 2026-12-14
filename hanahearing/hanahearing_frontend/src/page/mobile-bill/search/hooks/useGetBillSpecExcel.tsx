import { useMutation } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { getBillSpecExcelApi } from '../../../../api/bill/search';
import generateFile from '../../../../common/utils/generateFile';

export default function useGetBillSpecExcel() {
  const { mutate } = useMutation({
    mutationFn: (data: { id: number; title: string }) =>
      getBillSpecExcelApi(data.id),
    onSuccess: (res, variables) => {
      if (res?.status === 200 && res?.data) {
        generateFile(
          res.data,
          `${variables.title}_${dayjs().format('YYYY_MM_DD_HH:mm')}.pdf`,
        );
      }
    },
  });

  const downloadFile = (data: { id: number; title: string }) => {
    mutate(data);
  };

  return { downloadFile };
}

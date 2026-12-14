import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useModal } from '../../../../common/hooks/useModal';
import { getRepairPrintDeliverApi } from '../../../../api/repair';
import generateFile from '../../../../common/utils/generateFile';
import dayjs from 'dayjs';
import { GetRepairIdForm } from '../../interface/management_detail';

export default function usePrintRepairDeliver() {
  const { handleModal } = useModal();
  const qc = useQueryClient();

  const { mutate, mutateAsync } = useMutation({
    mutationFn: (data: GetRepairIdForm) =>
      getRepairPrintDeliverApi(data.repairId ?? 0),
    onSuccess: (res, variables) => {
      const data = res.data;
      const customerName = variables.customerName;
      const repairDate = variables.repairDate;

      generateFile(
        data,
        `수리인도완료증_${customerName}_${dayjs(repairDate).format('YYYY_MM_DD')}.pdf`,
      );
    },
    onError: (err: any) => {
      const data = err.data;

      console.error('error: ', err);
      console.error('error: ', data.code);

      handleModal({
        isOpen: true,
        type: 'alert',
        contents: data.message,
        closeAction: () => {
          if (data.code === 'E090007') {
            qc.invalidateQueries({ queryKey: ['getRepairDetail'] });
          }
        },
      });
    },
  });

  return { mutate, mutateAsync };
}

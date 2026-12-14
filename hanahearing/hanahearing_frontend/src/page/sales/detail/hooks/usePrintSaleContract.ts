import { useMutation, useQueryClient } from '@tanstack/react-query';
import { printSaleContractApi } from '../../../../api/sale';
import { useModal } from '../../../../common/hooks/useModal';
import generateFile from '../../../../common/utils/generateFile';
import dayjs from 'dayjs';
import { SaleBasicType } from '../../interface';

export default function usePrintSaleContract() {
  const { handleModal } = useModal();
  const qc = useQueryClient();

  const { mutate, mutateAsync } = useMutation({
    mutationFn: (data: SaleBasicType) => printSaleContractApi(data.saleId ?? 0),
    onSuccess: (res, variables) => {
      const data = res.data;
      const customerName = variables.customerName;
      const deliveredDate = variables.deliveredDate;

      generateFile(
        data,
        `판매계약서_${customerName}_${dayjs(deliveredDate).format('YYYY_MM_DD')}.pdf`,
      );

      const customerId = variables.customerId;
      if (customerId != null && customerId > 0) {
        qc.invalidateQueries({ queryKey: ['serviceJourney', customerId] });
      }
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
            qc.invalidateQueries({ queryKey: ['getSaleDetail'] });
          }
        },
      });
    },
  });

  return { mutate, mutateAsync };
}

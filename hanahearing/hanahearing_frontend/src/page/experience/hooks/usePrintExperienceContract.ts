import { useMutation, useQueryClient } from '@tanstack/react-query';
import { printExperienceContractApi } from '../../../api/experience';
import { useModal } from '../../../common/hooks/useModal';
import generateFile from '../../../common/utils/generateFile';
import dayjs from 'dayjs';

interface PrintExperienceContractParams {
  experienceId: number;
  customerId?: number;
  customerName?: string;
  deliveredAt?: string | null;
}

export default function usePrintExperienceContract() {
  const { handleModal } = useModal();
  const qc = useQueryClient();

  const { mutate, mutateAsync } = useMutation({
    mutationFn: ({ experienceId }: PrintExperienceContractParams) =>
      printExperienceContractApi(experienceId),
    onSuccess: (res, variables) => {
      const data = res.data;
      const customerName = variables.customerName ?? '체험';
      const deliveredDate = variables.deliveredAt
        ? dayjs(variables.deliveredAt).format('YYYY_MM_DD')
        : dayjs().format('YYYY_MM_DD');

      generateFile(data, `판매계약서_${customerName}_${deliveredDate}.pdf`);

      const customerId = variables.customerId;
      if (customerId != null && customerId > 0) {
        qc.invalidateQueries({ queryKey: ['serviceJourney', customerId] });
      }
    },
    onError: (err: any) => {
      const data = err?.data;

      console.error('error: ', err);

      handleModal({
        isOpen: true,
        type: 'alert',
        contents: data?.message ?? '출력 중 오류가 발생했습니다.',
      });
    },
  });

  return { mutate, mutateAsync };
}

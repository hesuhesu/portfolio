import { useMutation } from '@tanstack/react-query';

import dayjs from 'dayjs';
import { printExperienceAcceptanceApi } from '../../../../../api/experience';
import { useModal } from '../../../../../common/hooks/useModal';
import generateFile from '../../../../../common/utils/generateFile';

interface PrintExperienceAcceptanceParams {
  experienceId: number;
  customerName?: string;
}

export default function usePrintExperienceAcceptance() {
  const { handleModal } = useModal();

  const { mutate, mutateAsync } = useMutation({
    mutationFn: ({ experienceId }: PrintExperienceAcceptanceParams) =>
      printExperienceAcceptanceApi(experienceId),
    onSuccess: (res, variables) => {
      const data = res.data;
      const customerName = variables.customerName ?? '체험';
      const now = dayjs().format('YYYY_MM_DD');

      generateFile(data, `T_동의정보_${customerName}_${now}.pdf`);
    },
    onError: (err: any) => {
      const data = err?.data;

      console.error('error: ', err);

      handleModal({
        isOpen: true,
        type: 'alert',
        contents: data?.message ?? '출력 중 오류가 발생했습니다.',
        depth: 2,
      });
    },
  });

  return { mutate, mutateAsync };
}

import { useParams } from 'react-router-dom';
import { useModal } from '../../../../common/hooks/useModal';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  InsuranceAccessoryFileType,
  postInsuranceAccessoryIdPrintStandardContractApi,
  postInsuranceAccessoryPdfApi,
} from '../../../../api/insurance/accessory';
import { AxiosError } from 'axios';

export const usePostInsuranceAccessoryIdPrintStandardContract = (
  saleId: number,
) => {
  const { id: insuranceAccessoryId } = useParams<{
    id: string;
  }>();
  const { handleModal } = useModal();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (fileType: InsuranceAccessoryFileType) =>
      postInsuranceAccessoryIdPrintStandardContractApi(
        Number(insuranceAccessoryId),
        saleId,
      ),
    onSuccess: async (res) => {
      await queryClient.invalidateQueries({
        queryKey: ['getInsuranceAccessoryDetail', insuranceAccessoryId],
      });
      // handleModal({
      //   isOpen: true,
      //   title: '출력 완료',
      //   contents: res?.data?.result || '출력하였습니다.',
      //   type: 'confirm',
      // });
    },
    onError: (err) => {
      let message = '출력하는 중 문제가 발생하였습니다.';

      if (err instanceof AxiosError && err.response?.data?.message) {
        message = err.response.data.message;
      }

      handleModal({
        isOpen: true,
        title: '출력 실패',
        contents: message || '출력하는 중 문제가 발생하였습니다.',
        type: 'error',
      });
    },
  });
};

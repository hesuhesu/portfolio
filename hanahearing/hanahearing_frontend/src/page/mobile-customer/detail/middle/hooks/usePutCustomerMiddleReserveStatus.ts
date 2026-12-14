import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useModal } from '../../../../../common/hooks/useModal';
import { useCustomerDetailCommonData } from '../../features/CustomerDetailCommonDataProvider';
import { useParams } from 'react-router-dom';
import { putCustomerMiddleReserveStatusApi } from '../../../../../api/customer/middleReserve';

export default function usePutCustomerMiddleReserveStatus() {
  const { handleModal } = useModal();
  const qc = useQueryClient();
  const { id: customerId } = useParams();

  const {
    commonData,
    setCommonData,
    commonDataNavigation,
    defaultNavigateUrl,
  } = useCustomerDetailCommonData();

  const { mutate, mutateAsync } = useMutation({
    mutationFn: (param: {
      reserveId: number;
      newStatus: number;
      reserveAt?: string;
      franchiseId: number;
      isSkipSend?: boolean;
    }) =>
      putCustomerMiddleReserveStatusApi(
        param.reserveId,
        param.newStatus,
        param.franchiseId,
        param.isSkipSend,
      ),
    onSuccess: (res, variables) => {
      const data = res.data;

      if (data.code === '0000') {
        qc.invalidateQueries({
          queryKey: ['serviceJourney'],
        });
        const successMessage =
          variables.newStatus === 2
            ? '방문확인 처리되었습니다. 익일 11:00에 만족도조사 문자가 해당 고객에게 발송됩니다.'
            : data.message;
        handleModal({
          isOpen: true,
          type: 'confirm',
          contents: successMessage,
          closeAction: () => {
            qc.invalidateQueries({ queryKey: ['getCustomerMiddleCard'] });
            qc.invalidateQueries({ queryKey: ['postScheduleCard'] }),
              commonDataNavigation(
                defaultNavigateUrl === 'mobile/customer/management' ||
                  defaultNavigateUrl === 'customer/management'
                  ? `${defaultNavigateUrl}/${customerId}`
                  : `${defaultNavigateUrl}`,
                {
                  ...commonData,
                  rs: variables.reserveId,
                  date: variables.reserveAt,
                },
                false,
              );
          },
        });
      } else {
        handleModal({
          isOpen: true,
          type: 'alert',
          contents: data.message,
        });
      }
    },
    onError: (err: any) => {
      const data = err.data;

      console.error('error: ', err);
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: data.message,
      });
    },
  });

  return { mutate, mutateAsync };
}

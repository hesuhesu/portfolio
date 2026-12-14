import { UseFormReturn } from 'react-hook-form';
import { useAtomValue } from 'jotai/index';
import { CustomerMiddleReserveType } from '../../../customer/detail/middle/interface';
import { useModal } from '../../../../common/hooks/useModal';
import { franchiseIdAtom, jwtInfo } from '../../../../common/state';
import usePostMainpageReserve from '../usePostMainpageReserve';
import { useGetCustomerCustomerId } from '../../../customer/detail/left/default/hooks/useGetCustomerCustomerId';

export default function useDashboardReserve(
  reserveEditDataForm: UseFormReturn<CustomerMiddleReserveType>,
  onModalClose?: () => void,
) {
  const { handleModal } = useModal();
  const franchiseId = useAtomValue(franchiseIdAtom) ?? 0;
  const jwt = useAtomValue(jwtInfo);
  const userId = jwt?.userId;

  const { data: getCustomerCustomerId } = useGetCustomerCustomerId(
    Number(reserveEditDataForm.watch('customerId')),
  );
  const getCustomerCustomerIdPhoneNumberList =
    getCustomerCustomerId?.customerPhoneNumberList;

  // 예약 등록
  const { mutate: mutatePostMainpageReserve } = usePostMainpageReserve({
    depth: 2,
    onModalClose: onModalClose,
  });
  const btnReserveSave = (isValidSuccess: boolean) => {
    if (reserveEditDataForm.getValues('customerId') === 0) {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: '고객을 선택해주세요.',
        depth: 2,
      });
      return;
    }

    if (
      reserveEditDataForm.getValues('reserveAt') === '' ||
      reserveEditDataForm.getValues('reserveEndAt') === ''
    ) {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: '예약 일시를 입력해주세요.',
        depth: 2,
      });
      return;
    }

    if (!isValidSuccess) {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: '선택한 시간에 예약 건이 존재합니다.',
        depth: 2,
      });
      return;
    }

    if (
      !getCustomerCustomerIdPhoneNumberList ||
      getCustomerCustomerIdPhoneNumberList?.length < 1
    ) {
      handleModal({
        isOpen: true,
        contents:
          '등록된 연락처가 없어 예약 문자가 발송되지 않습니다. 진행하시겠습니까?',
        type: 'warning',
        depth: 2,
        callback: () => {
          // 등록
          mutatePostMainpageReserve({
            ...reserveEditDataForm.getValues(),
            customerId: Number(
              reserveEditDataForm.getValues('customerId') ?? 0,
            ),
            managerId: Number(userId ?? 0),
            franchiseId: franchiseId ?? 0,
            hearingAidIdList: reserveEditDataForm.getValues('hearingAidIdList'),
            isSkipSend: true,
          });
        },
      });
    } else {
      // 등록
      mutatePostMainpageReserve({
        ...reserveEditDataForm.getValues(),
        customerId: Number(reserveEditDataForm.getValues('customerId') ?? 0),
        managerId: Number(userId ?? 0),
        franchiseId: franchiseId ?? 0,
        hearingAidIdList: reserveEditDataForm.getValues('hearingAidIdList'),
        isSkipSend: false,
      });
    }
  };

  return {
    btnReserveSave,
  };
}

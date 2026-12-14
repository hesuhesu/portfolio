import { UseFormReturn } from 'react-hook-form';
import { useAtomValue } from 'jotai/index';
import { CustomerMiddleReserveType } from '../../../customer/detail/middle/interface';
import { useModal } from '../../../../common/hooks/useModal';
import { franchiseIdAtom, jwtInfo } from '../../../../common/state';
import usePostMainpageReserve from '../usePostMainpageReserve';

export default function useDashboardReserve(
  reserveEditDataForm: UseFormReturn<CustomerMiddleReserveType>,
  onModalClose?: () => void,
) {
  const { handleModal } = useModal();
  const franchiseId = useAtomValue(franchiseIdAtom) ?? 0;
  const jwt = useAtomValue(jwtInfo);
  const userId = jwt?.userId;

  // 예약 등록
  const { mutate: mutatePostMainpageReserve } = usePostMainpageReserve({
    depth: 2,
    onModalClose: onModalClose,
  });
  const btnReserveSave = (isValidSuccess: boolean) => {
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

    // 등록
    mutatePostMainpageReserve({
      ...reserveEditDataForm.getValues(),
      customerId: Number(reserveEditDataForm.getValues('customerId') ?? 0),
      managerId: Number(userId ?? 0),
      franchiseId: franchiseId ?? 0,
      hearingAidIdList: reserveEditDataForm.getValues('hearingAidIdList'),
    });
  };

  return {
    btnReserveSave,
  };
}

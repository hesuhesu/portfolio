import { UseFormReturn } from 'react-hook-form';
import { useParams } from 'react-router-dom';
import { useAtomValue } from 'jotai/index';
import { franchiseIdAtom, jwtInfo } from '../../../../../../common/state';
import { CustomerMiddleReserveType } from '../../interface';
import usePostCustomerMiddleReserve from '../usePostCustomerMiddleReserve';
import { useModal } from '../../../../../../common/hooks/useModal';
import usePutCustomerMiddleReserve from '../usePutCustomerMiddleReserve';

export default function useReserve(
  reserveEditDataForm: UseFormReturn<CustomerMiddleReserveType>,
  onClickBtn: (i: string) => any,
) {
  const { handleModal } = useModal();
  const { id: customerId } = useParams();
  const franchiseId = useAtomValue(franchiseIdAtom) ?? 0;
  const jwt = useAtomValue(jwtInfo);
  const userId = jwt?.userId;

  // 예약 수정 폼 표시
  const btnReserveModify = (card: CustomerMiddleReserveType) => {
    onClickBtn('1');

    reserveEditDataForm.reset(card);
  };

  // 예약 등록/수정
  const { mutate: mutatePostCustomerMiddleReserve } =
    usePostCustomerMiddleReserve();
  const { mutate: mutatePutCustomerMiddleReserve } =
    usePutCustomerMiddleReserve();
  const btnReserveSave = (isValidSuccess: boolean) => {
    if (
      reserveEditDataForm.getValues('reserveAt') === '' ||
      reserveEditDataForm.getValues('reserveEndAt') === ''
    ) {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: '예약 일시를 입력해주세요.',
      });
      return;
    }

    if (!isValidSuccess) {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: '선택한 시간에 예약 건이 존재합니다.',
      });
      return;
    }

    if (reserveEditDataForm.getValues('reserveId') === 0) {
      // 등록
      mutatePostCustomerMiddleReserve({
        ...reserveEditDataForm.getValues(),
        customerId: Number(customerId ?? 0),
        managerId: Number(userId ?? 0),
        franchiseId: franchiseId ?? 0,
        hearingAidIdList: reserveEditDataForm
          .getValues('hearingAidInfoList')
          .map((item) => Number(item.customerHearingAidId)),
      });
    } else {
      // 수정
      mutatePutCustomerMiddleReserve({
        ...reserveEditDataForm.getValues(),
        hearingAidIdList: reserveEditDataForm
          .getValues('hearingAidInfoList')
          .map((item) => Number(item.customerHearingAidId)),
      });
    }
  };

  // 예약 등록/수정 폼 취소
  const btnReserveCancel = () => {
    onClickBtn('0');
  };

  const btnReserveReSave = (card: any) => {
    mutatePostCustomerMiddleReserve({
      ...card,
      hearingAidIdList: card.hearingAidInfoList.map((item: any) =>
        Number(item.customerHearingAidId),
      ),
    });
  };

  return {
    btnReserveModify,
    btnReserveSave,
    btnReserveCancel,
    btnReserveReSave,
  };
}

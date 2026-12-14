import { UseFormReturn } from 'react-hook-form';
import { RepairType } from '../../../../../repair/interface';
import { useModal } from '../../../../../../common/hooks/useModal';
import { useParams } from 'react-router-dom';
import { useAtomValue } from 'jotai/index';
import { franchiseIdAtom, jwtInfo } from '../../../../../../common/state';
import usePostRepair from '../usePostRepair';
import usePutRepair from '../usePutRepair';

export default function useRepair(
  repairEditDataForm: UseFormReturn<RepairType>,
  onClickBtn: (i: string) => any,
) {
  const { handleModal } = useModal();
  const { id: customerId } = useParams();
  const franchiseId = useAtomValue(franchiseIdAtom) ?? 0;
  const jwt = useAtomValue(jwtInfo);
  const userId = jwt?.userId;

  // 수리 수정 폼 표시
  const btnRepairModify = (card: RepairType) => {
    onClickBtn('4');

    repairEditDataForm.reset(card);
  };

  // 수리 등록/수정
  const { mutate: mutatePostRepair } = usePostRepair();
  const { mutate: mutatePutRepair } = usePutRepair();
  const btnRepairSave = () => {
    if (repairEditDataForm.getValues('repairDate') === '') {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: '접수 일시를 입력해주세요.',
      });
      return;
    }

    if (repairEditDataForm.getValues('hearingAidInfo') === null) {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: '보청기를 선택해주세요.',
      });
      return;
    }

    if (repairEditDataForm.getValues('repairType') === '') {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: '수리 분류를 선택해주세요.',
      });
      return;
    }

    if (repairEditDataForm.getValues('paymentType') === '') {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: '가격 분류를 선택해주세요.',
      });
      return;
    }

    if (repairEditDataForm.getValues('content') === '') {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: '수리 내용을 작성해주세요.',
      });
      return;
    }

    if (!repairEditDataForm.getValues('repairId')) {
      // 등록
      mutatePostRepair({
        ...repairEditDataForm.getValues(),
        franchiseId: franchiseId ?? 0,
        customerId: Number(customerId ?? 0),
        managerId: Number(userId ?? 0),
      });
    } else {
      // 수정
      mutatePutRepair({ ...repairEditDataForm.getValues() });
    }
  };

  // 수리 등록/수정 폼 취소
  const btnRepairCancel = () => {
    onClickBtn('0');
  };

  return { btnRepairModify, btnRepairSave, btnRepairCancel };
}

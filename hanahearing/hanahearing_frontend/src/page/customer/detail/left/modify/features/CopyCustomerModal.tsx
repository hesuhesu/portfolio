import { useEffect } from 'react';
import { useMutation } from '@tanstack/react-query';
import { postCustomerCopyApi } from '../../../../../../api/customer';
import Modal from 'react-bootstrap/esm/Modal';
import InputSelectUc from '../../../../../../common/component/fields/select/InputSelectUc';
import { useGetFranchiseUserIdFranchise } from '../../../../../franchise/main/hooks/useGetFranchiseUserIdFranchise';
import { useAtomValue } from 'jotai';
import { jwtInfo } from '../../../../../../common/state';
import { useModal } from '../../../../../../common/hooks/useModal';
import { useForm } from 'react-hook-form';

interface Props {
  customerId: number;
}

export default function CopyCustomerModal({ customerId }: Props) {
  const jwt = useAtomValue(jwtInfo);

  const { handleModal, resetModal } = useModal();
  const { control, watch, setValue } = useForm<{
    franchiseId: number;
  }>({ defaultValues: { franchiseId: 0 } });

  const { data: getFranchiseUserIdFranchise } = useGetFranchiseUserIdFranchise(
    Number(jwt?.userId),
  );
  const { mutate: copyCustomer, isPending } = useMutation({
    mutationFn: () =>
      postCustomerCopyApi({ customerId, franchiseId: watch('franchiseId') }),
    onSuccess: (res) => {
      if (res?.data?.code === '0000') {
        handleModal({
          isOpen: true,
          type: 'confirm',
          depth: 2,
          closeAction: () => resetModal(1),
          contents: '전송되었습니다.',
        });
      } else {
        handleModal({
          isOpen: true,
          type: 'confirm',
          depth: 2,
          contents: '전송에 실패했습니다.',
        });
      }
    },
    onError: (err: any) => {
      const data = err.data;
      handleModal({
        isOpen: true,
        type: 'alert',
        depth: 2,
        contents: '전송에 실패했습니다.',
      });
    },
  });

  const handleSend = () => {
    if (watch('franchiseId') === 0) {
      handleModal({
        isOpen: true,
        type: 'alert',
        depth: 2,
        contents: '가맹점을 선택해주세요.',
      });

      return;
    }

    handleModal({
      isOpen: true,
      type: 'warning',
      depth: 2,
      contents: '전송하시겠습니까?',
      callback: copyCustomer,
    });
  };

  useEffect(() => {
    if (getFranchiseUserIdFranchise) {
      getFranchiseUserIdFranchise[0] &&
        setValue('franchiseId', getFranchiseUserIdFranchise[0].franchiseId);
    }
  }, [getFranchiseUserIdFranchise]);

  return (
    <>
      <Modal.Body>
        <div className="table_stats mb-2">전송 할 가맹점</div>
        <InputSelectUc control={control} name={'franchiseId'}>
          {getFranchiseUserIdFranchise?.map((el: any) => (
            <option value={el.franchiseId}>{el.centerName}</option>
          ))}
        </InputSelectUc>
      </Modal.Body>
      <Modal.Footer>
        <button
          className="btn btn-primary color-3 w-60px btn_sm"
          onClick={handleSend}
        >
          전송
        </button>
      </Modal.Footer>
    </>
  );
}

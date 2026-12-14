import Modal from 'react-bootstrap/Modal';
import { usePostDepositBalance } from '../../../hooks/usePostDepositBalance';
import { useGetFranchiseUserIdFranchise } from '../../../../franchise/main/hooks/useGetFranchiseUserIdFranchise';
import { useAtomValue } from 'jotai/index';
import { jwtInfo } from '../../../../../common/state';
import InputSelectUc from '../../../../../common/component/fields/select/InputSelectUc';
import { useForm } from 'react-hook-form';
import { useEffect } from 'react';
import DisplayNumber from '../../../../../common/component/fields/number/DisplayNumber';
import InputNumber from '../../../../../common/component/fields/number/InputNumber';
import { useModal } from '../../../../../common/hooks/useModal';
import usePostDepositRefund from '../../../hooks/usePostDepositRefund';

type PropsType = {};

export default function RefundDepositModal({}: PropsType) {
  const jwt = useAtomValue(jwtInfo);

  const { handleModal } = useModal();
  const { control, watch, setValue } = useForm<{
    franchiseId: number;
    transferAmount: number;
  }>({ defaultValues: { franchiseId: 0, transferAmount: 0 } });

  const { data: postDepositBalance } = usePostDepositBalance(
    watch('franchiseId'),
  );
  const { data: getFranchiseUserIdFranchise } = useGetFranchiseUserIdFranchise(
    Number(jwt?.userId),
  );
  const { mutate: mutateRefund } = usePostDepositRefund();

  const btnConfirm = () => {
    handleModal({
      isOpen: true,
      type: 'warning',
      contents: '출금 후 취소할 수 없습니다. 진행하시겠습니까?',
      depth: 2,
      callback: () =>
        mutateRefund({
          franchiseId: watch('franchiseId'),
          transferAmount: watch('transferAmount'),
        }),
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
        <div className="table_stats mb-2">가맹점</div>
        <InputSelectUc control={control} name={'franchiseId'}>
          {getFranchiseUserIdFranchise?.map((el: any) => (
            <option value={el.franchiseId}>{el.centerName}</option>
          ))}
        </InputSelectUc>
        <div className="deposit-refund-balance-box mt-2">
          <span className="deposit-refund-balance-label">현재 예치금</span>
          <span className="deposit-refund-balance-amount">
            <DisplayNumber value={postDepositBalance} suffix={' 원'} />
          </span>
        </div>
        <div className="table_stats mb-2">출금 금액</div>

        <div className="deposit-refund-input-wrapper">
          <InputNumber
            className="form-control text-end"
            displayType={'input'}
            value={watch('transferAmount')}
            onValueChange={({ floatValue }) => {
              setValue('transferAmount', floatValue ?? 0);
            }}
            thousandSeparator
          />
          <span className="deposit-refund-input-suffix">원</span>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <button
          className="btn btn-primary color-3 w-60px btn_sm"
          onClick={btnConfirm}
        >
          출금
        </button>
      </Modal.Footer>
    </>
  );
}

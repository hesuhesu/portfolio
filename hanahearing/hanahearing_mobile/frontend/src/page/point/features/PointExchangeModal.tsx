import { useEffect, useState } from 'react';
import ModalBtnPublish from '@/publishing/common/components/button/ModalBtnPublish';
import CommonModalPublish from '@/publishing/common/components/modal/CommonModalPublish';
import {
  CASH_EXCHANGE_MIN_POINTS,
  formatPointAmount,
} from '../constants/pointPolicy';

const BANK_OPTIONS = [
  'KB국민은행',
  '신한은행',
  '우리은행',
  '하나은행',
  'NH농협은행',
  'IBK기업은행',
  '카카오뱅크',
  '토스뱅크',
] as const;

type PointExchangeModalProps = {
  isOpen: boolean;
  pointBalance: number;
  isSubmitting: boolean;
  errorMessage?: string | null;
  onClose: () => void;
  onSubmit: (payload: {
    bank: string;
    accountName: string;
    accountNumber: string;
    amount: number;
  }) => void;
};

/** 포인트 현금 환전 신청 모달 */
function PointExchangeModal({
  isOpen,
  pointBalance,
  isSubmitting,
  errorMessage,
  onClose,
  onSubmit,
}: PointExchangeModalProps) {
  const [bank, setBank] = useState('');
  const [accountName, setAccountName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [amountText, setAmountText] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setBank('');
    setAccountName('');
    setAccountNumber('');
    setAmountText('');
    setValidationError(null);
  }, [isOpen]);

  const handleSubmit = () => {
    if (!bank) {
      setValidationError('은행을 선택해 주세요.');
      return;
    }
    if (!accountName.trim()) {
      setValidationError('예금주명을 입력해 주세요.');
      return;
    }
    if (!accountNumber.trim()) {
      setValidationError('계좌번호를 입력해 주세요.');
      return;
    }

    const amount = Number(amountText.replace(/,/g, ''));
    if (!Number.isFinite(amount) || amount < CASH_EXCHANGE_MIN_POINTS) {
      setValidationError(
        `최소 ${formatPointAmount(CASH_EXCHANGE_MIN_POINTS)}P부터 환전 가능합니다.`,
      );
      return;
    }
    if (amount > pointBalance) {
      setValidationError('보유 포인트보다 많이 환전할 수 없습니다.');
      return;
    }

    setValidationError(null);
    onSubmit({
      bank,
      accountName: accountName.trim(),
      accountNumber: accountNumber.replace(/\D/g, ''),
      amount,
    });
  };

  return (
    <CommonModalPublish
      isOpen={isOpen}
      onClose={onClose}
      title="포인트 환전"
      className="maxw-328px"
      children={
        <>
          <article className="shadow_wrap earn_card ver2 mb-16px">
            <span className="fw-700 f-18px lh-140 t-orange3 g-8px">
              보유 포인트
            </span>
            <b className="f-24px lh-140 t-right t-brown">
              {formatPointAmount(pointBalance)}
              <span className="f-15px fw-700 t-brown ml-4px">P</span>
            </b>
          </article>

          <div className="flex_col w-100 g-12px">
            <label className="flex_col w-100 g-8px">
              <span className="fw-600 lh-140 t-grey3">은행</span>
              <select
                className="my_select"
                value={bank}
                onChange={(event) => setBank(event.target.value)}
              >
                <option value="" disabled>
                  은행을 선택하세요.
                </option>
                {BANK_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex_col w-100 g-8px">
              <span className="fw-600 lh-140 t-grey3">계좌명</span>
              <input
                type="text"
                className="my_input"
                placeholder="예금주명 입력"
                value={accountName}
                onChange={(event) => setAccountName(event.target.value)}
              />
            </label>

            <label className="flex_col w-100 g-8px">
              <span className="fw-600 lh-140 t-grey3">계좌번호</span>
              <input
                type="text"
                className="my_input"
                placeholder="- 없이 입력"
                inputMode="numeric"
                value={accountNumber}
                onChange={(event) =>
                  setAccountNumber(event.target.value.replace(/\D/g, ''))
                }
              />
            </label>

            <label className="flex_col w-100 g-8px">
              <span className="fw-600 lh-140 t-grey3">환전할 포인트</span>
              <input
                type="text"
                className="my_input"
                placeholder="환전할 포인트 입력"
                inputMode="numeric"
                value={amountText}
                onChange={(event) =>
                  setAmountText(event.target.value.replace(/[^\d,]/g, ''))
                }
              />
            </label>

            <p className="f-14px lh-140 t-grey">
              1P = 1원 · 최소 {formatPointAmount(CASH_EXCHANGE_MIN_POINTS)}P부터
              환전 가능
            </p>
            {validationError || errorMessage ? (
              <p className="input-error" role="alert">
                {validationError ?? errorMessage}
              </p>
            ) : null}
          </div>
        </>
      }
      footer={
        <div className="flex_row_center g-12px">
          <ModalBtnPublish btnText="취소" className="grey" onClick={onClose} />
          <ModalBtnPublish
            btnText={isSubmitting ? '신청 중...' : '환전신청'}
            className="color1"
            onClick={handleSubmit}
          />
        </div>
      }
    />
  );
}

export default PointExchangeModal;

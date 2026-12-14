import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import { Modal } from 'react-bootstrap';
import { useModal } from '../../../../../../common/hooks/useModal';
import { IssueMoAppOtpResponse } from '../interface';
import { usePostCustomerMoAppOtp } from '../hooks/usePostCustomerMoAppOtp';

const getOtpDigits = (otp: string) => otp.replace(/\D/g, '').split('');

/** OTP 발급 모달 — 3분 카운트다운·재발급 */
const MoAppCodeOtpModal = ({
  customerId,
  customerName,
  franchiseName,
  initialOtp,
}: {
  customerId: number;
  customerName: string;
  franchiseName?: string;
  initialOtp: IssueMoAppOtpResponse;
}) => {
  const { resetModal, handleModal } = useModal();
  const [otpData, setOtpData] = useState(initialOtp);
  const [remainingSec, setRemainingSec] = useState(0);

  const showOtpError = (message: string) => {
    handleModal({
      isOpen: true,
      title: 'OTP 발급',
      contents: message,
      type: 'error',
      depth: 2,
    });
  };

  const { mutate: issueOtp, isPending: isReissuing } = usePostCustomerMoAppOtp(
    customerId,
    (result) => setOtpData(result),
    showOtpError,
  );

  useEffect(() => {
    const calcRemaining = () => {
      const diff = dayjs(otpData.expiresAt).diff(dayjs(), 'second');
      setRemainingSec(Math.max(0, diff));
    };
    calcRemaining();
    const timer = setInterval(calcRemaining, 1000);
    return () => clearInterval(timer);
  }, [otpData.expiresAt]);

  const formatRemaining = () => {
    const min = Math.floor(remainingSec / 60);
    const sec = remainingSec % 60;
    return `${min}:${sec.toString().padStart(2, '0')}`;
  };

  const centerLabel = franchiseName?.trim() || '센터';

  const handleClose = () => resetModal(1);

  const handleReissue = () => {
    if (isReissuing) return;
    issueOtp();
  };

  return (
    <>
      <Modal.Header className="mo-app-otp-modal__header">
        <Modal.Title>인증번호 발급</Modal.Title>
      </Modal.Header>
      <Modal.Body className="mo-app-otp-modal__body">
        <p className="mo-app-otp-modal__desc">
          {centerLabel} - {customerName} 고객님께 인증번호를 발급합니다. 발급 후
          3분 내에 입력해야 합니다.
        </p>
        <div className="mo-app-otp-modal__panel">
          <p className="mo-app-otp-modal__panel-label">인증번호</p>
          <p
            className="mo-app-otp-modal__code"
            aria-label={`인증번호 ${otpData.otp}`}
          >
            {getOtpDigits(otpData.otp).map((digit, index) => (
              <span
                key={`${digit}-${index}`}
                className="mo-app-otp-modal__code-digit"
              >
                {digit}
              </span>
            ))}
          </p>
          <p className="mo-app-otp-modal__timer">
            남은 시간 <span>{formatRemaining()}</span>
          </p>
        </div>
      </Modal.Body>
      <Modal.Footer className="mo-app-otp-modal__footer">
        <button
          type="button"
          className="mo-app-otp-modal__btn mo-app-otp-modal__btn--close"
          onClick={handleClose}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M6 6l12 12M18 6L6 18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          닫기
        </button>
        <button
          type="button"
          className="mo-app-otp-modal__btn mo-app-otp-modal__btn--reissue"
          onClick={handleReissue}
          disabled={isReissuing}
        >
          재발급
        </button>
      </Modal.Footer>
    </>
  );
};

export default MoAppCodeOtpModal;

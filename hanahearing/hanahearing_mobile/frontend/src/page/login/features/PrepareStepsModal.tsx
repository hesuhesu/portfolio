import { useEffect, useRef } from 'react';
import ModalBtnPublish from '@/publishing/common/components/button/ModalBtnPublish';
import { useLoginOnboardingActions } from '../hooks/useLoginOnboardingActions';

type PrepStepItemProps = {
  label: string;
  done: boolean;
  disabled?: boolean;
  onClick: () => void;
  iconClassName?: string;
};

function PrepStepItem({
  label,
  done,
  disabled,
  onClick,
  iconClassName,
}: PrepStepItemProps) {
  return (
    <button
      type="button"
      className={`prep_step_btn${done ? ' done' : ''}`}
      onClick={onClick}
      disabled={disabled}
      aria-label={done ? `${label} 완료` : label}
    >
      <div className="flex_row_center g-12px">
        <div
          className={`prep_shield_icon${iconClassName ? ` ${iconClassName}` : ''}`}
          aria-hidden="true"
        />
        <span className="prep_step_label">{label}</span>
      </div>
      <div className="prep_step_arrow" aria-hidden="true" />
    </button>
  );
}

/** 미완료 시 푸터 메뉴 클릭 — 준비 단계 안내 모달 */
function PrepareStepsModal({ onClose }: { onClose: () => void }) {
  const hasOpenedRef = useRef(false);
  const { state, goOtpLogin, completeListeningRecord, completeFittingGuide } =
    useLoginOnboardingActions(onClose);

  useEffect(() => {
    hasOpenedRef.current = true;
    document.body.style.overflow = 'hidden';

    return () => {
      if (hasOpenedRef.current) {
        document.body.style.overflow = 'unset';
      }
    };
  }, []);

  return (
    <div className="modal_wrap" onClick={onClose} role="presentation">
      <div
        className="modal_contents prep_steps_modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="prep-steps-title"
      >
        <div className="modal_icon" aria-hidden="true" />

        <p id="prep-steps-title" className="prep_steps_modal__title">
          먼저 준비 단계를 완료해주세요
        </p>
        <p className="prep_steps_modal__desc">
          아래 항목을 모두 완료하면
          <br />
          다른 기능을 이용할 수 있어요.
        </p>

        <div className="prep_step_list">
          <PrepStepItem
            label="전문가 확인 (OTP 인증)"
            iconClassName="icon1"
            done={state.otp}
            disabled={state.otp}
            onClick={goOtpLogin}
          />
          <PrepStepItem
            label="청취 상태 기록 연습"
            iconClassName="icon2"
            done={state.listeningRecord}
            disabled={!state.otp || state.listeningRecord}
            onClick={completeListeningRecord}
          />
          <PrepStepItem
            label="첫 착용 적용 가이드"
            iconClassName="icon3"
            done={state.fittingGuide}
            disabled={!state.otp || state.fittingGuide}
            onClick={completeFittingGuide}
          />
        </div>

        <ModalBtnPublish btnText="확인" className="color1" onClick={onClose} />
      </div>
    </div>
  );
}

export default PrepareStepsModal;

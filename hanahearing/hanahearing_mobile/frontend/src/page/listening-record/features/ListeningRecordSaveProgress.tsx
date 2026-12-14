/** 저장 진행 오버레이 — 웹 응답 저장(0/2)→앱 주변소리 업로드(1/2)→완료(2/2) 단계 표시 */
export type SaveProgressStep = 0 | 1 | 2;

const STEP_MESSAGES: Record<SaveProgressStep, string> = {
  0: '고객님의 소중한 의견을 저장하고 있습니다.',
  1: '고객님의 주변 소리를 저장하고 있습니다.',
  2: '저장이 완료되었습니다.',
};

// 단계가 진행될수록 채워지는 진행바 — 0%부터 시작하면 멈춘 듯 보여 단계별 누적값 사용
const STEP_PERCENT: Record<SaveProgressStep, number> = {
  0: 33,
  1: 66,
  2: 100,
};

type ListeningRecordSaveProgressProps = {
  step: SaveProgressStep;
};

function ListeningRecordSaveProgress({
  step,
}: ListeningRecordSaveProgressProps) {
  const isDone = step >= 2;
  const percent = STEP_PERCENT[step];

  return (
    <div className="save_progress" role="status" aria-live="polite">
      <div className="save_progress__card flex_col_center g-16px">
        <span className="save_progress__step">STEP {step} / 2</span>

        {isDone ? (
          <img
            className="save_progress__icon"
            src={`${import.meta.env.BASE_URL}assets/icons/checkmark_ani.svg`}
            alt=""
            aria-hidden="true"
            width={120}
          />
        ) : (
          <span className="save_progress__spinner" aria-hidden="true" />
        )}

        <p className="fw-700 f-20px lh-140 t-center">
          {isDone ? '저장 완료!' : '저장 중입니다'}
        </p>
        <p className="f-16px lh-140 t-grey t-center">{STEP_MESSAGES[step]}</p>

        <div className="save_progress__bar w-100">
          <span
            className="save_progress__bar_fill"
            style={{ width: `${percent}%` }}
          />
        </div>
        <span className="f-14px t-grey">{percent}%</span>
      </div>
    </div>
  );
}

export default ListeningRecordSaveProgress;

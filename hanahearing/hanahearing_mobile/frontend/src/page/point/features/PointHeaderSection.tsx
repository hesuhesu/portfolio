import type { GetPointSummaryResponse } from '@/api/point';

type PointHeaderSectionProps = {
  formattedBalance: string;
  isBalanceLoading: boolean;
  summary: GetPointSummaryResponse | undefined;
  isSummaryLoading: boolean;
};

/** 적립금 허브 상단 — 잔액·누적 기록 회차 */
function PointHeaderSection({
  formattedBalance,
  isBalanceLoading,
  summary,
  isSummaryLoading,
}: PointHeaderSectionProps) {
  const totalRounds = summary?.totalCompletedRounds ?? 0;

  return (
    <section className="shadow_wrap yellow pd-20px mb-20px">
      <div className="flex_row_between">
        <div className="flex_col g-4px">
          <p className="fw-700 f-14px lh-140 t-orange3">
            청취 기록으로 모은 포인트
          </p>
          <span className="fw-700 f-20px lh-140 t-brown">
            <b className="f-32px mr-7px">
              {isBalanceLoading ? '-' : formattedBalance}
            </b>
            p
          </span>
        </div>
        <div className="flex_col_center g-4px">
          <img
            alt="청취 기록 아이콘"
            src={`${import.meta.env.BASE_URL}assets/icons/s_icon8.svg`}
            aria-hidden="true"
          />
          <span className="fw-500 f-14px lh-140 t-orange3">
            {isSummaryLoading ? '-' : `${totalRounds}회 기록`}
          </span>
        </div>
      </div>
    </section>
  );
}

export default PointHeaderSection;

import PointRouletteAmount from '@/page/home/features/PointRouletteAmount';

type ListeningRecordPointBalanceCardProps = {
  balance: number | undefined;
  isLoading: boolean;
  activeCode: string | null;
  onClick?: () => void;
};

/** 청취 기록 허브 — 적립금 잔액 카드 */
function ListeningRecordPointBalanceCard({
  balance,
  isLoading,
  activeCode,
  onClick,
}: ListeningRecordPointBalanceCardProps) {
  return (
    <button
      type="button"
      className="shadow_wrap earn_card mb-16px"
      onClick={onClick}
    >
      <span className="fw-700 f-18px lh-140 t-orange3">보유 포인트</span>
      <div className="flex_row_center g-14px">
        <PointRouletteAmount
          key={activeCode}
          amount={balance}
          isLoading={isLoading}
          className="f-20px lh-140 t-right t-brown"
        />
        <div className="s_arrow yellow" aria-hidden="true" />
      </div>
    </button>
  );
}

export default ListeningRecordPointBalanceCard;

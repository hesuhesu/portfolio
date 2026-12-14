import DisplayNumber from '../../../../../../../../common/component/fields/number/DisplayNumber';

type Props = {
  totalAmount: number;
  completedAmount: number;
  unpaidAmount: number;
};

// 결제 현황 요약 통계
export default function PaymentStats({
  totalAmount,
  completedAmount,
  unpaidAmount,
}: Props) {
  return (
    <div className="stats_outer important-14px">
      <div className="stats_box black">
        <div className="title">총 결제 금액</div>
        <div className="stat">
          <DisplayNumber value={totalAmount} suffix={'원'} />
        </div>
      </div>
      <div className="stats_box blue">
        <div className="title">결제 완료 금액</div>
        <div className="stat">
          <DisplayNumber value={completedAmount} suffix={'원'} />
        </div>
      </div>
      <div className="stats_box red">
        <div className="title">미수금</div>
        <div className="stat">
          <DisplayNumber value={unpaidAmount} suffix={'원'} />
        </div>
      </div>
    </div>
  );
}

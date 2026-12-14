const Header = ({
  getPostpaidAmountFranchiseId,
  postDepositBalance,
  selectFranchiseName,
  selectFranchiseBank,
}: {
  getPostpaidAmountFranchiseId: number;
  postDepositBalance: number;
  selectFranchiseName: string;
  selectFranchiseBank: string;
}) => {
  const handleDepositPayment = () => {};
  const formatNumberWithComma = (value: number | string) => {
    const num = Number(value);
    if (isNaN(num)) return String(value); // 숫자 변환 불가 시 원본 문자열 반환
    return num.toLocaleString();
  };

  return (
    <div className="box_container">
      <div></div>
      <div className="box-branch-2">
        <div></div>
        <div className="branch_name">{selectFranchiseName}</div>

        <div className="branch_text">
          <div className="branch-text-1">
            <div>현재 보유예치금</div>
            <div className="blue-span">
              {formatNumberWithComma(postDepositBalance)}
              <span className="ms-3px">
                <span className="classic-black">원</span>
              </span>
            </div>
          </div>
          <div className="branch-text-2">
            <div>계좌 번호</div>
            <div
              className="blue-span"
              style={{
                fontSize: '14px',
                alignContent: 'center',
              }}
            >
              <span className="classic-black" style={{ fontSize: '14px' }}>
                {selectFranchiseBank === null ? '-' : '신한 '}
              </span>
              {selectFranchiseBank}
              <span className="ms-3px"></span>
            </div>
          </div>
        </div>
      </div>
      <div className="box-branch-3">
        <div className="top_left">미납금 총액</div>
        <div className="bottom_right">
          {formatNumberWithComma(getPostpaidAmountFranchiseId)}
          <span className="ms-3px">
            <span className="classic-black">원</span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default Header;

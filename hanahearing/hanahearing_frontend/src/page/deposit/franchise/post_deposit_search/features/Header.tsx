const Header = ({
  selectfranchiseName,
  getPostpaidAmountFranchiseId,
}: {
  selectfranchiseName: string;
  getPostpaidAmountFranchiseId: number;
}) => {
  const formatNumberWithComma = (value: number | string) => {
    const num = Number(value);
    if (isNaN(num)) return String(value); // 숫자 변환 불가 시 원본 문자열 반환
    return num.toLocaleString();
  };

  return (
    <div className="box-branch">
      <div className="branch_name">
        <div>{selectfranchiseName}</div>
        <div className="warning_box">
          <img
            src={process.env.PUBLIC_URL + '/assets/icons/img_pop01.svg'}
            alt=""
          />
          60일간 미수금 납부가 이뤄지지 않으면 주문이 제한될 수 있습니다.
        </div>
      </div>
      <div className="branch_text_2">
        <div>총 미납금</div>
        <div>
          {formatNumberWithComma(getPostpaidAmountFranchiseId)}
          <span className="ms-3px">원</span>
        </div>
      </div>
    </div>
  );
};

export default Header;

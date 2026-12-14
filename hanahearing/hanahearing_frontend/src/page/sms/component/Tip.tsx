const Tip = () => {
  return (
    <>
      <div className="info_box mb-15px">
        <p className="mb-5px">
          자동 문자가 예약 되거나 문자가 자동 발송될 때 내용에
          <br />
          <span className="highlight">%예정일시%</span> 텍스트가 포함되어
          있으면, <br /> 해당 텍스트가 실제 발송 예정일시로 치환되어 문자
          발송됩니다.
          <br /> T 기간 만료 안내는{' '}
          <span className="highlight">%T카드 종료일%</span>,{' '}
          <span className="highlight">%센터번호%</span> 도 함께 치환됩니다.
          <br />
          문자를 직접 발송하는 경우에는 치환되지 않습니다.
        </p>
      </div>
    </>
  );
};

export default Tip;

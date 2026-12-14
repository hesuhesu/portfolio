import { PostSmsRemainCashForm } from '../../interface/index';

const CountList = ({
  postSmsRemainCash,
}: {
  postSmsRemainCash: PostSmsRemainCashForm;
}) => {
  return (
    <div className="sms_box">
      <div className="sms_box_title">현재 발송 가능한 건수</div>
      <div className="sms_stats">
        {!postSmsRemainCash ? (
          <div className="stat">발송불가</div>
        ) : (
          <>
            <div className="stat">
              단문
              <div>
                {postSmsRemainCash.smsCnt}
                <span>건</span>
              </div>
            </div>
            <div className="stat">
              장문
              <div>
                {postSmsRemainCash.lmsCnt}
                <span>건</span>
              </div>
            </div>
            <div className="stat">
              그림
              <div>
                {postSmsRemainCash.mmsCnt}
                <span>건</span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CountList;

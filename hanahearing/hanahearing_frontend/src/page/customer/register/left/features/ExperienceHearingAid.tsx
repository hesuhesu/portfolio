const ExperienceHearingAid = () => {
  return (
    <>
      <div className="myaccordion active">
        <div className="myaccordion_header">
          <div className="card_heading">T 착용중인 보청기</div>
          <div className="myaccordion_toolbar">
            <button className="btn btn-light color-3 w-54px btn_xs">
              추가
            </button>
            <button className="btn btn-default p-0 ms-10px">
              <img
                className="m-0"
                src={
                  process.env.PUBLIC_URL +
                  '/assets/icons/myaccordion_btn_up.png'
                }
                alt=""
              />
            </button>
          </div>
        </div>
        <div className="myaccordion_content">
          <div className="myaccordion_box mb-10px">
            <div className="myaccordion_boxtop">
              <img
                src={process.env.PUBLIC_URL + '/assets/icons/logo_beltone.png'}
                alt=""
              />
              <div>
                <div className="line1">
                  Beltone IMP962-DRWC <span>RIC</span>
                </div>
                <div className="line2">(14ch:116/58(MP)-충전형</div>
              </div>
            </div>
            <div className="myaccordion_boxbtm">
              <div className="line">
                보증<span>1년 11개월</span>
              </div>
              <div className="line">
                판매<span>2025년 2월 3일(6,500,000)</span>
              </div>
              <div className="line">충전형 미니 RIE * 스마트 무선</div>
            </div>
          </div>
          <div className="myaccordion_box red mb-10px">
            <div className="myaccordion_boxtop">
              <img
                src={process.env.PUBLIC_URL + '/assets/icons/logo_beltone.png'}
                alt=""
              />
              <div>
                <div className="line1">
                  Beltone IMP962-DRWC <span className="red">CIC</span>
                </div>
                <div className="line2">(14ch:116/58(MP)-충전형</div>
              </div>
            </div>
            <div className="myaccordion_boxbtm">
              <div className="line">
                보증<span>1년 11개월</span>
              </div>
              <div className="line">
                판매<span>2025년 2월 3일(6,500,000)</span>
              </div>
              <div className="line">충전형 미니 RIE * 스마트 무선</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ExperienceHearingAid;

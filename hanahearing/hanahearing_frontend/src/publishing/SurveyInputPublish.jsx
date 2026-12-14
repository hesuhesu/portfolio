import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import { MenuPublish2 } from './common/MenuPublish2';
import { FooterPublish } from './common/FooterPublish';

export const SurveyInputPublish = () => {
  return (
    <>
      <div className="page_wrapper">
        <div className="menu_container">
          <div className="menu_logo_container"></div>
          {/* <div className="menu_logo_container type2"></div> */}
          <MenuPublish2 />
        </div>
        <div className="content_container">
          <HeaderPublish
            location={true}
            breadcrumb={true}
            b_title={'게시판'}
            b_text1={'게시판'}
            b_text2={'설문지 관리'}
          />

          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">설문지 입력</h3>

              <div className="card mycard">
                <div className="card-body">
                  <h3 className="card_heading2 mb-20px">예시 설문</h3>
                  <div className="divider"></div>
                  <textarea className="form-control grey_bg" rows={4}>
                    예시 설문 설명입니다.
                  </textarea>
                </div>
              </div>
              <div className="d-flex align-items-center justify-content-end my-15px">
                <button className="btn btn-primary w-90px btn_md px-0">
                  응답 결과
                </button>
              </div>

              <div className="card mycard mb-20px">
                <div className="card-body">
                  <h3 className="card_heading2">객관식 질문 1</h3>
                  <div className="divider"></div>
                  <ul className="list_qtitles">
                    <li>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          value=""
                          id="flexRadioCheckDefault1"
                          checked
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexRadioCheckDefault1"
                        >
                          객관식 옵션 1번
                        </label>
                      </div>
                    </li>
                    <li>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          value=""
                          id="flexRadioCheckDefault2"
                          checked
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexRadioCheckDefault2"
                        >
                          객관식 옵션 2번
                        </label>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="card mycard mb-20px">
                <div className="card-body">
                  <h3 className="card_heading2">드롭다운 질문 1</h3>
                  <div className="divider"></div>
                  <select className="form-select w-160px">
                    <option>드롭다운</option>
                  </select>
                </div>
              </div>

              <div className="card mycard">
                <div className="card-body">
                  <div className="flex-center-between  mb-20px">
                    <h3 className="card_heading2">단답형 질문 1</h3>
                    <select className="form-select w-160px">
                      <option>단답형 질문</option>
                    </select>
                  </div>
                  <div className="divider"></div>
                  <textarea className="form-control grey_bg" rows={4}>
                    내 답변
                  </textarea>
                </div>
              </div>

              <div className="d-flex align-items-center justify-content-end my-15px">
                <button className="btn btn-light color-3 w-90px btn_xs px-0">
                  제출
                </button>
              </div>
            </div>
            <FooterPublish />
          </div>
        </div>
      </div>
    </>
  );
};

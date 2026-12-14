import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import { MenuPublish2 } from './common/MenuPublish2';
import { FooterPublish } from './common/FooterPublish';

export const SurveyRegistrationPublish = () => {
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
              <h3 className="page_title mb-20px">설문지 등록</h3>

              <div className="card mycard">
                <div className="card-body">
                  <h3 className="card_heading2 mb-20px">설문 제목 입력</h3>
                  <div className="divider"></div>
                  <textarea className="form-control grey_bg" rows={4}>
                    설문지 설명 설문지 설명 설문지 설명 설문지 설명
                  </textarea>
                </div>
              </div>
              <div className="d-flex align-items-center justify-content-end my-15px">
                <button className="btn btn-light color-3 w-80px btn_xs px-0">
                  질문 추가
                </button>
              </div>

              <div className="card mycard mb-20px">
                <div className="card-body">
                  <div className="flex-center-between  mb-20px">
                    <h3 className="card_heading2">질문 제목 입력</h3>
                    <select className="form-select w-160px">
                      <option>객관식 질문</option>
                    </select>
                  </div>
                  <div className="divider"></div>
                  <ul className="list_qtitles">
                    <li>
                      <div className="item_qtitle">객관식 1번</div>
                      <button className="btn btn-default p-0">
                        <img
                          className="m-0"
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/icon_btn_del_file.svg'
                          }
                          alt=""
                        />
                      </button>
                    </li>
                    <li>
                      <div className="item_qtitle">객관식 2번</div>
                      <button className="btn btn-default p-0">
                        <img
                          className="m-0"
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/icon_btn_del_file.svg'
                          }
                          alt=""
                        />
                      </button>
                    </li>
                    <li className="input_qtitle">
                      <input type="text" className="form-control w-100" />
                    </li>
                  </ul>
                </div>
              </div>

              <div className="card mycard mb-20px">
                <div className="card-body">
                  <div className="flex-center-between  mb-20px">
                    <h3 className="card_heading2">질문 제목 입력</h3>
                    <select className="form-select w-160px">
                      <option>드롭다운</option>
                    </select>
                  </div>
                  <div className="divider"></div>
                  <ul className="list_qtitles">
                    <li>
                      <div className="item_qtitle">문항 1</div>
                      <button className="btn btn-default p-0">
                        <img
                          className="m-0"
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/icon_btn_del_file.svg'
                          }
                          alt=""
                        />
                      </button>
                    </li>
                    <li>
                      <div className="item_qtitle">문항 2</div>
                      <button className="btn btn-default p-0">
                        <img
                          className="m-0"
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/icon_btn_del_file.svg'
                          }
                          alt=""
                        />
                      </button>
                    </li>
                    <li className="input_qtitle">
                      <input
                        type="text"
                        className="form-control w-100"
                        value={'옵션 추가'}
                      />
                    </li>
                  </ul>
                </div>
              </div>

              <div className="card mycard">
                <div className="card-body">
                  <div className="flex-center-between  mb-20px">
                    <h3 className="card_heading2">질문 제목 입력</h3>
                    <select className="form-select w-160px">
                      <option>단답형 질문</option>
                    </select>
                  </div>
                  <div className="divider"></div>
                  <textarea className="form-control grey_bg" rows={4}>
                    설문지 설명 설문지 설명 설문지 설명 설문지 설명
                  </textarea>
                </div>
              </div>
            </div>
            <FooterPublish />
          </div>
        </div>
      </div>
    </>
  );
};

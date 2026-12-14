import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish2 } from './common/MenuPublish2';
import { FooterPublish } from './common/FooterPublish';
import Button from 'react-bootstrap/Button';
import ButtonGroup from 'react-bootstrap/ButtonGroup';
import { useState } from 'react';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import AudiogramChartPublish from './AudiogramChartPublish';

export const CustomerInquiryPublish6 = () => {
  const [tab, setTab] = useState(6);
  const [addEditUser, setAddEditUser] = useState(false);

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
            b_title={'고객관리'}
            b_text1={'고객관리'}
            b_text2={'고객조회'}
          />

          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">고객 조회</h3>

              <div className="custinq_wrapper">
                <div className="custinq_sidebar">
                  <div className="card mycard">
                    <div className="card-body">
                      <h3 className="card_heading mb-20px">기본정보</h3>
                      {!addEditUser && (
                        <table className="table table-bordered my_table mw-unset mb-20px">
                          <colgroup>
                            <col style={{ width: '140px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr className="h-85px">
                              <th>고객정보</th>
                              <td>
                                <div className="custinq_pic">
                                  {/* <div className="male"></div>
                                <div className="female"></div> */}
                                  <div className="default"></div>
                                  <div>
                                    <div className="mb-10px">강영록</div>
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
                                        활성
                                      </label>
                                    </div>
                                  </div>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <th>고객구분</th>
                              <td>구매</td>
                            </tr>
                            <tr>
                              <th>생년월일</th>
                              <td>1950.05.30 (만 73세)</td>
                            </tr>
                            <tr>
                              <th>성별</th>
                              <td>남</td>
                            </tr>
                            <tr>
                              <th>장애정도</th>
                              <td>없음</td>
                            </tr>
                            <tr>
                              <th>정보동의</th>
                              <td>
                                <button className="btn btn-primary color-3 w-130px btn_sm">
                                  개인정보 동의하기
                                </button>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      )}
                      {addEditUser && (
                        <table className="table table-bordered my_table mw-unset mb-20px">
                          <colgroup>
                            <col style={{ width: '140px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr className="h-85px">
                              <th>고객정보</th>
                              <td>
                                <div className="custinq_pic">
                                  <div className="default">
                                    <button className="btn btn-default p-0">
                                      <img
                                        className="m-0"
                                        src={
                                          process.env.PUBLIC_URL +
                                          '/assets/icons/icon_edit_pic.png'
                                        }
                                        alt=""
                                      />
                                    </button>
                                  </div>
                                  <div className="pt-0">
                                    <div className="mb-10px">
                                      <input
                                        type="text"
                                        className="form-control"
                                      />
                                    </div>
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
                                        활성
                                      </label>
                                    </div>
                                  </div>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <th>고객구분</th>
                              <td>
                                <select className="form-select">
                                  <option>선택</option>
                                </select>
                              </td>
                            </tr>
                            <tr>
                              <th>생년월일</th>
                              <td>
                                <input type="text" className="form-control" />
                              </td>
                            </tr>
                            <tr>
                              <th>성별</th>
                              <td>
                                <select className="form-select">
                                  <option>선택</option>
                                </select>
                              </td>
                            </tr>
                            <tr>
                              <th>장애정도</th>
                              <td>
                                <select className="form-select">
                                  <option>없음</option>
                                </select>
                              </td>
                            </tr>
                            <tr>
                              <th>정보동의</th>
                              <td>
                                <button className="btn btn-primary color-3 w-130px btn_sm">
                                  개인정보 동의하기
                                </button>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      )}
                      <button className="btn btn_md btn-outline-primary w-212px m-auto">
                        보조기기 급여 청구 서류
                      </button>
                    </div>
                  </div>
                  <div className="flex-center-between my-20px">
                    <button
                      className="btn btn_md btn-outline-primary w-90px"
                      onClick={() => setAddEditUser(!addEditUser)}
                    >
                      목록
                    </button>
                    <div className="d-flex align-items-center">
                      <button
                        className="btn btn_md btn-light color-2 w-60px"
                        onClick={() => setAddEditUser(!addEditUser)}
                      >
                        수정
                      </button>
                      <button className="btn btn_md btn-danger w-90px ms-5px px-0">
                        고객 삭제
                      </button>
                    </div>
                  </div>
                </div>
                <div className="custinq_content">
                  <div className="flex-start-between">
                    <div className="my_btngroup_outer">
                      <ButtonGroup className="my_btngroup">
                        <Button variant="light">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/icon_btngrp_arrow.png'
                            }
                            alt=""
                          />
                        </Button>
                        <Button
                          className={tab == 1 ? 'btn1 active' : 'btn1'}
                          variant="light"
                          onClick={() => setTab(1)}
                        >
                          예약
                        </Button>
                        <Button
                          className={tab == 2 ? 'btn2 active' : 'btn2'}
                          variant="light"
                          onClick={() => setTab(2)}
                        >
                          상담
                        </Button>
                        <Button
                          className={tab == 3 ? 'btn3 active' : 'btn3'}
                          variant="light"
                          onClick={() => setTab(3)}
                        >
                          판매
                        </Button>
                        <Button
                          className={tab == 4 ? 'btn4 active' : 'btn4'}
                          variant="light"
                          onClick={() => setTab(4)}
                        >
                          수리
                        </Button>
                        <Button
                          className={tab == 5 ? 'btn5 active' : 'btn5'}
                          variant="light"
                          onClick={() => setTab(5)}
                        >
                          T
                        </Button>
                        <Button
                          className={tab == 6 ? 'btn7 active' : 'btn7'}
                          variant="light"
                          onClick={() => setTab(6)}
                        >
                          AI 상담
                        </Button>
                        <Button
                          className={tab == 7 ? 'btn6 active' : 'btn6'}
                          variant="light"
                          onClick={() => setTab(7)}
                        >
                          검색
                        </Button>
                      </ButtonGroup>
                    </div>
                  </div>

                  {tab == 6 && (
                    <div className="card mycard">
                      <div className="card-body">
                        <Tabs
                          defaultActiveKey="AI 추천상품"
                          className="my_tabs mb-20px"
                        >
                          <Tab eventKey="AI 상담" title="AI 상담"></Tab>

                          <Tab eventKey="AI 추천상품" title="AI 추천상품">
                            <div className="">
                              <div className="ai_content_wrap completed">
                                <div className="ai_heading_title">
                                  <span className="ai_heading_text visible">
                                    프로파일 요약
                                  </span>
                                </div>
                                {/* <div class="my_ai_textarea">
                                  포낙 인피니오(상담 시 포낙원하심)
                                  <br />
                                  시그니아ix+ cros
                                </div> */}
                                <div className="ai_result_area">
                                  <p>
                                    👤 기본 정보: 65세 / 여성 / 은퇴 / 이명 있음
                                    <br />
                                    📈 청력 요약: 우측 55dB, 좌측 65dB
                                    <br />
                                    🧠 청취 문제: 소음 환경 대화 어려움 + 고음
                                    청취 저하
                                    <br />
                                    🏠 생활 환경: 시장/카페 자주 방문, 하루
                                    4시간 이상 대화
                                    <br />
                                    💬 핵심 요약: 고주파대 청력 저하와 활발한
                                    사회 활동을 고려할 때, 방향성 마이크와 AI
                                    노이즈 제어 기능이 필수적입니다.
                                  </p>
                                </div>
                              </div>

                              <div className="ai_content_wrap completed">
                                <div className="ai_heading_title">
                                  <span className="ai_heading_text visible">
                                    통합 비교 대시보드
                                  </span>
                                </div>
                                <div className="ai_result_area">&nbsp;</div>
                              </div>

                              <div className="ai_content_wrap completed">
                                <div className="ai_heading_title">
                                  <span className="ai_heading_text visible">
                                    AI 최종 분석 및 추천
                                  </span>
                                </div>
                                <div className="ai_result_area">
                                  <p>
                                    “<br />세 모델 모두 김민지님의 청력에
                                    적합하지만, 시끄러운 환경에서의 활동이 잦고
                                    스마트폰 활용도가 높은 점을 고려할 때 모든
                                    면에서 가장 뛰어난 성능을 제공하는 **솔루션
                                    A (Phonak Lumity)**가 가장 만족도가 높을
                                    것으로 예상됩니다. 특히 자동 환경 전환
                                    기능은 별도 조작 없이 최상의 청취 환경을
                                    만들어 줄 것입니다.
                                    <br />”<br />“<br />세 모델 모두 적합하나,
                                    고객님의 예산 및 사용 편의성, A/S 접근성을
                                    고려하면 Orbit V5-R이 가장 현실적
                                    대안입니다. 특히 활동성이 높고 이명이 있는
                                    고객에게는 OV스피치 기술이 가장
                                    효과적입니다.
                                    <br />”
                                  </p>
                                </div>
                              </div>
                            </div>
                          </Tab>

                          <Tab
                            eventKey="AI 상담 목록"
                            title="AI 상담 목록"
                          ></Tab>
                        </Tabs>
                      </div>
                    </div>
                  )}
                </div>
                <div className="custinq_sidebar">
                  <div className="myaccordion active">
                    <div className="myaccordion_header">
                      <div className="card_heading">이경사진</div>
                      <div className="myaccordion_toolbar">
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
                  </div>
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

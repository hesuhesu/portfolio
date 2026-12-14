import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish2 } from './common/MenuPublish2';
import { FooterPublish } from './common/FooterPublish';
import Button from 'react-bootstrap/Button';
import ButtonGroup from 'react-bootstrap/ButtonGroup';
import { useState } from 'react';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import AudiogramChartPublish from './AudiogramChartPublish';

export const CustomerInquiryPublish7 = () => {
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
                        <div className="">
                          <button className="detail_back_btn">
                            <img
                              className="m-0"
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/ai_detail_back_icon.svg'
                              }
                              alt="back button"
                            />
                          </button>
                          <Tabs
                            defaultActiveKey="AI 상담 목록"
                            className="my_tabs mb-20px my_list_tabs"
                          >
                            <Tab></Tab>
                            <Tab eventKey="AI 상담" title="AI 상담"></Tab>

                            <Tab
                              eventKey="AI 추천상품"
                              title="AI 추천상품"
                            ></Tab>

                            <Tab eventKey="AI 상담 목록" title="AI 상담 목록">
                              <div className="">
                                <h2 className="ai_detail_heading_title">
                                  AI 질문 상담 제목
                                </h2>
                                <div className="ai_content_wrap completed">
                                  <div className="ai_heading_title">
                                    <span className="ai_heading_text visible">
                                      AI 질문 상담 제목
                                    </span>
                                  </div>
                                  <div class="my_ai_textarea ai_list_textarea">
                                    AI 질문 상담 제목
                                    <br />
                                    2줄 정도 나오도록
                                  </div>
                                </div>
                                <div className="ai_content_wrap completed">
                                  <div className="ai_heading_title">
                                    <span className="ai_heading_text visible">
                                      상담 내용
                                    </span>
                                  </div>
                                  <div class="my_ai_textarea my_ai_textfield ai_list_textarea">
                                    상담 내용 적는 칸입니다.
                                    <br />
                                    스피치 인 노이즈
                                    <br />→ 소음 환경에서도 말소리를 더 또렷하게
                                    들려주는 기능입니다.
                                    <br />
                                    노인성 난청은 특히 식당, 마트 같은
                                    소란스러운 곳에서 대화가 어렵기 때문에 매우
                                    유용합니다.
                                    <br />
                                    <br />
                                    오토센스 OS™
                                    <br />→ 주변 환경을 자동으로 인식하고, 그에
                                    맞게 보청기 설정을 조정해줍니다.
                                    <br />
                                    예를 들어 조용한 집 안에서는 조용하게,
                                    복잡한 거리에서는 또렷하게 자동 조정됩니다.
                                    <br />
                                    <br />
                                    리튬이온 충전 방식
                                    <br />→ 매일 배터리 교체 없이 간편하게
                                    충전할 수 있어 손 조작이 불편하신 어르신들이
                                    사용하시기에 편리합니다.
                                    <br />
                                    하루 종일 사용해도 배터리가 충분합니다.
                                    <br />
                                    이런 기능들이 실제로 노인성 난청으로
                                    불편함을 겪는 분들의 생활에 많은 도움을
                                    주며, 대화 이 해도 향상에 크게 기여
                                    <br />
                                    <br />
                                    2) 시그니아 ix+cros
                                    <br />
                                    왼쪽 귀에서도 소리를 들을 수 있음 기존엔
                                    오른쪽 방향 소리만 들을 수 있지만,CROS는
                                    왼쪽 소리를 오른쪽으로 "전달"해 공간 청취
                                    가능
                                    <br />
                                    소리 방향성 회복- 한쪽 귀만 들리면 방향
                                    구분이 매우 어렵습니다.CROS 착용 시, 주변
                                    소리 분포를 비교하며 방향성 회복에 도움
                                    사회적 상황에서 실질적 편의성 제공- 차량
                                    동승, 식사 자리 등 왼쪽에서 말하는 소리를
                                    인지할 수 있어 의사소통 능력이 좋아집니다.
                                    <br />
                                    <br />
                                    권유 이유 (아래 형식 참고):
                                    <br />
                                    소리 방향 감각 상실: 누가 어디서 말하는지
                                    알기 어려움
                                    <br />
                                    고주파 강화 + 잡음제거
                                    <br />
                                    WRS 56점이라면 말소리 명료도를 높이기 위해
                                    고주파대역의 정밀한 증폭이 중요
                                    <br />
                                    배경 소음 제거(Noise Management)가
                                    효과적이면 이해도 향상 가능
                                  </div>
                                </div>
                              </div>
                            </Tab>
                          </Tabs>
                        </div>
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

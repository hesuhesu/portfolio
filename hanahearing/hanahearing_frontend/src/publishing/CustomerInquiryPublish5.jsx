import { HeaderPublish } from './common/HeaderPublish';
import Modal from 'react-bootstrap/Modal';
import { MenuPublish2 } from './common/MenuPublish2';
import { FooterPublish } from './common/FooterPublish';
import Button from 'react-bootstrap/Button';
import ButtonGroup from 'react-bootstrap/ButtonGroup';
import { useState } from 'react';
import Dropdown from 'react-bootstrap/Dropdown';
import DropdownButton from 'react-bootstrap/DropdownButton';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import AudiogramChartPublish from './AudiogramChartPublish';

export const CustomerInquiryPublish5 = () => {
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

                  <div className="myaccordion active">
                    <div className="myaccordion_header">
                      <div className="card_heading">사용중인 보청기</div>
                      <div className="myaccordion_toolbar">
                        <button className="btn btn-default p-0">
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
                      <div className="myaccordion_box mb-10px" role="button">
                        <div className="myaccordion_boxtop">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/logo_beltone.png'
                            }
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
                          <div className="line">
                            충전형 미니 RIE * 스마트 무선
                          </div>
                        </div>
                      </div>
                      <div
                        className="myaccordion_box red mb-10px"
                        role="button"
                      >
                        <div className="myaccordion_boxtop">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/logo_beltone.png'
                            }
                            alt=""
                          />
                          <div>
                            <div className="line1">
                              Beltone IMP962-DRWC{' '}
                              <span className="red">CIC</span>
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
                          <div className="line">
                            충전형 미니 RIE * 스마트 무선
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="myaccordion active">
                    <div className="myaccordion_header">
                      <div className="card_heading">사용중인 보청기</div>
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
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/logo_beltone.png'
                            }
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
                          <div className="line">
                            충전형 미니 RIE * 스마트 무선
                          </div>
                        </div>
                      </div>
                      <div className="myaccordion_box red mb-10px">
                        <div className="myaccordion_boxtop">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/logo_beltone.png'
                            }
                            alt=""
                          />
                          <div>
                            <div className="line1">
                              Beltone IMP962-DRWC{' '}
                              <span className="red">CIC</span>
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
                          <div className="line">
                            충전형 미니 RIE * 스마트 무선
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="myaccordion">
                    <div className="myaccordion_header">
                      <div className="card_heading">체험착용중인 보청기</div>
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
                    <div className="myaccordion_content"></div>
                  </div>

                  <div className="myaccordion active">
                    <div className="myaccordion_header">
                      <div className="card_heading">관리</div>
                      <div className="myaccordion_toolbar">
                        {addEditUser && (
                          <button className="btn btn-light color-3 w-54px btn_xs">
                            추가
                          </button>
                        )}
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

                  <div className="myaccordion active">
                    <div className="myaccordion_header">
                      <div className="card_heading">연락처</div>
                      <div className="myaccordion_toolbar">
                        {addEditUser && (
                          <button className="btn btn-light color-3 w-54px btn_xs">
                            추가
                          </button>
                        )}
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

                  <div className="myaccordion active">
                    <div className="myaccordion_header">
                      <div className="card_heading">주소</div>
                      <div className="myaccordion_toolbar">
                        {addEditUser && (
                          <button className="btn btn-light color-3 w-54px btn_xs">
                            추가
                          </button>
                        )}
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

                  <div className="myaccordion active">
                    <div className="myaccordion_header">
                      <div className="card_heading">기타정보</div>
                      <div className="myaccordion_toolbar">
                        {addEditUser && (
                          <button className="btn btn-light color-3 w-54px btn_xs">
                            추가
                          </button>
                        )}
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

                  <div className="flex-center-end mt-20px">
                    <button className="btn btn-primary color-3 w-90px btn_sm">
                      저장
                    </button>
                    <button className="btn btn-light color-4 w-90px btn_sm ms-5px">
                      취소
                    </button>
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
                          defaultActiveKey="AI 상담"
                          className="my_tabs mb-20px"
                        >
                          <Tab eventKey="AI 상담" title="AI 상담">
                            <div className="ai_body">
                              <div className="ai_content_wrap completed">
                                <div className="ai_heading_title">
                                  <span className="ai_heading_text visible">
                                    불편사항 / 주 호소
                                  </span>
                                </div>
                                <textarea
                                  class="form-control h-200px my_ai_textarea"
                                  name="content"
                                >
                                  오른쪽에서 이야기 하면 대화 불가, 큰소리로
                                  이야기 하면 대화 가능
                                </textarea>
                              </div>

                              <div className="ai_content_wrap completed">
                                <div className="ai_heading_title">
                                  <span className="ai_heading_text visible">
                                    직업 또는 생활환경
                                  </span>
                                </div>
                                <textarea
                                  class="form-control h-68px my_ai_textarea"
                                  name="content"
                                >
                                  무직
                                </textarea>
                              </div>

                              <div className="ai_content_wrap completed">
                                <div className="ai_heading_title">
                                  <span className="ai_heading_text visible">
                                    과거 착용 경험 여부
                                  </span>
                                </div>
                                <textarea
                                  class="form-control h-68px my_ai_textarea"
                                  name="content"
                                >
                                  X
                                </textarea>
                              </div>

                              <div className="ai_content_wrap completed">
                                <div className="ai_heading_title">
                                  <span className="ai_heading_text visible">
                                    기타 특이사항
                                  </span>
                                </div>
                                <textarea
                                  class="form-control h-200px my_ai_textarea"
                                  name="content"
                                >
                                  기타 특이사항: 왼쪽은 청력도 나쁘지만, wrs
                                  점수 0/ 오른쪽 56점 인지기능 나쁘지 않으심,
                                  연세에 비해 정정하심
                                </textarea>
                              </div>
                            </div>
                            <div className="flex-center-end">
                              <button className="btn btn-primary w-90px h-40px btn_sm">
                                AI 상담
                              </button>
                            </div>
                          </Tab>

                          <Tab eventKey="AI 추천상품" title="AI 추천상품">
                            <div className="">
                              <div className="ai_content_wrap completed">
                                <div className="ai_heading_title">
                                  <span className="ai_heading_text visible">
                                    브랜드 / 모델명
                                  </span>
                                </div>
                                <div class="my_ai_textarea">
                                  포낙 인피니오(상담 시 포낙원하심)
                                  <br />
                                  시그니아ix+ cros
                                </div>
                              </div>

                              <div className="ai_content_wrap completed">
                                <div className="ai_heading_title">
                                  <span className="ai_heading_text visible">
                                    권유 이유
                                  </span>
                                </div>
                                <div class="my_ai_textarea my_ai_textfield">
                                  1) 인피니오
                                  <br />
                                  스피치 인 노이즈
                                  <br />→ 소음 환경에서도 말소리를 더 또렷하게
                                  들려주는 기능입니다.
                                  <br />
                                  노인성 난청은 특히 식당, 마트 같은 소란스러운
                                  곳에서 대화가 어렵기 때문에 매우 유용합니다.
                                  <br />
                                  <br />
                                  오토센스 OS™
                                  <br />→ 주변 환경을 자동으로 인식하고, 그에
                                  맞게 보청기 설정을 조정해줍니다.
                                  <br />
                                  예를 들어 조용한 집 안에서는 조용하게, 복잡한
                                  거리에서는 또렷하게 자동 조정됩니다.
                                  <br />
                                  <br />
                                  리튬이온 충전 방식
                                  <br />→ 매일 배터리 교체 없이 간편하게 충전할
                                  수 있어 손 조작이 불편하신 어르신들이
                                  사용하시기에 편리합니다.
                                  <br />
                                  하루 종일 사용해도 배터리가 충분합니다.
                                  <br />
                                  이런 기능들이 실제로 노인성 난청으로 불편함을
                                  겪는 분들의 생활에 많은 도움을 주며, 대화 이
                                  해도 향상에 크게 기여
                                  <br />
                                  <br />
                                  2) 시그니아 ix+cros
                                  <br />
                                  왼쪽 귀에서도 소리를 들을 수 있음 기존엔
                                  오른쪽 방향 소리만 들을 수 있지만,CROS는 왼쪽
                                  소리를 오른쪽으로 "전달"해 공간 청취 가능
                                  <br />
                                  소리 방향성 회복- 한쪽 귀만 들리면 방향 구분이
                                  매우 어렵습니다.CROS 착용 시, 주변 소리 분포를
                                  비교하며 방향성 회복에 도움 사회적 상황에서
                                  실질적 편의성 제공- 차량 동승, 식사 자리 등
                                  왼쪽에서 말하는 소리를 인지할 수 있어 의사소통
                                  능력이 좋아집니다.
                                  <br />
                                  <br />
                                  권유 이유 (아래 형식 참고):
                                  <br />
                                  소리 방향 감각 상실: 누가 어디서 말하는지 알기
                                  어려움
                                  <br />
                                  고주파 강화 + 잡음제거
                                  <br />
                                  WRS 56점이라면 말소리 명료도를 높이기 위해
                                  고주파대역의 정밀한 증폭이 중요
                                  <br />
                                  배경 소음 제거(Noise Management)가 효과적이면
                                  이해도 향상 가능
                                </div>
                              </div>

                              <div className="ai_content_wrap completed">
                                <div className="ai_heading_title">
                                  <span className="ai_heading_text visible">
                                    실질 멘트 예시
                                  </span>
                                </div>
                                <div class="my_ai_textarea my_ai_textfield">
                                  1) "아버님의 청력을 보면, 왼쪽 귀는 청력과
                                  어음 인지력이 모두 거의 없으셔서 일반적인
                                  보청기로는 도움을 드릴 수가 없습니다. 반면,
                                  오른쪽 귀는 평균 청력이 약 58dB이고 말소리
                                  이해도도 56점으로 상대적으로 의미 있는 청취가
                                  가능한 상태입니다.
                                  <br /> 이런 경우에는 '크로스 보청기'가 가장
                                  적합한 해결책입니다.
                                  <br />
                                  2) 크로스 보청기는 소리가 잘 들리지 않는 왼쪽
                                  귀에 장착된 마이크가 소리를 감지해서, 들을 수
                                  있는 오른쪽 귀로 소리를 무선으로 보내주는
                                  방식입니다. 마치 두 귀로 듣는 듯한 청취 환경을
                                  만들어줘서, 말소리 방향을 알기 어렵거나
                                  한쪽에서 말하는 소리를 놓치는 상황을 많이
                                  줄여줍니다.
                                  <br />
                                  특히 식사 자리, 운전 중 옆 사람과의 대화처럼
                                  왼쪽에서 오는 소리를 놓치셨던 경험이 많으셨을
                                  텐데요, 크로스 보청기를 착용하시면 그런
                                  불편함이 크게 줄어들게 됩니다.
                                  <br />
                                  3) 아버님께는 한쪽 귀로 말소리를 인지할 수
                                  있는 능력이 남아 있기 때문에, 그 귀를 최대한
                                  활용하면서 부족한 쪽을 보완하는 방식으로 가장
                                  실용적인 선택이 바로 이 크로스 보청기라고
                                  생각합니다."
                                </div>
                              </div>

                              <div className="ai_content_wrap">
                                <div className="ai_heading_title">
                                  <span className="ai_heading_text visible">
                                    결과 및 반응
                                  </span>
                                </div>
                                <div class="my_ai_textarea my_ai_textfield">
                                  1. 인피니오 오른쪽만 착용: 확실히 선명하게
                                  들린다. 큰소리로 이야기 하지 않아도 대화
                                  가능해짐, 왼쪽에서 얘기했을 때 만족도 떨어짐
                                  <br />
                                  2. 시그니아ix+cros 착용: 착용하고 말소리
                                  듣자마자 표정 다르심, 왼쪽에서 작은 목소리로
                                  얘기해도 잘 인지하심, 왼쪽에서 듣고 있는 것
                                  처럼 느껴 지신다고 // 2주씩 체험 진행
                                  도와드리려고 하였으나 껴보시자 마자 양이로
                                  체험 원하신다고 함<br />
                                  체험 결정 요인: 크로스 보청기를 함께 착용했을
                                  때, 어디서 나는 소리인지 인지가 가능하고 더
                                  만족감이 높다고 하심.
                                </div>
                              </div>
                            </div>
                          </Tab>

                          <Tab eventKey="AI 상담 목록" title="AI 상담 목록">
                            <ul className="ai_quest_list_wrap">
                              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(() => (
                                <li className="flex-center-between ai_quest_list">
                                  <p className="ai_quest_title">
                                    AI 질문 상담 제목1
                                  </p>
                                  <button className="btn btn-default p-0 my_ai_list_btn">
                                    <img
                                      className="m-0"
                                      src={
                                        process.env.PUBLIC_URL +
                                        '/assets/icons/ai_ico_prev.png'
                                      }
                                      alt="제목 화살표 아이콘"
                                    />
                                  </button>
                                </li>
                              ))}
                            </ul>
                          </Tab>
                        </Tabs>
                      </div>
                    </div>
                  )}
                </div>
                <div className="custinq_sidebar">
                  <div className="myaccordion active">
                    <div className="myaccordion_header">
                      <div className="card_heading">오디오그램</div>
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
                    <div className="myaccordion_content light">
                      <div className="audiograph_chart_outer" role="button">
                        <AudiogramChartPublish
                          labelsFontSize={12}
                          titlesFontSize={14}
                        />
                      </div>
                    </div>
                  </div>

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
                  <div className="myaccordion active">
                    <div className="myaccordion_header">
                      <div className="card_heading">차트</div>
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

                  <div className="myaccordion active">
                    <div className="myaccordion_header">
                      <div className="card_heading">파일​</div>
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

                  <div className="myaccordion active">
                    <div className="myaccordion_header">
                      <div className="card_heading">문자 발송</div>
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
                    <div className="myaccordion_content light">
                      <div className="myaccordion_upr">
                        <div className="title">전송 내용</div>
                        <button className="btn btn-light color-3 w-80px">
                          불러오기
                        </button>
                      </div>
                      <div className="myaccordion_outline_content">
                        <div className="scroller">
                          홍길동님 안녕하세요.
                          <br />
                          2025.03.13(목) 수리예약으로 예약이 <br />
                          예정되어있습니다.
                          <br />
                          <br />
                          • 길안내
                          <br />
                          경기 광명시 오리로 973 광천빌딩 3층
                          <br />
                          광명사거리역 2번 출구 앞, 인디안메이드 건물 3층에{' '}
                          <br />
                          있습니다.
                          <br />
                          <br />
                          • 전화문의 02-2616-0058
                          <br />
                          <br />
                          <br />
                          <br />
                          <br />
                          <br />
                          <br />
                          <br />
                          <br />
                          <br />
                          <br />
                        </div>
                      </div>
                      <div className="div_btn_phone mb-0">
                        <label className="form-label m-0 p-0 d-flex align-items-center text-nowrap">
                          <i className="icon_call"></i>발신번호
                        </label>
                        <div className="btn_phone_field">
                          <input
                            type="text"
                            className="form-control txt_phone"
                            value={'02-567-1234'}
                          />
                          <button className="btn btn-default p-0 ms-8px">
                            <img
                              className="m-0"
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/icon_edit_phone.png'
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
            </div>
            <FooterPublish />
          </div>
        </div>
      </div>
    </>
  );
};

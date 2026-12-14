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

export const CustomerInquiryPublish4 = () => {
  const [tab, setTab] = useState(4);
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
                                {/* <개인정보 동의> */}
                                {/* 
                              <button className="btn btn-primary color-3 w-130px btn_sm" disable>개인정보 동의하기</button> 
                              */}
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
                                  {/* <div className="male"></div>
                                <div className="female"></div> */}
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
                                {/* <개인정보 동의> */}
                                {/* 
                              <button className="btn btn-primary color-3 w-130px btn_sm" disable>개인정보 동의하기</button> 
                              */}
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
                    <div className="myaccordion_content light">
                      {!addEditUser && (
                        <table className="table table-bordered my_table mw-unset mb-0">
                          <colgroup>
                            <col style={{ width: '140px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr>
                              <th>이메일</th>
                              <td>test@naver.com</td>
                            </tr>
                            <tr>
                              <th>참고사항</th>
                              <td>내용</td>
                            </tr>
                            <tr>
                              <th>가입경로</th>
                              <td>지인소개</td>
                            </tr>
                            <tr>
                              <th>담당매장</th>
                              <td>하나히어링 강남점</td>
                            </tr>
                          </tbody>
                        </table>
                      )}
                      {addEditUser && (
                        <table className="table table-bordered my_table mw-unset mb-0">
                          <colgroup>
                            <col style={{ width: '140px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr>
                              <th>이메일</th>
                              <td className="p-4px">
                                <input type="text" className="form-control" />
                              </td>
                            </tr>
                            <tr>
                              <th>참고사항</th>
                              <td className="p-4px">
                                <input type="text" className="form-control" />
                              </td>
                            </tr>
                            <tr>
                              <th>가입경로</th>
                              <td className="p-4px">
                                <div className="d-flex">
                                  <select className="form-select w-65px">
                                    <option>선택</option>
                                  </select>
                                  <input
                                    type="text"
                                    className="form-control ms-5px"
                                    value={'56789432'}
                                  />
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <th>담당매장</th>
                              <td className="p-4px">
                                <input type="text" className="form-control" />
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      )}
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
                    <div className="myaccordion_content light">
                      {!addEditUser && (
                        <table className="table table-bordered my_table mw-unset mb-0">
                          <colgroup>
                            <col style={{ width: '140px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr>
                              <th>연락처1</th>
                              <td>
                                본인<span className="sep_line"></span>
                                010-1234-5678
                              </td>
                            </tr>
                            <tr>
                              <th>연락처2</th>
                              <td>
                                집<span className="sep_line"></span>
                                070-1234-5678
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      )}
                      {addEditUser && (
                        <table className="table table-bordered my_table mw-unset mb-0">
                          <colgroup>
                            <col style={{ width: '140px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr>
                              <th>연락처1</th>
                              <td className="p-4px">
                                <div className="d-flex">
                                  <select className="form-select w-65px">
                                    <option>선택</option>
                                  </select>
                                  <input
                                    type="text"
                                    className="form-control ms-5px"
                                    value={'56789432'}
                                  />
                                  <button className="btn btn-default p-0 ms-8px">
                                    <img
                                      src={
                                        process.env.PUBLIC_URL +
                                        '/assets/icons/icon_btn_del_file.svg'
                                      }
                                      alt=""
                                    />
                                  </button>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <th>연락처2</th>
                              <td className="p-4px">
                                <div className="d-flex">
                                  <select className="form-select w-65px">
                                    <option>선택</option>
                                  </select>
                                  <input
                                    type="text"
                                    className="form-control ms-5px"
                                    value={'56789432'}
                                  />
                                  <button className="btn btn-default p-0 ms-8px">
                                    <img
                                      src={
                                        process.env.PUBLIC_URL +
                                        '/assets/icons/icon_btn_del_file.svg'
                                      }
                                      alt=""
                                    />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      )}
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
                    <div className="myaccordion_content light">
                      {!addEditUser && (
                        <table className="table table-bordered my_table mw-unset mb-0">
                          <colgroup>
                            <col style={{ width: '140px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr>
                              <th rowSpan={4}>주소1</th>
                              <td>
                                <div className="d-flex align-items-center">
                                  <div>집</div>
                                  <div className="form-check ms-35px">
                                    <input
                                      className="form-check-input"
                                      type="checkbox"
                                      value=""
                                      id="flexRadioCheckDefault2"
                                      checked
                                    />
                                    <label
                                      className="form-check-label"
                                      htmlFor="flexRadioCheckDefault2"
                                    >
                                      우편물 수신
                                    </label>
                                  </div>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <td>78865</td>
                            </tr>
                            <tr>
                              <td>
                                서울특별시 금천구 가산디지털1로
                                <br />
                                150
                              </td>
                            </tr>
                            <tr>
                              <td>D동 1908호</td>
                            </tr>
                          </tbody>
                        </table>
                      )}
                      {addEditUser && (
                        <table className="table table-bordered my_table mw-unset mb-0">
                          <colgroup>
                            <col style={{ width: '140px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr>
                              <th rowSpan={4}>주소1</th>
                              <td>
                                <div className="d-flex align-items-center">
                                  <select className="form-select w-65px">
                                    <option>선택</option>
                                  </select>
                                  <div className="form-check">
                                    <input
                                      className="form-check-input"
                                      type="checkbox"
                                      value=""
                                      id="flexRadioCheckDefault2"
                                      checked
                                    />
                                    <label
                                      className="form-check-label"
                                      htmlFor="flexRadioCheckDefault2"
                                    >
                                      우편물 수신
                                    </label>
                                  </div>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <input
                                  type="text"
                                  className="form-control"
                                  disabled
                                />
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <div className="d-flex">
                                  <input
                                    type="text"
                                    className="form-control"
                                    disabled
                                  />
                                  <button className="btn btn-success color-2 w-80px btn_sm ms-5px">
                                    주소찾기
                                  </button>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <input type="text" className="form-control" />
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      )}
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
                    <div className="myaccordion_content light">
                      {!addEditUser && (
                        <table className="table table-bordered my_table mw-unset mb-0">
                          <colgroup>
                            <col style={{ width: '140px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr>
                              <th>기타정보1</th>
                              <td>
                                아드님<span className="sep_line"></span>
                                010-1234-5678
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      )}
                      {addEditUser && (
                        <table className="table table-bordered my_table mw-unset mb-0">
                          <colgroup>
                            <col style={{ width: '140px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr>
                              <th>기타정보1</th>
                              <td className="p-4px">
                                <div className="d-flex align-items-center">
                                  <select className="form-select w-65px">
                                    <option>선택</option>
                                  </select>
                                  <input
                                    type="text"
                                    className="form-control ms-5px"
                                    value={'56789432'}
                                  />
                                </div>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      )}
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
                          className={tab == 6 ? 'btn6 active' : 'btn6'}
                          variant="light"
                          onClick={() => setTab(6)}
                        >
                          검색
                        </Button>
                      </ButtonGroup>
                    </div>
                  </div>

                  <div className="searchbox_outline">
                    <div className="d-flex align-items-center gap-15px">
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
                          전체
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          value=""
                          id="flexRadioCheckDefault2"
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexRadioCheckDefault2"
                        >
                          예약
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          value=""
                          id="flexRadioCheckDefault3"
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexRadioCheckDefault3"
                        >
                          상담
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          value=""
                          id="flexRadioCheckDefault4"
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexRadioCheckDefault4"
                        >
                          판매
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          value=""
                          id="flexRadioCheckDefault5"
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexRadioCheckDefault5"
                        >
                          수리
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          value=""
                          id="flexRadioCheckDefault6"
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexRadioCheckDefault6"
                        >
                          체험
                        </label>
                      </div>
                    </div>
                    <div className="frm_row">
                      <input type="text" className="form-control w-280px" />
                      <button className="btn btn-success color-2 w-80px btn_sm ms-5px">
                        <img
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/icon_search.svg'
                          }
                          alt=""
                        />
                        검색
                      </button>
                    </div>
                  </div>

                  {tab == 4 && (
                    <div className="card mycard norecords mt-20px">
                      <div className="card-body">등록된 데이터가 없습니다.</div>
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
                    <div className="myaccordion_content light">
                      <Tabs defaultActiveKey="R" className="my_tabs mb-15px">
                        <Tab eventKey="R" title="R"></Tab>
                        <Tab eventKey="L" title="L"></Tab>
                      </Tabs>
                      <div className="table_scrollx">
                        <table className="table table-bordered my_table mw-unset w-100">
                          <colgroup>
                            <col style={{ widht: '140px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr>
                              <th>파일 업로드</th>
                              <td className="p-4px">
                                <div className="uploadbox_sm">
                                  <img
                                    src={
                                      process.env.PUBLIC_URL +
                                      '/assets/icons/uploadbox_icon.png'
                                    }
                                    alt=""
                                  />
                                  <div className="uploadbox_sm_text">
                                    첨부할 파일을 끌어다 놓거나
                                  </div>
                                  <div
                                    className="uploadbox_sm_btn"
                                    role="button"
                                  >
                                    찾아보기
                                  </div>
                                </div>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                    <div className="myaccordion_footer light">
                      <div className="flex-center-end w-100">
                        <button className="btn btn-primary color-3 w-60px btn_sm">
                          저장
                        </button>
                        <button className="btn btn-light color-4 w-60px btn_sm ms-5px">
                          취소
                        </button>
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
                    <div className="myaccordion_content light">
                      <Tabs defaultActiveKey="R" className="my_tabs mb-15px">
                        <Tab eventKey="R" title="R"></Tab>
                        <Tab eventKey="L" title="L"></Tab>
                      </Tabs>
                      <div className="table_scrollx">
                        <table className="table table-bordered my_table mw-unset w-100">
                          <colgroup>
                            <col style={{ widht: '140px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr>
                              <th>파일 업로드</th>
                              <td className="p-4px">
                                <div className="uploadbox_sm_file">
                                  <span>사진사진.jpg</span>
                                  <img
                                    role="button"
                                    src={
                                      process.env.PUBLIC_URL +
                                      '/assets/icons/icon_btn_del_file.svg'
                                    }
                                    alt=""
                                  />
                                </div>
                                <div className="uploadbox_sm">
                                  <img
                                    src={
                                      process.env.PUBLIC_URL +
                                      '/assets/icons/uploadbox_icon.png'
                                    }
                                    alt=""
                                  />
                                  <div className="uploadbox_sm_text">
                                    첨부할 파일을 끌어다 놓거나
                                  </div>
                                  <div
                                    className="uploadbox_sm_btn"
                                    role="button"
                                  >
                                    찾아보기
                                  </div>
                                </div>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                    <div className="myaccordion_footer light">
                      <div className="flex-center-end w-100">
                        <button className="btn btn-primary color-3 w-60px btn_sm">
                          저장
                        </button>
                        <button className="btn btn-light color-4 w-60px btn_sm ms-5px">
                          취소
                        </button>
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
                    <div className="myaccordion_content light">
                      <div className="list_thumbs">
                        <div
                          style={{
                            background: `url(${process.env.PUBLIC_URL}/assets/icons/barcode_thumb.png) no-repeat center`,
                          }}
                        ></div>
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
                    <div className="myaccordion_content light">
                      <div className="list_thumbs">
                        <div
                          style={{
                            background: `url(${process.env.PUBLIC_URL}/assets/icons/thumb2.png) no-repeat center`,
                          }}
                        ></div>
                        <div
                          style={{
                            background: `url(${process.env.PUBLIC_URL}/assets/icons/thumb1.png) no-repeat center`,
                          }}
                        ></div>
                      </div>
                      {/* <img src={process.env.PUBLIC_URL+"/assets/icons/barcode_thumb.png"} alt="" /> */}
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
                    <div className="myaccordion_content light">
                      <Tabs defaultActiveKey="R" className="my_tabs mb-15px">
                        <Tab eventKey="R" title="R"></Tab>
                        <Tab eventKey="L" title="L"></Tab>
                      </Tabs>
                      <div className="table_scrollx">
                        <table className="table table-bordered my_table mw-unset w-100">
                          <colgroup>
                            <col style={{ widht: '140px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr>
                              <th>파일 업로드</th>
                              <td className="p-4px">
                                <div className="uploadbox_sm">
                                  <img
                                    src={
                                      process.env.PUBLIC_URL +
                                      '/assets/icons/uploadbox_icon.png'
                                    }
                                    alt=""
                                  />
                                  <div className="uploadbox_sm_text">
                                    첨부할 파일을 끌어다 놓거나
                                  </div>
                                  <div
                                    className="uploadbox_sm_btn"
                                    role="button"
                                  >
                                    찾아보기
                                  </div>
                                </div>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                    <div className="myaccordion_footer light">
                      <div className="flex-center-end w-100">
                        <button className="btn btn-primary color-3 w-60px btn_sm">
                          저장
                        </button>
                        <button className="btn btn-light color-4 w-60px btn_sm ms-5px">
                          취소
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
                    <div className="myaccordion_content light">
                      <Tabs defaultActiveKey="R" className="my_tabs mb-15px">
                        <Tab eventKey="R" title="R"></Tab>
                        <Tab eventKey="L" title="L"></Tab>
                      </Tabs>
                      <div className="table_scrollx">
                        <table className="table table-bordered my_table mw-unset w-100">
                          <colgroup>
                            <col style={{ widht: '140px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr>
                              <th>파일 업로드</th>
                              <td className="p-4px">
                                <div className="uploadbox_sm">
                                  <img
                                    src={
                                      process.env.PUBLIC_URL +
                                      '/assets/icons/uploadbox_icon.png'
                                    }
                                    alt=""
                                  />
                                  <div className="uploadbox_sm_text">
                                    첨부할 파일을 끌어다 놓거나
                                  </div>
                                  <div
                                    className="uploadbox_sm_btn"
                                    role="button"
                                  >
                                    찾아보기
                                  </div>
                                </div>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                    <div className="myaccordion_footer light">
                      <div className="flex-center-end w-100">
                        <button className="btn btn-primary color-3 w-60px btn_sm">
                          저장
                        </button>
                        <button className="btn btn-light color-4 w-60px btn_sm ms-5px">
                          취소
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

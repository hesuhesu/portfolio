import { MobileHeaderPublish } from './MobileHeaderPublish';
import AudiogramChart from '../../page/customer/detail/right/AudiogramChart';
import { Button, ButtonGroup } from 'react-bootstrap';
import { useState } from 'react';

export const CustmorDetailPublishMobile = () => {
  const [tab, setTab] = useState(1);

  return (
    <>
      <div className="mobile-wrapper">
        <div className="">
          <MobileHeaderPublish />
        </div>
        <div className="content_container">
          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-15px">고객조회</h3>

              <div className="card mycard">
                <div className="card-body">
                  <h3 className="card_heading mb-20px">기본정보</h3>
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
                            <div
                              className="default"
                              // style={{
                              //   backgroundImage: previewUrl
                              //     ? `url(${previewUrl})`
                              //     : `url(${defaultImage})`,
                              //   backgroundSize: 'cover',
                              //   backgroundPosition: 'center',
                              //   backgroundRepeat: 'no-repeat',
                              // }}
                            ></div>
                            <div>
                              <div
                                className="mb-10px"
                                style={{ textAlign: 'center' }}
                              >
                                {/* {customerInfo?.name ? customerInfo?.name : ''} */}
                              </div>
                              <div
                                className="mb-10px"
                                style={{
                                  textAlign: 'center',
                                  justifyContent: 'center',
                                  alignContent: 'center',
                                  display: 'flex',
                                  marginLeft: '0',
                                }}
                              >
                                {/* {customerInfo?.isActive ? (
                          <span className="pill_status color-4 h-30px">
                            활성
                          </span>
                        ) : (
                          <span className="pill_status color-3 h-30px">
                            비활성
                          </span>
                        )} */}
                              </div>
                            </div>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <th>구분</th>
                        <td>
                          {/* {customerInfo?.type === '1'
                    ? '구매'
                    : customerInfo?.type === '2'
                      ? '미구매'
                      : 'T 착용'} */}
                        </td>
                      </tr>
                      <tr>
                        <th>생년월일</th>
                        <td>
                          {/* {customerInfo?.birth && customerInfo?.birth} */}
                          {/* {customerInfo?.birth
                    ? ` (만 ${dayjs().year() - dayjs(customerInfo?.birth).year()}세)`
                    : '-'} */}
                        </td>
                      </tr>
                      <tr>
                        <th>성별</th>
                        <td>
                          {/* {customerInfo?.gender === '1'
                    ? '남성'
                    : customerInfo?.gender === '2'
                      ? '여성'
                      : '-'} */}
                        </td>
                      </tr>
                      <tr>
                        <th>장애정도</th>
                        <td>
                          {/* {customerInfo?.disability === '0'
                    ? '없음'
                    : customerInfo?.disability === '1'
                      ? '경증'
                      : '중증'} */}
                        </td>
                      </tr>
                      <tr>
                        <th>담당자</th>
                        {/* <td>{customerInfo?.chargeUserName}</td> */}
                      </tr>
                      <tr>
                        <th>정보동의</th>
                        <td>
                          {/* {customerTermsAgreement === null ? (
                    <button
                      className="btn btn-primary color-3 w-130px btn_sm"
                      onClick={handlePersonalInfomationModal}
                    >
                      개인정보 동의하기
                    </button>
                  ) : (
                    '[' +
                    (customerTermsAgreement?.agreeType === '1'
                      ? '오프라인 서명'
                      : customerTermsAgreement?.agreeType === '2'
                        ? '문자 링크 동의'
                        : customerTermsAgreement?.agreeType) +
                    '] ' +
                    dayjs(customerTermsAgreement?.agreedAt).format('YYYY-MM-DD')
                  )} */}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  <button
                    className="btn btn_md btn-outline-primary w-212px m-auto"
                    // onClick={handleAddTab}
                  >
                    보조기기 급여 청구 서류
                  </button>
                </div>
              </div>
              {/** ★web에서 변경사항: className my-15px */}
              <div className="flex-center-between my-15px">
                <button
                  className="btn btn_md btn-outline-primary w-90px"
                  // onClick={handleGoToList}
                >
                  목록
                </button>
                <div className="d-flex align-items-center">
                  <button
                    className="btn btn_md btn-light color-2 w-60px"
                    // onClick={() => setEditMode(true)}
                  >
                    수정
                  </button>
                  <button
                    className="btn btn_md btn-danger w-90px ms-5px px-0"
                    // onClick={handleCustomerDelete}
                  >
                    고객 삭제
                  </button>
                </div>
              </div>
              {/** ★web에서 변경사항: 접기-펼치기 버튼 */}
              <div className="myaccordion active">
                <div className="myaccordion_header">
                  <div className="card_heading">연락처</div>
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
                  <table className="table table-bordered my_table mw-unset mb-0">
                    <colgroup>
                      <col style={{ width: '140px' }} />
                      <col />
                    </colgroup>
                    <tbody>
                      <tr>
                        <th>연락처1</th>
                        <td>010-1234-5678</td>
                      </tr>
                      <tr>
                        <th>연락처2</th>
                        <td>070-1234-5678</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="myaccordion active">
                <div className="myaccordion_header">
                  <div className="card_heading">주소</div>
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
                  <table className="table table-bordered my_table mw-unset mb-0">
                    <colgroup>
                      <col style={{ width: '140px' }} />
                      <col />
                      <col />
                    </colgroup>
                    <tbody>
                      <tr>
                        <th>자택</th>
                        <td>
                          <div className="d-flex align-items-center px-5px">
                            <div
                              className="form-check"
                              style={{ marginBottom: '0', paddingLeft: '0' }}
                            >
                              <input
                                className="form-check-input"
                                type="checkbox"
                                value=""
                                // id={`flexRadioCheckDefault${index + 2}_1`}
                                // checked={address.mailReceivableFlag}
                              />
                              <label
                                className="form-check-label"
                                // htmlFor={`flexRadioCheckDefault${index + 2}_1`}
                              >
                                우편물 수신
                              </label>
                            </div>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <th>우편주소</th>
                        <td>{/* {address.zipcode} */}</td>
                      </tr>
                      <tr>
                        <th>상세주소</th>
                        <td>
                          {/* {address.address?.replace('_', ' ') ?? ''} */}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="myaccordion active">
                <div className="myaccordion_header">
                  <div className="card_heading">오디오그램</div>
                </div>
                <div className="myaccordion_content light">
                  <div
                    className="audiograph_chart_outer"
                    // role="button"
                    // onClick={() => handleShowAudiogramModal('view', 'chart')}
                  >
                    <AudiogramChart
                      labelsFontSize={12}
                      titlesFontSize={14}
                      // audiogramData={data}
                    />
                  </div>
                </div>
              </div>

              {/* 중앙 탭 영역 */}
              {/** ★web에서 변경사항: className my-15px 추가 */}
              <div className="flex-start-between my-15px">
                {/** ★web에서 변경사항: className mobile_btngroup 추가 */}
                <div className="my_btngroup_outer mb-0 mobile_btngroup">
                  <ButtonGroup className="my_btngroup">
                    <Button
                      variant="light"
                      // onClick={btnGoToList}
                    >
                      <img
                        src={
                          process.env.PUBLIC_URL +
                          '/assets/icons/icon_btngrp_arrow.png'
                        }
                        alt=""
                      />
                    </Button>
                    {/** ★web에서 변경사항: className과 onClick 이벤트는 퍼블 확인을 위헤 변경했습니다. 주석 - 기존 프론트에 붙어있던 코드 */}
                    <Button
                      // className={btn === '1' ? 'btn1 active' : 'btn1'}
                      className={tab === 1 ? 'btn1 active' : 'btn1'}
                      variant="light"
                      // onClick={() => onClick('1')}
                      onClick={() => setTab(1)}
                    >
                      예약
                    </Button>
                    <Button
                      // className={btn === '2' ? 'btn2 active' : 'btn2'}
                      className={tab === 2 ? 'btn2 active' : 'btn2'}
                      variant="light"
                      // onClick={() => onClick('2')}
                      onClick={() => setTab(2)}
                    >
                      상담
                    </Button>
                    <Button
                      // className={btn === '3' ? 'btn3 active' : 'btn3'}
                      className={tab === 3 ? 'btn3 active' : 'btn3'}
                      variant="light"
                      // onClick={() => onClick('3')}
                      onClick={() => setTab(3)}
                    >
                      판매
                    </Button>
                  </ButtonGroup>
                </div>
              </div>

              {tab == 1 && (
                <div className="card mycard mt-20px">
                  <div className="card-body">
                    <div className="table_stats mb-15px">기본정보</div>
                    <table className="table table-bordered my_table mw-unset m-0">
                      <colgroup>
                        <col style={{ width: '200px' }} />
                        <col />
                      </colgroup>
                      <tbody>
                        <tr>
                          <th>예약 일시</th>
                          <td className="p-5px ">
                            <input type="date" className="form-control" />
                          </td>
                        </tr>
                        <tr>
                          <th>보청기 정보</th>
                          <td className="p-5px">
                            <button className="btn btn-success color-2 w-80px btn_sm">
                              선택하기
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <th>예약 목적</th>
                          <td className="p-5px">
                            <div className="d-flex gap-20px flex-wrap">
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
                                  일반
                                </label>
                              </div>
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  value=""
                                  id="flexRadioCheckDefault1"
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="flexRadioCheckDefault1"
                                >
                                  신규상담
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
                                  착용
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
                                  피팅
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
                                  수리
                                </label>
                              </div>
                            </div>
                          </td>
                        </tr>
                        <tr className="h-85px">
                          <th>예약 내용</th>
                          <td className="p-5px">
                            <textarea className="form-control h-74px"></textarea>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="card-footer">
                    <div className="flex-center-end">
                      <button className="btn btn-primary color-3 w-60px btn_sm">
                        저장
                      </button>
                      <button className="btn btn-light color-4 w-60px btn_sm ms-5px">
                        취소
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish2 } from './common/MenuPublish2';
import { FooterPublish } from './common/FooterPublish';
import Button from 'react-bootstrap/Button';
import ButtonGroup from 'react-bootstrap/ButtonGroup';
import { useState, useEffect, useRef } from 'react';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';

export const CustomerInquiryPublish8 = () => {
  const [tab, setTab] = useState(6);
  const [addEditUser, setAddEditUser] = useState(false);

  const [progressWidth, setProgressWidth] = useState(0);
  const [hasProgressStep, setHasProgressStep] = useState(false);
  const stepsRef = useRef(null);

  useEffect(() => {
    const calculateProgress = () => {
      if (!stepsRef.current) return;

      const steps = stepsRef.current.querySelectorAll('.main_step');
      let progressIndex = -1;
      let hasProgress = false;

      // step-progress 클래스를 가진 요소 찾기
      steps.forEach((step, index) => {
        if (step.classList.contains('step-progress')) {
          progressIndex = index;
          hasProgress = true;
        }
      });

      // step-progress가 없으면 마지막 step-done까지 계산
      if (progressIndex === -1) {
        steps.forEach((step, index) => {
          if (step.classList.contains('step-done')) {
            progressIndex = index;
          }
        });
      }

      setHasProgressStep(hasProgress);

      // 프로그레스 계산 (step-progress까지 포함)
      const totalSteps = steps.length;
      const progressSteps = progressIndex + 1; // step-progress까지 포함

      // 프로그레스 바 너비 계산
      const widthPercent = (progressSteps / totalSteps) * 100;

      setProgressWidth(widthPercent);
    };

    // 초기 계산
    calculateProgress();

    // MutationObserver로 DOM 변화 감지 (클래스 변경 시 재계산)
    const observer = new MutationObserver(calculateProgress);
    if (stepsRef.current) {
      observer.observe(stepsRef.current, {
        attributes: true,
        attributeFilter: ['class'],
        subtree: true,
        childList: true,
      });
    }

    // 리사이즈 시에도 재계산
    const handleResize = () => {
      calculateProgress();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const [activeStep, setActiveStep] = useState(null);
  const [isAccordionOpen, setIsAccordionOpen] = useState(true);

  const handleStepClick = (stepNumber) => {
    setActiveStep(stepNumber);
    setIsAccordionOpen(true);
  };

  const toggleAccordion = () => {
    setIsAccordionOpen(!isAccordionOpen);
  };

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
                  {/* 서비스 여정 영역 추가 */}
                  <section className="service_journey">
                    <div className="journey_header">
                      <div className="left">
                        <p>🗺️ Patient Journey — 하나히어링 서비스 여정</p>
                      </div>
                      <div className="right">
                        <article className="step">
                          <div className="step_dot progress"></div>STEP 8 진행중
                        </article>
                        <span className="header_perc">완료 7/12(58%)</span>
                      </div>
                    </div>
                    <div className="journey_main" ref={stepsRef}>
                      {/* 사전 단계 */}
                      <div className="step_sec sec1">
                        <span className="step_sec_title">사전 단계</span>
                        <article
                          className="main_step step-done"
                          onClick={() => handleStepClick(1)}
                        >
                          <div className="step_icon">
                            <img
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/step1.svg'
                              }
                              alt=""
                            />
                          </div>
                          <span className="step_text">STEP 1</span>
                          <span className="step_title">예약·내원</span>
                          <span className="step_date">2.25</span>
                        </article>
                        <article
                          className="main_step step-done"
                          onClick={() => handleStepClick(2)}
                        >
                          <div className="step_icon">
                            <img
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/step2.svg'
                              }
                              alt=""
                            />
                          </div>
                          <span className="step_text">STEP 2</span>
                          <span className="step_title">설문지</span>
                          <span className="step_date">2.25</span>
                        </article>
                      </div>
                      {/* 검사 */}
                      <div className="step_sec sec2">
                        <span className="step_sec_title">검사</span>
                        <article
                          className="main_step step-done"
                          onClick={() => handleStepClick(3)}
                        >
                          <div className="step_icon">
                            <img
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/step3.svg'
                              }
                              alt=""
                            />
                          </div>
                          <span className="step_text">STEP 3</span>
                          <span className="step_title">순음검사</span>
                          <span className="step_date">2.25</span>
                        </article>
                        <article
                          className="main_step step-done"
                          onClick={() => handleStepClick(4)}
                        >
                          <div className="step_icon">
                            <img
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/step4.svg'
                              }
                              alt=""
                            />
                          </div>
                          <span className="step_text">STEP 4</span>
                          <span className="step_title">어음검사</span>
                          <span className="step_date">2.25</span>
                        </article>
                      </div>
                      {/* 상담 피팅 */}
                      <div className="step_sec sec3">
                        <span className="step_sec_title">상담·피팅</span>
                        <article
                          className="main_step step-done"
                          onClick={() => handleStepClick(5)}
                        >
                          <div className="step_icon">
                            <img
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/step5.svg'
                              }
                              alt=""
                            />
                          </div>
                          <span className="step_text">STEP 5</span>
                          <span className="step_title">상담</span>
                          <span className="step_date">2.25</span>
                        </article>
                        <article
                          className="main_step step-done"
                          onClick={() => handleStepClick(6)}
                        >
                          <div className="step_icon">
                            <img
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/step6.svg'
                              }
                              alt=""
                            />
                          </div>
                          <span className="step_text">STEP 6</span>
                          <span className="step_title">청음</span>
                          <span className="step_date">2.25</span>
                        </article>
                        <article
                          className="main_step step-done"
                          onClick={() => handleStepClick(7)}
                        >
                          <div className="step_icon">
                            <img
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/step7.svg'
                              }
                              alt=""
                            />
                          </div>
                          <span className="step_text">STEP 7</span>
                          <span className="step_title">구매·판매</span>
                          <span className="step_date">2.25</span>
                        </article>
                      </div>
                      {/* 사후관리 */}
                      <div className="step_sec sec4">
                        <span className="step_sec_title">사후관리</span>
                        <article
                          className="main_step step-progress"
                          onClick={() => handleStepClick(8)}
                        >
                          <div className="step_icon">
                            <img
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/step8.svg'
                              }
                              alt=""
                            />
                          </div>
                          <span className="step_text">STEP 8</span>
                          <span className="step_title">초기피팅</span>
                          <span className="step_date">진행중</span>
                        </article>
                        <article
                          className="main_step"
                          onClick={() => handleStepClick(9)}
                        >
                          <div className="step_icon">
                            <img
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/step9.svg'
                              }
                              alt=""
                            />
                          </div>
                          <span className="step_text">STEP 9</span>
                          <span className="step_title">1차 점검</span>
                          <span className="step_date t-red">D-2</span>
                        </article>
                        <article
                          className="main_step"
                          onClick={() => handleStepClick(10)}
                        >
                          <div className="step_icon">
                            <img
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/step10.svg'
                              }
                              alt=""
                            />
                          </div>
                          <span className="step_text">STEP 10</span>
                          <span className="step_title">착용검사</span>
                          <span className="step_date">~3.18</span>
                        </article>
                        <article
                          className="main_step"
                          onClick={() => handleStepClick(11)}
                        >
                          <div className="step_icon">
                            <img
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/step11.svg'
                              }
                              alt=""
                            />
                          </div>
                          <span className="step_text">STEP 11</span>
                          <span className="step_title">실이측정</span>
                          <span className="step_date">~3.25</span>
                        </article>
                        <article
                          className="main_step"
                          onClick={() => handleStepClick(12)}
                        >
                          <div className="step_icon">
                            <img
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/step12.svg'
                              }
                              alt=""
                            />
                          </div>
                          <span className="step_text">STEP 12</span>
                          <span className="step_title">정기관리</span>
                          <span className="step_date">~8.25</span>
                        </article>
                      </div>
                      {/* main영역 progress bar */}
                      <div className="main_progress_bar">
                        <div
                          className={`bar ${hasProgressStep ? 'has-progress' : 'no-progress'}`}
                          style={{ width: `${progressWidth}%` }}
                        ></div>
                      </div>
                    </div>
                    <div className="journey_footer">
                      <div className="left">
                        <span>전체 진행</span>
                        <div className="footer_progress_bar">
                          <div
                            className="progress_bar"
                            style={{ width: '58%' }}
                          ></div>
                        </div>
                        <div className="percent">
                          <span className="point step-progress">58</span>%
                        </div>
                      </div>
                      <div className="right">
                        <p>
                          다음 액션 :{' '}
                          <span className="action-text">1차 점검 예약</span>
                          <span className="t-red">(D-2)</span>
                        </p>
                        {/* <button className="btn btn-primary color-2 w-90px btn_sm f-regular">
                          예약 잡기
                        </button> */}
                      </div>
                    </div>
                  </section>

                  {/* 서비스 여정 STEP 각 아코디언 영역 */}
                  {activeStep === 1 && (
                    <div
                      className={`myaccordion step_acd mt-20px ${isAccordionOpen ? 'active' : ''}`}
                    >
                      <div className="myaccordion_header">
                        <p className="step_detail_heading">
                          STEP 1 - 예약·내원
                        </p>
                        <div className="myaccordion_toolbar">
                          <button
                            className="btn btn-default p-0 ms-10px"
                            onClick={toggleAccordion}
                          >
                            <img
                              className="m-0"
                              src={
                                process.env.PUBLIC_URL +
                                `/assets/icons/myaccordion_btn_${isAccordionOpen ? 'up' : 'dwn'}.png`
                              }
                              alt=""
                            />
                          </button>
                        </div>
                      </div>
                      <div className="myaccordion_content">
                        <div className="step_top_sec">
                          <div className="step_detail">
                            <div className="d-flex flex-row align-items-center gap-11px">
                              <span className="step_status step-done">
                                완료
                              </span>
                              <span className="step_date">2026.02.25</span>
                            </div>
                            <div className="step_detail_text">
                              예약 접수 및 내원 확인 완료
                            </div>
                          </div>
                          <p className="step_sub_heading">체크리스트</p>
                          <ul className="checklist_wrap">
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>전화/앱 예약 접수</span>
                              </label>
                            </li>
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>내원 확인 (방문확인)</span>
                              </label>
                            </li>
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>방문 목적 파악</span>
                              </label>
                            </li>
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>고객 정보 등록</span>
                              </label>
                            </li>
                          </ul>
                        </div>

                        <div className="step_acd_footer">
                          <div className="flex-center-end gap-5px">
                            <button className="btn btn-light color-4 w-60px h-34px btn_xs">
                              취소
                            </button>
                            <button className="btn btn-primary color-3 w-60px h-34px btn_xs">
                              저장
                            </button>
                            <button className="btn btn-success w-80px h-34px btn_xs">
                              완료 처리
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  {activeStep === 2 && (
                    <div
                      className={`myaccordion step_acd mt-20px ${isAccordionOpen ? 'active' : ''}`}
                    >
                      <div className="myaccordion_header">
                        <p className="step_detail_heading">
                          STEP 2 - 설문지 (K-PHAB-Q)
                        </p>
                        <div className="myaccordion_toolbar">
                          <button
                            className="btn btn-default p-0 ms-10px"
                            onClick={toggleAccordion}
                          >
                            <img
                              className="m-0"
                              src={
                                process.env.PUBLIC_URL +
                                `/assets/icons/myaccordion_btn_${isAccordionOpen ? 'up' : 'dwn'}.png`
                              }
                              alt=""
                            />
                          </button>
                        </div>
                      </div>
                      <div className="myaccordion_content">
                        <div className="step_top_sec">
                          <div className="step_detail">
                            <div className="d-flex flex-row align-items-center gap-11px">
                              <span className="step_status step-done">
                                완료
                              </span>
                              <span className="step_date">2026.02.25</span>
                            </div>
                            <div className="step_detail_text">
                              보청기 착용 전 주관적 청취 불편도 설문
                            </div>
                          </div>
                          <p className="step_sub_heading">체크리스트</p>
                          <ul className="checklist_wrap">
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>K-PHAB-Q 1차 설문 (Form A)</span>
                              </label>
                            </li>
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>의사소통 불편도: 65%</span>
                              </label>
                            </li>
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>소음 속 대화: 72%</span>
                              </label>
                            </li>
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>방향 감지 어려움: 55%</span>
                              </label>
                            </li>
                          </ul>
                          <div className="check_result">
                            👂🏻 종합 점수 : 8.2/10
                          </div>
                        </div>

                        <div className="step_acd_footer">
                          <div className="flex-center-end gap-5px">
                            <button className="btn btn-light color-4 w-60px h-34px btn_xs">
                              취소
                            </button>
                            <button className="btn btn-primary color-3 w-60px h-34px btn_xs">
                              저장
                            </button>
                            <button className="btn btn-success w-80px h-34px btn_xs">
                              완료 처리
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  {activeStep === 3 && (
                    <div
                      className={`myaccordion step_acd mt-20px ${isAccordionOpen ? 'active' : ''}`}
                    >
                      <div className="myaccordion_header">
                        <p className="step_detail_heading">
                          STEP 3 - 순음 청력검사 (PTA)
                        </p>
                        <div className="myaccordion_toolbar">
                          <button
                            className="btn btn-default p-0 ms-10px"
                            onClick={toggleAccordion}
                          >
                            <img
                              className="m-0"
                              src={
                                process.env.PUBLIC_URL +
                                `/assets/icons/myaccordion_btn_${isAccordionOpen ? 'up' : 'dwn'}.png`
                              }
                              alt=""
                            />
                          </button>
                        </div>
                      </div>
                      <div className="myaccordion_content">
                        <div className="step_top_sec">
                          <div className="step_detail">
                            <div className="d-flex flex-row align-items-center gap-11px">
                              <span className="step_status step-done">
                                완료
                              </span>
                              <span className="step_date">2026.02.25</span>
                            </div>
                            <div className="step_detail_text">
                              기도·골도 청력검사 (125Hz ~ 8kHz)
                            </div>
                          </div>
                          <p className="step_sub_heading">체크리스트</p>
                          <ul className="checklist_wrap">
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>기도 청력검사 (125Hz~8kHz)</span>
                              </label>
                            </li>
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>골도 청력검사</span>
                              </label>
                            </li>
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>난청 유형 분류: 감각신경성</span>
                              </label>
                            </li>
                          </ul>

                          <p className="step_sub_heading">📊 측정 데이터</p>
                          <div className="step_data_wrap">
                            <article className="step_data_article">
                              <p>R</p>
                              <span>45 dB HL (중도)</span>
                            </article>
                            <article className="step_data_article">
                              <p>R</p>
                              <span>52 dB HL (중고도)</span>
                            </article>
                            <article className="step_data_article">
                              <p>유형</p>
                              <span>감각신경성</span>
                            </article>
                          </div>
                        </div>

                        <div className="step_acd_footer">
                          <div className="flex-center-end gap-5px">
                            <button className="btn btn-light color-4 w-60px h-34px btn_xs">
                              취소
                            </button>
                            <button className="btn btn-primary color-3 w-60px h-34px btn_xs">
                              저장
                            </button>
                            <button className="btn btn-success w-80px h-34px btn_xs">
                              완료 처리
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  {activeStep === 4 && (
                    <div
                      className={`myaccordion step_acd mt-20px ${isAccordionOpen ? 'active' : ''}`}
                    >
                      <div className="myaccordion_header">
                        <p className="step_detail_heading">
                          STEP 4 - 어음 청력검사
                        </p>
                        <div className="myaccordion_toolbar">
                          <button
                            className="btn btn-default p-0 ms-10px"
                            onClick={toggleAccordion}
                          >
                            <img
                              className="m-0"
                              src={
                                process.env.PUBLIC_URL +
                                `/assets/icons/myaccordion_btn_${isAccordionOpen ? 'up' : 'dwn'}.png`
                              }
                              alt=""
                            />
                          </button>
                        </div>
                      </div>
                      <div className="myaccordion_content">
                        <div className="step_top_sec">
                          <div className="step_detail">
                            <div className="d-flex flex-row align-items-center gap-11px">
                              <span className="step_status step-done">
                                완료
                              </span>
                              <span className="step_date">2026.02.25</span>
                            </div>
                            <div className="step_detail_text">
                              SRT / WRS / SRS 검사
                            </div>
                          </div>
                          <p className="step_sub_heading">체크리스트</p>
                          <ul className="checklist_wrap">
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>SRT 검사</span>
                              </label>
                            </li>
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>WRS 단어인지도 검사</span>
                              </label>
                            </li>
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>SRS 문장인지도 검사</span>
                              </label>
                            </li>
                          </ul>

                          <p className="step_sub_heading">📊 측정 데이터</p>
                          <div className="step_data_wrap">
                            <article className="step_data_article">
                              <p>WRS-R</p>
                              <span>84% (21/25)</span>
                            </article>
                            <article className="step_data_article">
                              <p>WRS-L</p>
                              <span>80% (20/25)</span>
                            </article>
                            <article className="step_data_article">
                              <p>SRT-R</p>
                              <span>40dB</span>
                            </article>
                            <article className="step_data_article">
                              <p>SRT-L</p>
                              <span>50dB</span>
                            </article>
                          </div>
                        </div>

                        <div className="step_acd_footer">
                          <div className="flex-center-end gap-5px">
                            <button className="btn btn-light color-4 w-60px h-34px btn_xs">
                              취소
                            </button>
                            <button className="btn btn-primary color-3 w-60px h-34px btn_xs">
                              저장
                            </button>
                            <button className="btn btn-success w-80px h-34px btn_xs">
                              완료 처리
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  {activeStep === 5 && (
                    <div
                      className={`myaccordion step_acd mt-20px ${isAccordionOpen ? 'active' : ''}`}
                    >
                      <div className="myaccordion_header">
                        <p className="step_detail_heading">STEP 5 - 상담</p>
                        <div className="myaccordion_toolbar">
                          <button
                            className="btn btn-default p-0 ms-10px"
                            onClick={toggleAccordion}
                          >
                            <img
                              className="m-0"
                              src={
                                process.env.PUBLIC_URL +
                                `/assets/icons/myaccordion_btn_${isAccordionOpen ? 'up' : 'dwn'}.png`
                              }
                              alt=""
                            />
                          </button>
                        </div>
                      </div>
                      <div className="myaccordion_content">
                        <div className="step_top_sec">
                          <div className="step_detail">
                            <div className="d-flex flex-row align-items-center gap-11px">
                              <span className="step_status step-done">
                                완료
                              </span>
                              <span className="step_date">2026.02.25</span>
                            </div>
                            <div className="step_detail_text">
                              청력 형태 분석 및 보청기 추천 상담
                            </div>
                          </div>
                          <p className="step_sub_heading">체크리스트</p>
                          <ul className="checklist_wrap">
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>청력 형태 분석</span>
                              </label>
                            </li>
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>연령·직업·생활환경 반영</span>
                              </label>
                            </li>
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>보청기 형태 추천: RIC</span>
                              </label>
                            </li>
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>브랜드/등급 상담: 고급형</span>
                              </label>
                            </li>
                          </ul>
                          <div className="check_result">
                            ☛ 추천: RIC 고급형 (Phonak Lumity 90)
                          </div>
                        </div>

                        <div className="step_acd_footer">
                          <div className="flex-center-end gap-5px">
                            <button className="btn btn-light color-4 w-60px h-34px btn_xs">
                              취소
                            </button>
                            <button className="btn btn-primary color-3 w-60px h-34px btn_xs">
                              저장
                            </button>
                            <button className="btn btn-success w-80px h-34px btn_xs">
                              완료 처리
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  {activeStep === 6 && (
                    <div
                      className={`myaccordion step_acd mt-20px ${isAccordionOpen ? 'active' : ''}`}
                    >
                      <div className="myaccordion_header">
                        <p className="step_detail_heading">
                          STEP 6 - 청음 (A-B Test / HAF360)
                        </p>
                        <div className="myaccordion_toolbar">
                          <button
                            className="btn btn-default p-0 ms-10px"
                            onClick={toggleAccordion}
                          >
                            <img
                              className="m-0"
                              src={
                                process.env.PUBLIC_URL +
                                `/assets/icons/myaccordion_btn_${isAccordionOpen ? 'up' : 'dwn'}.png`
                              }
                              alt=""
                            />
                          </button>
                        </div>
                      </div>
                      <div className="myaccordion_content">
                        <div className="step_top_sec">
                          <div className="step_detail">
                            <div className="d-flex flex-row align-items-center gap-11px">
                              <span className="step_status step-done">
                                완료
                              </span>
                              <span className="step_date">2026.02.25</span>
                            </div>
                            <div className="step_detail_text">
                              비교 청음 및 가상음향환경 시뮬레이션
                            </div>
                          </div>
                          <p className="step_sub_heading">체크리스트</p>
                          <ul className="checklist_wrap">
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>
                                  Phonak Lumity 90 vs Signia Pure 비교
                                </span>
                              </label>
                            </li>
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>HAF360 가상음향환경 시뮬</span>
                              </label>
                            </li>
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>현장청음(카드생성)</span>
                              </label>
                            </li>
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>최종 모델 결정</span>
                              </label>
                            </li>
                          </ul>
                          <div className="check_result">
                            ✅︎︎ 최종 선택: Phonak Audeo Lumity 90 (양이)
                          </div>
                        </div>

                        <div className="step_acd_footer">
                          <div className="flex-center-end gap-5px">
                            <button className="btn btn-light color-4 w-60px h-34px btn_xs">
                              취소
                            </button>
                            <button className="btn btn-primary color-3 w-60px h-34px btn_xs">
                              저장
                            </button>
                            <button className="btn btn-success w-80px h-34px btn_xs">
                              완료 처리
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  {activeStep === 7 && (
                    <div
                      className={`myaccordion step_acd mt-20px ${isAccordionOpen ? 'active' : ''}`}
                    >
                      <div className="myaccordion_header">
                        <p className="step_detail_heading">
                          STEP 7 - 구매 & 판매
                        </p>
                        <div className="myaccordion_toolbar">
                          <button
                            className="btn btn-default p-0 ms-10px"
                            onClick={toggleAccordion}
                          >
                            <img
                              className="m-0"
                              src={
                                process.env.PUBLIC_URL +
                                `/assets/icons/myaccordion_btn_${isAccordionOpen ? 'up' : 'dwn'}.png`
                              }
                              alt=""
                            />
                          </button>
                        </div>
                      </div>
                      <div className="myaccordion_content">
                        <div className="step_top_sec">
                          <div className="step_detail">
                            <div className="d-flex flex-row align-items-center gap-11px">
                              <span className="step_status step-done">
                                완료
                              </span>
                              <span className="step_date">2026.02.25</span>
                            </div>
                            <div className="step_detail_text">
                              보청기 판매 및 보장구 급여 처리
                            </div>
                          </div>
                          <p className="step_sub_heading">체크리스트</p>
                          <ul className="checklist_wrap">
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>판매 확정</span>
                              </label>
                            </li>
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>보장구 건강보험 급여 적용</span>
                              </label>
                            </li>
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>결제 완료</span>
                              </label>
                            </li>
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>서류 처리 완료</span>
                              </label>
                            </li>
                          </ul>

                          <p className="step_sub_heading">📊 측정 데이터</p>
                          <div className="step_data_wrap">
                            <article className="step_data_article">
                              <p>제품</p>
                              <span>Phonak Audeo Lumity 90</span>
                            </article>
                            <article className="step_data_article">
                              <p>형태</p>
                              <span>RIC 양이</span>
                            </article>
                            <article className="step_data_article">
                              <p>금액</p>
                              <span>2,580,000원</span>
                            </article>
                            <article className="step_data_article">
                              <p>급여</p>
                              <span>건강보험 적용</span>
                            </article>
                          </div>
                        </div>

                        <div className="step_acd_footer">
                          <div className="flex-center-end gap-5px">
                            <button className="btn btn-light color-4 w-60px h-34px btn_xs">
                              취소
                            </button>
                            <button className="btn btn-primary color-3 w-60px h-34px btn_xs">
                              저장
                            </button>
                            <button className="btn btn-success w-80px h-34px btn_xs">
                              완료 처리
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  {activeStep === 8 && (
                    <div
                      className={`myaccordion step_acd mt-20px ${isAccordionOpen ? 'active' : ''}`}
                    >
                      <div className="myaccordion_header">
                        <p className="step_detail_heading">
                          STEP 8 - 초기 피팅 & 첫 착용 교육
                        </p>
                        <div className="myaccordion_toolbar">
                          <button
                            className="btn btn-default p-0 ms-10px"
                            onClick={toggleAccordion}
                          >
                            <img
                              className="m-0"
                              src={
                                process.env.PUBLIC_URL +
                                `/assets/icons/myaccordion_btn_${isAccordionOpen ? 'up' : 'dwn'}.png`
                              }
                              alt=""
                            />
                          </button>
                        </div>
                      </div>
                      <div className="myaccordion_content">
                        <div className="step_top_sec">
                          <div className="step_detail">
                            <div className="d-flex flex-row align-items-center gap-11px">
                              <span className="step_status step-progress">
                                진행중
                              </span>
                              <span className="step_date">2026.02.25</span>
                            </div>
                            <div className="step_detail_text">
                              초기 이득 설정 및 사용 방법 교육 (진행 중)
                            </div>
                          </div>
                          <p className="step_sub_heading">체크리스트</p>
                          <ul className="checklist_wrap">
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                  checked
                                />
                                <span>소리 세팅 미세 조정</span>
                              </label>
                            </li>
                          </ul>

                          <table className="table table-bordered my_table mw-unset mt-1px">
                            <colgroup>
                              <col style={{ width: '140px' }} />
                              <col />
                            </colgroup>
                            <tbody>
                              <tr className="borderline-top">
                                <th>사진첨부</th>
                                <td className="p-5px">
                                  <div className="d-flex align-items-center gap-5px">
                                    <button className="btn btn-light color-2 w-80px btn_sm">
                                      첨부파일
                                    </button>
                                    <button className="btn btn-light color-3 w-35px btn_sm">
                                      +
                                    </button>
                                  </div>
                                  <div className="img_scroller mw-620px mt-5px">
                                    <div className="scroll_img">
                                      <div className="img_thumb">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/images/send_img80.png'
                                          }
                                          alt=""
                                        />
                                      </div>
                                      <div className="img_thumb">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/images/send_img80.png'
                                          }
                                          alt=""
                                        />
                                      </div>
                                      <div className="img_thumb">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/images/send_img80.png'
                                          }
                                          alt=""
                                        />
                                      </div>
                                    </div>
                                  </div>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                          <div className="divider mt-5px mb-5px" />

                          <ul className="checklist_wrap mt-5px">
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                  checked
                                />
                                <span>고주파불편 반응 청취</span>
                              </label>
                            </li>
                          </ul>

                          <table className="table table-bordered my_table mw-unset mt-5px mb-5px">
                            <colgroup>
                              <col style={{ width: '140px' }} />
                              <col />
                            </colgroup>
                            <tbody>
                              <tr className="borderline-top">
                                <th>사진첨부</th>
                                <td className="p-5px">
                                  <div className="d-flex align-items-center gap-5px">
                                    <button className="btn btn-light color-2 w-80px btn_sm">
                                      첨부파일
                                    </button>
                                    <button className="btn btn-light color-3 w-35px btn_sm">
                                      +
                                    </button>
                                  </div>
                                  <div className="img_scroller mw-620px mt-5px">
                                    <div className="scroll_img">
                                      <div className="img_thumb">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/images/send_img80.png'
                                          }
                                          alt=""
                                        />
                                      </div>
                                      <div className="img_thumb">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/images/send_img80.png'
                                          }
                                          alt=""
                                        />
                                      </div>
                                      <div className="img_thumb">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/images/send_img80.png'
                                          }
                                          alt=""
                                        />
                                      </div>
                                    </div>
                                  </div>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                          <div className="divider mt-5px mb-5px" />

                          <ul className="checklist_wrap mt-5px mb-5px">
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                  checked
                                />
                                <span>데이터로깅 캡쳐 사진 첨부</span>
                              </label>
                            </li>
                          </ul>

                          <table className="table table-bordered my_table mw-unset mt-5px mb-5px">
                            <colgroup>
                              <col style={{ width: '140px' }} />
                              <col />
                            </colgroup>
                            <tbody>
                              <tr className="borderline-top">
                                <th>사진첨부</th>
                                <td className="p-5px">
                                  <div className="d-flex align-items-center gap-5px">
                                    <button className="btn btn-light color-2 w-80px btn_sm">
                                      첨부파일
                                    </button>
                                    <button className="btn btn-light color-3 w-35px btn_sm">
                                      +
                                    </button>
                                  </div>
                                  <div className="img_scroller mw-620px mt-5px">
                                    <div className="scroll_img">
                                      <div className="img_thumb">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/images/send_img80.png'
                                          }
                                          alt=""
                                        />
                                      </div>
                                      <div className="img_thumb">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/images/send_img80.png'
                                          }
                                          alt=""
                                        />
                                      </div>
                                      <div className="img_thumb">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/images/send_img80.png'
                                          }
                                          alt=""
                                        />
                                      </div>
                                    </div>
                                  </div>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                          <div className="divider mt-5px mb-5px" />
                          <div className="checklist_alert">
                            💡 착용 후 1~2주 적응 기간 안내 필요
                          </div>

                          <p className="step_sub_heading">메모</p>
                          <table className="table table-bordered my_table mw-unset m-0">
                            <colgroup>
                              <col style={{ width: '140px' }} />
                              <col />
                            </colgroup>
                            <tbody>
                              <tr className="h-85px borderline-top">
                                <th>메모</th>
                                <td className="p-5px">
                                  <textarea
                                    className="form-control place2 h-78px"
                                    placeholder="특이사항을 입력해주세요."
                                  ></textarea>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>

                        <div className="step_acd_footer">
                          <div className="flex-center-end gap-5px">
                            <button className="btn btn-light color-4 w-60px h-34px btn_xs">
                              취소
                            </button>
                            <button className="btn btn-primary color-3 w-60px h-34px btn_xs">
                              저장
                            </button>
                            <button className="btn btn-success w-80px h-34px btn_xs">
                              완료 처리
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  {activeStep === 9 && (
                    <div
                      className={`myaccordion step_acd mt-20px ${isAccordionOpen ? 'active' : ''}`}
                    >
                      <div className="myaccordion_header">
                        <p className="step_detail_heading">
                          STEP 9 - 1차 점검 (착용 약 1주 후)
                        </p>
                        <div className="myaccordion_toolbar">
                          <button
                            className="btn btn-default p-0 ms-10px"
                            onClick={toggleAccordion}
                          >
                            <img
                              className="m-0"
                              src={
                                process.env.PUBLIC_URL +
                                `/assets/icons/myaccordion_btn_${isAccordionOpen ? 'up' : 'dwn'}.png`
                              }
                              alt=""
                            />
                          </button>
                        </div>
                      </div>
                      <div className="myaccordion_content">
                        <div className="step_top_sec">
                          <div className="step_detail">
                            <div className="d-flex flex-row align-items-center gap-11px">
                              <span className="step_status">예정</span>
                              <span className="step_date t-orange">
                                2026.03.01(예정)
                              </span>
                            </div>
                            <div className="step_detail_text">
                              착용 데이터 로깅 기반 소리 조절
                            </div>
                          </div>
                          <p className="step_sub_heading">체크리스트</p>
                          <ul className="checklist_wrap">
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>착용 방법 설명</span>
                              </label>
                            </li>
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>착용 시간·패턴 데이터 로깅 확인</span>
                              </label>
                            </li>
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>착용 환경 비율 분석</span>
                              </label>
                            </li>
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>소리 세팅 미세 조절</span>
                              </label>
                            </li>
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>피드백/불편사항 청취</span>
                              </label>
                            </li>
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>데이터로깅 캡처 사진 첨부</span>
                              </label>
                            </li>
                          </ul>

                          <p className="step_sub_heading">사진 첨부</p>
                          <table className="table table-bordered my_table mw-unset m-0">
                            <colgroup>
                              <col style={{ width: '140px' }} />
                              <col />
                            </colgroup>
                            <tbody>
                              <tr className="borderline-top">
                                <th>사진첨부</th>
                                <td className="p-5px">
                                  <div className="d-flex align-items-center gap-5px">
                                    <button className="btn btn-light color-2 w-80px btn_sm">
                                      첨부파일
                                    </button>
                                    <button className="btn btn-light color-3 w-35px btn_sm">
                                      +
                                    </button>
                                  </div>
                                  <div className="img_scroller mw-620px mt-5px">
                                    <div className="scroll_img">
                                      <div className="img_thumb">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/images/send_img80.png'
                                          }
                                          alt=""
                                        />
                                      </div>
                                      <div className="img_thumb">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/images/send_img80.png'
                                          }
                                          alt=""
                                        />
                                      </div>
                                      <div className="img_thumb">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/images/send_img80.png'
                                          }
                                          alt=""
                                        />
                                      </div>
                                    </div>
                                  </div>
                                </td>
                              </tr>
                            </tbody>
                          </table>

                          <div className="checklist_alert">
                            💡 착용 후 1~2주 적응 기간 안내 필요
                          </div>

                          <p className="step_sub_heading">메모</p>
                          <table className="table table-bordered my_table mw-unset m-0">
                            <colgroup>
                              <col style={{ width: '140px' }} />
                              <col />
                            </colgroup>
                            <tbody>
                              <tr className="h-85px borderline-top">
                                <th>메모</th>
                                <td className="p-5px">
                                  <textarea
                                    className="form-control place2 h-78px"
                                    placeholder="특이사항을 입력해주세요."
                                  ></textarea>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>

                        <div className="step_acd_footer">
                          <div className="flex-center-end gap-5px">
                            <button className="btn btn-light color-4 w-60px h-34px btn_xs">
                              취소
                            </button>
                            <button className="btn btn-primary color-3 w-60px h-34px btn_xs">
                              저장
                            </button>
                            <button className="btn btn-success w-80px h-34px btn_xs">
                              완료 처리
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  {activeStep === 10 && (
                    <div
                      className={`myaccordion step_acd mt-20px ${isAccordionOpen ? 'active' : ''}`}
                    >
                      <div className="myaccordion_header">
                        <p className="step_detail_heading">
                          STEP 10 - 착용검사 (FF Test)
                        </p>
                        <div className="myaccordion_toolbar">
                          <button
                            className="btn btn-default p-0 ms-10px"
                            onClick={toggleAccordion}
                          >
                            <img
                              className="m-0"
                              src={
                                process.env.PUBLIC_URL +
                                `/assets/icons/myaccordion_btn_${isAccordionOpen ? 'up' : 'dwn'}.png`
                              }
                              alt=""
                            />
                          </button>
                        </div>
                      </div>
                      <div className="myaccordion_content">
                        <div className="step_top_sec">
                          <div className="step_detail">
                            <div className="d-flex flex-row align-items-center gap-11px">
                              <span className="step_status">예정</span>
                              <span className="step_date t-orange">
                                2026.03.18(예정)
                              </span>
                            </div>
                            <div className="step_detail_text">
                              음장 청력검사 (Functional Field Test)
                            </div>
                          </div>
                          <p className="step_sub_heading">체크리스트</p>
                          <ul className="checklist_wrap">
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>
                                  음장 순음청력검사 (보청기 착용 상태)
                                </span>
                              </label>
                            </li>
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>aided vs. unaided 비교</span>
                              </label>
                            </li>
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>Functional Gain 측정</span>
                              </label>
                            </li>
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>WRS in quiet/noise 측정</span>
                              </label>
                            </li>
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>FF Test 결과 캡처 첨부</span>
                              </label>
                            </li>
                          </ul>

                          <p className="step_sub_heading">사진 첨부</p>
                          <table className="table table-bordered my_table mw-unset m-0">
                            <colgroup>
                              <col style={{ width: '140px' }} />
                              <col />
                            </colgroup>
                            <tbody>
                              <tr className="borderline-top">
                                <th>사진첨부</th>
                                <td className="p-5px">
                                  <div className="d-flex align-items-center gap-5px">
                                    <button className="btn btn-light color-2 w-80px btn_sm">
                                      첨부파일
                                    </button>
                                    <button className="btn btn-light color-3 w-35px btn_sm">
                                      +
                                    </button>
                                  </div>
                                  <div className="img_scroller mw-620px mt-5px">
                                    <div className="scroll_img">
                                      <div className="img_thumb">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/images/send_img80.png'
                                          }
                                          alt=""
                                        />
                                      </div>
                                      <div className="img_thumb">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/images/send_img80.png'
                                          }
                                          alt=""
                                        />
                                      </div>
                                      <div className="img_thumb">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/images/send_img80.png'
                                          }
                                          alt=""
                                        />
                                      </div>
                                    </div>
                                  </div>
                                </td>
                              </tr>
                            </tbody>
                          </table>

                          <div className="checklist_alert">
                            💡 착용 후 약 21일 시점 권장
                          </div>

                          <p className="step_sub_heading">메모</p>
                          <table className="table table-bordered my_table mw-unset m-0">
                            <colgroup>
                              <col style={{ width: '140px' }} />
                              <col />
                            </colgroup>
                            <tbody>
                              <tr className="h-85px borderline-top">
                                <th>메모</th>
                                <td className="p-5px">
                                  <textarea
                                    className="form-control place2 h-78px"
                                    placeholder="특이사항을 입력해주세요."
                                  ></textarea>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>

                        <div className="step_acd_footer">
                          <div className="flex-center-end gap-5px">
                            <button className="btn btn-light color-4 w-60px h-34px btn_xs">
                              취소
                            </button>
                            <button className="btn btn-primary color-3 w-60px h-34px btn_xs">
                              저장
                            </button>
                            <button className="btn btn-success w-80px h-34px btn_xs">
                              완료 처리
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  {activeStep === 11 && (
                    <div
                      className={`myaccordion step_acd mt-20px ${isAccordionOpen ? 'active' : ''}`}
                    >
                      <div className="myaccordion_header">
                        <p className="step_detail_heading">
                          STEP 11 - 실이측정 (REM)
                        </p>
                        <div className="myaccordion_toolbar">
                          <button
                            className="btn btn-default p-0 ms-10px"
                            onClick={toggleAccordion}
                          >
                            <img
                              className="m-0"
                              src={
                                process.env.PUBLIC_URL +
                                `/assets/icons/myaccordion_btn_${isAccordionOpen ? 'up' : 'dwn'}.png`
                              }
                              alt=""
                            />
                          </button>
                        </div>
                      </div>
                      <div className="myaccordion_content">
                        <div className="step_top_sec">
                          <div className="step_detail">
                            <div className="d-flex flex-row align-items-center gap-11px">
                              <span className="step_status">예정</span>
                              <span className="step_date t-orange">
                                2026.03.25(예정)
                              </span>
                            </div>
                            <div className="step_detail_text">
                              Real Ear Measurement — 실이 증폭 이득 검증
                            </div>
                          </div>
                          <p className="step_sub_heading">체크리스트</p>
                          <ul className="checklist_wrap">
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>REUR 측정</span>
                              </label>
                            </li>
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>REIG 목표 이득 설정</span>
                              </label>
                            </li>
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>REIG 실측 및 타겟 매치</span>
                              </label>
                            </li>
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>MPO 확인 (불쾌역치)</span>
                              </label>
                            </li>
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>REM 타겟 매치 사진 첨부</span>
                              </label>
                            </li>
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>K-PHAB-Q 2차 설문 (Form B)</span>
                              </label>
                            </li>
                          </ul>

                          <p className="step_sub_heading">사진 첨부</p>
                          <table className="table table-bordered my_table mw-unset m-0">
                            <colgroup>
                              <col style={{ width: '140px' }} />
                              <col />
                            </colgroup>
                            <tbody>
                              <tr className="borderline-top">
                                <th>사진첨부</th>
                                <td className="p-5px">
                                  <div className="d-flex align-items-center gap-5px">
                                    <button className="btn btn-light color-2 w-80px btn_sm">
                                      첨부파일
                                    </button>
                                    <button className="btn btn-light color-3 w-35px btn_sm">
                                      +
                                    </button>
                                  </div>
                                  <div className="img_scroller mw-620px mt-5px">
                                    <div className="scroll_img">
                                      <div className="img_thumb">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/images/send_img80.png'
                                          }
                                          alt=""
                                        />
                                      </div>
                                      <div className="img_thumb">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/images/send_img80.png'
                                          }
                                          alt=""
                                        />
                                      </div>
                                      <div className="img_thumb">
                                        <img
                                          src={
                                            process.env.PUBLIC_URL +
                                            '/assets/images/send_img80.png'
                                          }
                                          alt=""
                                        />
                                      </div>
                                    </div>
                                  </div>
                                </td>
                              </tr>
                            </tbody>
                          </table>

                          <div className="checklist_alert">
                            💡 착용 후 약 28일 시점 권장. 최종 피팅 완성 단계
                          </div>

                          <p className="step_sub_heading">메모</p>
                          <table className="table table-bordered my_table mw-unset m-0">
                            <colgroup>
                              <col style={{ width: '140px' }} />
                              <col />
                            </colgroup>
                            <tbody>
                              <tr className="h-85px borderline-top">
                                <th>메모</th>
                                <td className="p-5px">
                                  <textarea
                                    className="form-control place2 h-78px"
                                    placeholder="특이사항을 입력해주세요."
                                  ></textarea>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>

                        <div className="step_acd_footer">
                          <div className="flex-center-end gap-5px">
                            <button className="btn btn-light color-4 w-60px h-34px btn_xs">
                              취소
                            </button>
                            <button className="btn btn-primary color-3 w-60px h-34px btn_xs">
                              저장
                            </button>
                            <button className="btn btn-success w-80px h-34px btn_xs">
                              완료 처리
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  {activeStep === 12 && (
                    <div
                      className={`myaccordion step_acd mt-20px ${isAccordionOpen ? 'active' : ''}`}
                    >
                      <div className="myaccordion_header">
                        <p className="step_detail_heading">
                          STEP 12 - 정기 관리 (Lifelong Care)
                        </p>
                        <div className="myaccordion_toolbar">
                          <button
                            className="btn btn-default p-0 ms-10px"
                            onClick={toggleAccordion}
                          >
                            <img
                              className="m-0"
                              src={
                                process.env.PUBLIC_URL +
                                `/assets/icons/myaccordion_btn_${isAccordionOpen ? 'up' : 'dwn'}.png`
                              }
                              alt=""
                            />
                          </button>
                        </div>
                      </div>
                      <div className="myaccordion_content">
                        <div className="step_top_sec">
                          <div className="step_detail">
                            <div className="d-flex flex-row align-items-center gap-11px">
                              <span className="step_status">예정</span>
                              <span className="step_date t-orange">
                                2026.08.25(예정)
                              </span>
                            </div>
                            <div className="step_detail_text">
                              6개월 주기 정기 청력검사 및 사후관리
                            </div>
                          </div>
                          <p className="step_sub_heading">체크리스트</p>
                          <ul className="checklist_wrap">
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>K-IOI-HA (최종 만족도·사용결과)</span>
                              </label>
                            </li>
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>EMA·청력 변화 기반 피팅 재조정</span>
                              </label>
                            </li>
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>6개월 주기 정기 청력검사 SMS 발송</span>
                              </label>
                            </li>
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>연 2회 순음+어음 검사</span>
                              </label>
                            </li>
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>피팅 재조정 (청력 변화 시)</span>
                              </label>
                            </li>
                            <li className="checklist_li">
                              <label>
                                <input
                                  type="checkbox"
                                  name=""
                                  id=""
                                  className="circle_checkbox"
                                />
                                <span>
                                  하나히어링 전국 8대 무상수리서비스 안내
                                </span>
                              </label>
                            </li>
                          </ul>
                          <div className="checklist_alert">
                            💡 정기 SMS 자동 발송 시스템 연동 권장
                          </div>

                          <p className="step_sub_heading">메모</p>
                          <table className="table table-bordered my_table mw-unset m-0">
                            <colgroup>
                              <col style={{ width: '140px' }} />
                              <col />
                            </colgroup>
                            <tbody>
                              <tr className="h-85px borderline-top">
                                <th>메모</th>
                                <td className="p-5px">
                                  <textarea
                                    className="form-control place2 h-78px"
                                    placeholder="특이사항을 입력해주세요."
                                  ></textarea>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>

                        <div className="step_acd_footer">
                          <div className="flex-center-end gap-5px">
                            <button className="btn btn-light color-4 w-60px h-34px btn_xs">
                              취소
                            </button>
                            <button className="btn btn-primary color-3 w-60px h-34px btn_xs">
                              저장
                            </button>
                            <button className="btn btn-success w-80px h-34px btn_xs">
                              완료 처리
                            </button>
                          </div>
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

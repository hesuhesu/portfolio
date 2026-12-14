import React, { useState } from 'react';
import UsagePublish4 from '../UsagePublish4';
import ReusableModalPublish, {
  ModalHeader,
} from '../../../common/components/modal/ResuableModalPublish';
import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';
import SingleDatepicker from '../../../../common/components/datepicker/SingleDatepicker';

const UsageModalPublish1 = () => {
  const [isModalOpen, setIsModalOpen] = useState(true);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  return (
    <>
      {/* 이용현황 - 학생 병원이송 현황 - 모달 */}
      <ReusableModalPublish
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        width='900px'
      >
        <ModalHeader
          title='응급 환자 이송 및 사고 기록 상세보기'
          onClose={handleCloseModal}
        />

        <div className='modal_body'>
          <div className='my_table_wrap'>
            <table className='my_table pd-0 f-222'>
              <colgroup></colgroup>
              <thead>
                <tr className='h-50px'>
                  <th>학년반</th>
                  <th>학생명</th>
                  <th>성별</th>
                  <th>보호자 전화번호</th>
                  <th>담임 교사</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1-1</td>
                  <td>김동휘</td>
                  <td>남성</td>
                  <td>010-1234-5678</td>
                  <td>김담임</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className='my_table_wrap'>
            <table className='my_table basic_table col_table2 pd-0 f-222'>
              <colgroup>
                <col style={{ width: '50px' }} />
                <col style={{ width: '90px' }} />
                <col style={{ width: '140px' }} />
                <col style={{ width: '260px' }} />
                <col style={{ width: '140px' }} />
                <col />
              </colgroup>
              <thead></thead>
              <tbody>
                <tr>
                  <th colSpan={2}>주증상</th>
                  <td colSpan={2} className='pe-14px'></td>
                  <th colSpan={2}>인체해부도</th>
                </tr>
                <tr>
                  <th rowSpan={6}>
                    환자
                    <br />
                    상태
                  </th>
                  <th>근골격계</th>
                  <td colSpan={2} className='pe-14px'>
                    <div className='flex_row_center_wrap g-8px'>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op1'
                        />
                        <label htmlFor='op1' className='login_label'>
                          부종
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op2'
                        />
                        <label htmlFor='op2' className='login_label'>
                          통증
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op3'
                        />
                        <label htmlFor='op3' className='login_label'>
                          열상
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op4'
                        />
                        <label htmlFor='op4' className='login_label'>
                          자상
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op5'
                        />
                        <label htmlFor='op5' className='login_label'>
                          멍
                        </label>
                      </div>
                    </div>
                    <div className='checkbox_group mt-10px'>
                      <input type='checkbox' className='my_checkbox' id='op6' />
                      <label htmlFor='op6' className='login_label'>
                        기타:
                      </label>
                    </div>
                  </td>
                  <td rowSpan={5} colSpan={2} className='t-center'>
                    <div className='table_body_img'>
                      <img
                        alt='인체해부도 이미지'
                        src={`${import.meta.env.VITE_URL_PATH}/assets/images/modal_table_img.png`}
                        className=''
                      />
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>순환기계</th>
                  <td colSpan={2} className='pe-14px'>
                    <div className='flex_row_center_wrap g-8px'>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op7'
                        />
                        <label htmlFor='op7' className='login_label'>
                          흉통
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op8'
                        />
                        <label htmlFor='op8' className='login_label'>
                          부정맥
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op9'
                        />
                        <label htmlFor='op9' className='login_label'>
                          심계항진
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op10'
                        />
                        <label htmlFor='op10' className='login_label'>
                          기타:
                        </label>
                      </div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>호흡기계</th>
                  <td colSpan={2} className='pe-14px'>
                    <div className='flex_row_center_wrap g-8px'>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op11'
                        />
                        <label htmlFor='op11' className='login_label'>
                          호흡곤란
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op12'
                        />
                        <label htmlFor='op12' className='login_label'>
                          청색증
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op13'
                        />
                        <label htmlFor='op13' className='login_label'>
                          기타:
                        </label>
                      </div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>신경계</th>
                  <td colSpan={2} className='pe-14px'>
                    <div className='flex_row_center_wrap g-8px'>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op14'
                        />
                        <label htmlFor='op14' className='login_label'>
                          시력장애(<span className='space'></span>)
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op15'
                        />
                        <label htmlFor='op15' className='login_label'>
                          청력장애(<span className='space'></span>)
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op16'
                        />
                        <label htmlFor='op16' className='login_label'>
                          마비(부위:<span className='space mw-57px'></span>)
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op17'
                        />
                        <label htmlFor='op17' className='login_label'>
                          경련
                        </label>
                      </div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>소화기계</th>
                  <td colSpan={2} className='pe-14px'>
                    <div className='flex_row_center_wrap g-8px'>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op18'
                        />
                        <label htmlFor='op18' className='login_label'>
                          오심
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op19'
                        />
                        <label htmlFor='op19' className='login_label'>
                          구토
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op20'
                        />
                        <label htmlFor='op20' className='login_label'>
                          토혈
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op21'
                        />
                        <label htmlFor='op21' className='login_label'>
                          복부통증
                        </label>
                      </div>
                    </div>
                    <div className='checkbox_group mt-10px'>
                      <input
                        type='checkbox'
                        className='my_checkbox'
                        id='op22'
                      />
                      <label htmlFor='op22' className='login_label'>
                        기타:
                      </label>
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>의식상태</th>
                  <td colSpan={2} className='pe-14px'>
                    <div className='flex_row_center_wrap g-8px'>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op23'
                        />
                        <label htmlFor='op23' className='login_label'>
                          정상(A)
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op24'
                        />
                        <label htmlFor='op24' className='login_label'>
                          언어반응(V)
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op25'
                        />
                        <label htmlFor='op25' className='login_label'>
                          통증반응(P)
                        </label>
                      </div>
                    </div>
                    <div className='checkbox_group mt-10px'>
                      <input
                        type='checkbox'
                        className='my_checkbox'
                        id='op26'
                      />
                      <label htmlFor='op26' className='login_label'>
                        반응없음(U)
                      </label>
                    </div>
                  </td>
                  <th colSpan={2}>활력 징후</th>
                </tr>
                <tr>
                  <th colSpan={2} rowSpan={7}>
                    발생 장소 및 시간
                  </th>
                  <th rowSpan={3}>발생 장소</th>
                  <td rowSpan={3}></td>
                  <th>측정 시간</th>
                  <td className='t-right'>
                    <span className='space'></span>시
                    <span className='space'></span>분
                  </td>
                </tr>
                <tr>
                  <th>혈압</th>
                  <td className='t-right'>/ mmHg</td>
                </tr>
                <tr>
                  <th>맥박</th>
                  <td className='t-right'>/ min</td>
                </tr>
                <tr>
                  <th rowSpan={2}>최초 목격자</th>
                  <td rowSpan={2}></td>
                  <th>호흡</th>
                  <td className='t-right'>/ min</td>
                </tr>
                <tr>
                  <th>체온</th>
                  <td className='t-right'>℃</td>
                </tr>
                <tr>
                  <th rowSpan={2}>시간</th>
                  <td rowSpan={2}>
                    <div className='radio_wrap'>
                      <div className='radio_group'>
                        <input type='radio' id='op27' name='options1' />
                        <label htmlFor='op27'>AM</label>
                      </div>
                      <div className='radio_group'>
                        <input type='radio' id='op28' name='options1' />
                        <label htmlFor='op28'>PM</label>
                      </div>
                    </div>
                    <div className='flex_row mt-10px'>
                      <div className='input_date_group'>
                        <span className='date_icon' />
                        <SingleDatepicker
                          className='my_input w-150px h-44px custom-input-form'
                          placeholder='날짜 선택'
                        />
                      </div>
                    </div>
                  </td>
                  <th>S p 0 2</th>
                  <td className='t-right'>%</td>
                </tr>
                <tr>
                  <th>기타</th>
                  <td></td>
                </tr>
                <tr className='line'>
                  <th colSpan={2}>사고 개요</th>
                  <td colSpan={4}></td>
                </tr>
                <tr className='line'>
                  <th rowSpan={2} colSpan={2}>
                    환자 상태 및<br />
                    응급 처치 내용
                  </th>
                  <th>시간</th>
                  <th colSpan={3}>환자 상태 및 응급 처치 내용</th>
                </tr>
                <tr>
                  <td colSpan={4}></td>
                </tr>
                <tr className='line'>
                  <th colSpan={2} rowSpan={4}>
                    이송 시간
                    <br />및<br />
                    이송방법
                  </th>
                  <th>이송 시간</th>
                  <td colSpan={3} className='pe-14px'>
                    <span className='space'></span>시
                    <span className='space'></span>분
                  </td>
                </tr>
                <tr>
                  <th>이송 차량</th>
                  <td colSpan={3} className='pe-14px'>
                    <div className='flex_row_center_wrap g-8px'>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op29'
                        />
                        <label htmlFor='op29' className='login_label'>
                          구급차
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op30'
                        />
                        <label htmlFor='op30' className='login_label'>
                          일반차량
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op31'
                        />
                        <label htmlFor='op31' className='login_label'>
                          기타:
                        </label>
                      </div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>이송자</th>
                  <td colSpan={3} className='pe-14px'>
                    <div className='flex_row_center_wrap g-8px'>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op32'
                        />
                        <label htmlFor='op32' className='login_label'>
                          119대원
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op33'
                        />
                        <label htmlFor='op33' className='login_label'>
                          보건교사
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op34'
                        />
                        <label htmlFor='op34' className='login_label'>
                          담임
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op35'
                        />
                        <label htmlFor='op35' className='login_label'>
                          보호자
                        </label>
                      </div>
                      <div className='checkbox_group'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          id='op36'
                        />
                        <label htmlFor='op36' className='login_label'>
                          기타:
                        </label>
                      </div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>이송 병원</th>
                  <td colSpan={3} className='pe-14px'></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className='write_tip_sec'>
            <span>
              {'<'}기록요령{'>'}
            </span>
            <p>
              안전사고 발생 시 환자상태, 사고현황, 응급처치 내용 및 이송상황에
              대하여 육하원칙에 의거 기록함
              <br />
              (사건개요는 담임교사 또는 사고당시 임장교사가 작성)
              <br />
              ①사건의 시간과 장소 ②관련된 행동 ③관계자 등의 확인 ④신체부분의
              상해 ⑤응급처치 상황
              <br />
              ⑥어떤 일이 발생했는지에 대한 상세한 기술 ⑦의학적 진단 ⑧회복된 날짜
            </p>
          </div>
        </div>
      </ReusableModalPublish>

      <UsagePublish4 />
    </>
  );
};

export default UsageModalPublish1;

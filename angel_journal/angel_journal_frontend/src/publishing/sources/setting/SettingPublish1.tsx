import React, { useState } from 'react';
import PageLocalNavPublish from '../../common/components/navigation/PageLocalNavPublish';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import SelectBoxPublish from '../../common/components/selectbox/SelectBoxPublish';

const SettingPublish1 = () => {
  const [activeTab, setActiveTab] = useState('program');

  const getMenu3Text = () => {
    switch (activeTab) {
      case 'program':
        return '프로그램 관리';
      case 'note':
        return '건강관리 쪽지 관리';
      case 'survey':
        return '설문서식 관리';
      case 'questionnaire':
        return '대기자 문진표 질문관리';
      default:
        return '프로그램 관리';
    }
  };

  //table 정렬
  const [sortStates, setSortStates] = useState({
    title: 'down' as 'down' | 'up',
    date: 'down' as 'down' | 'up',
  });

  const toggleSort = (column: keyof typeof sortStates) => {
    setSortStates((prev) => ({
      ...prev,
      [column]: prev[column] === 'down' ? 'up' : 'down',
    }));
  };

  return (
    <div className='common_page_wrap'>
      <PageLocalNavPublish
        menu1='메뉴'
        menu2='환경설정'
        showMenu3
        menu3={getMenu3Text()}
      />
      <div className='setting_wrap'>
        <section className='setting_left_menu_wrap'>
          <button
            className={`setting_menu ${activeTab === 'program' ? 'active' : ''}`}
            onClick={() => setActiveTab('program')}
          >
            <div className='icon_sec s-m1'></div>
            <div className='right_text_sec'>
              <h6>프로그램 관리</h6>
              <span>천사일지 프로그램 설정</span>
            </div>
          </button>
          <button
            className={`setting_menu ${activeTab === 'note' ? 'active' : ''}`}
            onClick={() => setActiveTab('note')}
          >
            <div className='icon_sec s-m2'></div>
            <div className='right_text_sec'>
              <h6>건강관리 쪽지 관리</h6>
              <span>건강관리 쪽지 내용 설정</span>
            </div>
          </button>
          <button
            className={`setting_menu ${activeTab === 'survey' ? 'active' : ''}`}
            onClick={() => setActiveTab('survey')}
          >
            <div className='icon_sec s-m3'></div>
            <div className='right_text_sec'>
              <h6>설문서식 관리</h6>
              <span>설문조사 양식 설정</span>
            </div>
          </button>
          <button
            className={`setting_menu ${activeTab === 'questionnaire' ? 'active' : ''}`}
            onClick={() => setActiveTab('questionnaire')}
          >
            <div className='icon_sec s-m4'></div>
            <div className='right_text_sec'>
              <h6>대기자 문진표 질문관리</h6>
              <span>대기자 문진표 양식 관리</span>
            </div>
          </button>
        </section>

        <section className='setting_right_sec'>
          {/* 프로그램 관리 */}
          {activeTab === 'program' && (
            <>
              <h3 className='title mb-25px'>프로그램 관리</h3>
              <div className='bg_wrap mb-20px'>
                <h5 className='sub_title underline mb-21px'>
                  인체도 사용 설정<span>인체도 사용 시 원클릭 등록</span>
                </h5>
                <div className='flex_row_between'>
                  <div className='flex_row'>
                    <div className='radio_wrap'>
                      <div className='radio_group'>
                        <input
                          type='radio'
                          id='op1'
                          name='options'
                          value='option1'
                        />
                        <label htmlFor='op1'>인체도 사용</label>
                      </div>
                      <div className='radio_group'>
                        <input
                          type='radio'
                          id='op2'
                          name='options'
                          value='option2'
                        />
                        <label htmlFor='op2'>인체도 미사용</label>
                      </div>
                    </div>
                    <div className='guide_text_wrap2 me-30px'>
                      <div className='guide_icon2'></div>
                      <p>
                        인체도 사용 시 외상, 근골격계, 피부피하계의 상처 부위 및
                        치과계통의 위치를 빠르게 선택할 수 있습니다.
                      </p>
                    </div>
                  </div>
                  <TotalBtnPublish
                    btnText='저장'
                    className='color1 w-77px h-38px'
                  />
                </div>
              </div>
              <div className='bg_wrap mb-20px'>
                <h5 className='sub_title underline mb-21px'>
                  보건이용기록 팝업표시 유무
                  <span>이용자 과거 이력 팝업 관리</span>
                </h5>
                <div className='flex_row_between'>
                  <div className='flex_row'>
                    <div className='radio_wrap'>
                      <div className='radio_group'>
                        <input
                          type='radio'
                          id='op3'
                          name='options2'
                          value='option1'
                        />
                        <label htmlFor='op3'>표시</label>
                      </div>
                      <div className='radio_group'>
                        <input
                          type='radio'
                          id='op4'
                          name='options2'
                          value='option2'
                        />
                        <label htmlFor='op4'>미표시</label>
                      </div>
                    </div>
                    <div className='guide_text_wrap2 me-30px'>
                      <div className='guide_icon2'></div>
                      <p>건강상태의 활성화 설정페이지에서도 적용됩니다.</p>
                    </div>
                  </div>
                  <TotalBtnPublish
                    btnText='저장'
                    className='color1 w-77px h-38px'
                  />
                </div>
              </div>
              <div className='bg_wrap mb-20px'>
                <h5 className='sub_title underline mb-15px'>
                  타사 일지 이관
                  <span>다른 보건일지의 데이터를 천사일지로 이관</span>
                </h5>
                <div className='flex_row_between'>
                  <div className='flex_row'>
                    <div className='text_row_wrap'>
                      <span className='text_title mr-24px'>타 보건 일지</span>
                      <SelectBoxPublish className='w-150px' />
                    </div>
                    <div className='guide_text_wrap2 me-30px'>
                      <div className='guide_icon2'></div>
                      <p>타 보건일지 기록을 천사일지로 이관할 수 있습니다.</p>
                    </div>
                  </div>
                  <div className='flex_end_end'>
                    <TotalBtnPublish
                      btnText='가져오기'
                      className='color1 w-90px h-38px'
                    />
                  </div>
                </div>
              </div>
              <div className='bg_wrap mb-20px'>
                <h5 className='sub_title underline mb-15px'>
                  입/퇴실 시간 자동설정
                  <span>
                    입실 및 퇴실시간이 일지 기록 화면에 나타나는 시간의 기준을
                    설정합니다.
                  </span>
                </h5>
                <div className='text_row_wrap mb-10px'>
                  <span className='text_title mr-15px'>입실시간</span>
                  <span className='flex_row_center input_add_text'>
                    일지작성 시작
                    <input
                      type='num'
                      className='my_input w-50px h-44px'
                      placeholder='0'
                    />
                    분 전
                  </span>
                  <span className='explain_text'>
                    예) 입실시간 : 일지작성 시간이 12시 10분인 경우 작성기준을
                    5분 전으로 설정하면, 입실시간은 12시 05분으로 자동
                    입력됩니다.
                  </span>
                </div>
                <div className='flex_row_between'>
                  <div className='text_row_wrap'>
                    <span className='text_title mr-15px'>퇴실시간</span>
                    <span className='flex_row_center input_add_text'>
                      일지작성 시작
                      <input
                        type='num'
                        className='my_input w-50px h-44px'
                        placeholder='0'
                      />
                      분 후 퇴실
                    </span>
                    <div className='checkbox_group me-15px'>
                      <input type='checkbox' className='my_checkbox' id='op5' />
                      <label htmlFor='op5' className='login_label f-222'>
                        사용안함
                      </label>
                    </div>
                    <div className='guide_text_wrap2 me-30px'>
                      <div className='guide_icon2'></div>
                      <p>
                        일지 작성 시 퇴실 시간을 직접 입력(수정) 할 수 있습니다.
                      </p>
                    </div>
                  </div>
                  <div className='flex_end_end'>
                    <TotalBtnPublish
                      btnText='저장'
                      className='color1 w-77px h-38px'
                    />
                  </div>
                </div>
              </div>
              <div className='bg_wrap'>
                <h5 className='sub_title underline mb-31px'>
                  정렬설정
                  <span>순서 정렬 관리</span>
                </h5>
                <div className='text_row_wrap mb-15px w-293-b'>
                  <span className='text_title mr-15px'>학생/요보호 등록</span>
                  <div className='radio_wrap'>
                    <div className='radio_group'>
                      <input
                        type='radio'
                        id='op6'
                        name='options3'
                        value='option1'
                      />
                      <label htmlFor='op6'>번호순</label>
                    </div>
                    <div className='radio_group'>
                      <input
                        type='radio'
                        id='op7'
                        name='options3'
                        value='option2'
                      />
                      <label htmlFor='op7'>이름순</label>
                    </div>
                  </div>
                </div>
                <div className='flex_row_between'>
                  <div className='text_row_wrap w-293-b'>
                    <span className='text_title mr-15px'>
                      교직원 등록 및 현황
                    </span>
                    <div className='radio_wrap'>
                      <div className='radio_group'>
                        <input
                          type='radio'
                          id='op8'
                          name='options4'
                          value='option1'
                        />
                        <label htmlFor='op8'>등록순</label>
                      </div>
                      <div className='radio_group'>
                        <input
                          type='radio'
                          id='op9'
                          name='options4'
                          value='option2'
                        />
                        <label htmlFor='op9'>이름순</label>
                      </div>
                    </div>
                  </div>
                  <div className='flex_end_end'>
                    <TotalBtnPublish
                      btnText='저장'
                      className='color1 w-77px h-38px'
                    />
                  </div>
                </div>
              </div>
            </>
          )}

          {/* 건강관리 쪽지 관리 */}
          {activeTab === 'note' && (
            <>
              <h3 className='title mb-25px'>
                건강관리 쪽지 관리
                <div className='result_count'>
                  <span className='point'>10</span>건
                </div>
              </h3>
              <div className='my_table_wrap setting_table mb-25px'>
                <table className='my_table basic_table'>
                  <colgroup>
                    <col style={{ width: '70px' }} />
                    <col style={{ width: '70px' }} />
                    <col style={{ width: '180px' }} />
                    <col style={{ width: '180px' }} />
                    <col />
                    <col style={{ width: '150px' }} />
                    <col style={{ width: '100px' }} />
                  </colgroup>
                  <thead>
                    <tr>
                      <th>
                        <input type='checkbox' className='my_checkbox' />
                      </th>
                      <th>No.</th>
                      <th>주증상</th>
                      <th>제목</th>
                      <th>내용</th>
                      <th>최종수정일시</th>
                      <th>수정</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((item) => (
                      <tr>
                        <td>
                          <input type='checkbox' className='my_checkbox' />
                        </td>
                        <td>{item + 1}</td>
                        <td>피부증상</td>
                        <td>복통시 건강관리 방법</td>
                        <td className='t-left pe-14px'>
                          1. 단순 복통일 경우 복무 마사지나 온찜질을 해주세요.
                        </td>
                        <td>2025.05.07</td>
                        <td className='pd-0px'>
                          <TotalBtnPublish
                            btnText='수정 '
                            className='color3 mini_table_btn h-30px w-60px'
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className='flex_row_between'>
                <TotalBtnPublish
                  btnText='선택 삭제'
                  className='line w-95px h-46px'
                />
                <TotalBtnPublish
                  btnText='주증상 건강 관리법'
                  className='color1 w-155px h-46px'
                />
              </div>
            </>
          )}

          {/* 설문서식 관리 */}
          {activeTab === 'survey' && (
            <>
              <h3 className='title mb-25px'>
                설문서식 관리
                <div className='result_count'>
                  <span className='point'>10</span>건
                </div>
              </h3>
              <div className='my_table_wrap setting_table mb-25px'>
                <table className='my_table basic_table'>
                  <colgroup>
                    <col style={{ width: '70px' }} />
                    <col style={{ width: '70px' }} />
                    <col />
                    <col style={{ width: '180px' }} />
                    <col style={{ width: '180px' }} />
                  </colgroup>
                  <thead>
                    <tr>
                      <th>
                        <input type='checkbox' className='my_checkbox' />
                      </th>
                      <th>No.</th>
                      <th
                        className={`sort sort_${sortStates.title}`}
                        onClick={() => toggleSort('title')}
                      >
                        <span>제목</span>
                      </th>
                      <th
                        className={`sort sort_${sortStates.date}`}
                        onClick={() => toggleSort('date')}
                      >
                        <span>작성일</span>
                      </th>
                      <th>설문 상태</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((item) => (
                      <tr>
                        <td>
                          <input type='checkbox' className='my_checkbox' />
                        </td>
                        <td>{item + 1}</td>
                        <td className='t-left pe-14px'>건강기초 조사서</td>
                        <td>2025.05.07</td>
                        <td>응답(인원)</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className='flex_row_between'>
                <TotalBtnPublish
                  btnText='선택 삭제'
                  className='line w-95px h-46px'
                />
                <TotalBtnPublish
                  btnText='설문 추가'
                  className='color1 w-95px h-46px'
                />
              </div>
            </>
          )}

          {/* 대기자 문진표 질문관리 */}
          {activeTab === 'questionnaire' && (
            <>
              <h3 className='title mb-25px'>대기자 문진표 질문 관리</h3>
              <div className='input_row_wrap'>
                <span className='mr-15px'>사용 학년</span>
                <span className='sub_text'>
                  미사용 학년은 학년, 반, 이름만 입력할 수 있습니다.
                </span>
              </div>
              <div className='checkbox_wrap mb-25px'>
                <div className='checkbox_group '>
                  <input type='checkbox' className='my_checkbox' id='op1' />
                  <label htmlFor='op1' className='login_label f-222'>
                    전체
                  </label>
                </div>
                <div className='checkbox_group'>
                  <input type='checkbox' className='my_checkbox' id='op2' />
                  <label htmlFor='op2' className='login_label f-222'>
                    1학년
                  </label>
                </div>
                <div className='checkbox_group'>
                  <input type='checkbox' className='my_checkbox' id='op3' />
                  <label htmlFor='op3' className='login_label f-222'>
                    2학년
                  </label>
                </div>
                <div className='checkbox_group'>
                  <input type='checkbox' className='my_checkbox' id='op4' />
                  <label htmlFor='op4' className='login_label f-222'>
                    3학년
                  </label>
                </div>
                <div className='checkbox_group'>
                  <input type='checkbox' className='my_checkbox' id='op5' />
                  <label htmlFor='op5' className='login_label f-222'>
                    4학년
                  </label>
                </div>
                <div className='checkbox_group'>
                  <input type='checkbox' className='my_checkbox' id='op6' />
                  <label htmlFor='op6' className='login_label f-222'>
                    5학년
                  </label>
                </div>
                <div className='checkbox_group'>
                  <input type='checkbox' className='my_checkbox' id='op7' />
                  <label htmlFor='op7' className='login_label f-222'>
                    6학년
                  </label>
                </div>
              </div>
              <p className='mini_title'>문진표 질문 목록</p>
              <div className='my_table_wrap setting_table mb-20px'>
                <table className='my_table basic_table'>
                  <colgroup>
                    <col style={{ width: '70px' }} />
                    <col style={{ width: '360px' }} />
                    <col />
                    <col style={{ width: '180px' }} />
                  </colgroup>
                  <thead>
                    <tr>
                      <th>No.</th>
                      <th>질문 제목</th>
                      <th>질문 내용</th>
                      <th>사용 여부</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>1</td>
                      <td className='t-left pe-14px'>어디가 아픈가요?</td>
                      <td className='t-left pe-14px'>
                        ① 머리 ② 배 ③ 감기 ④ 상처 ⑤ 기타
                      </td>
                      <td>
                        <div className='radio_wrap w-fit m-auto'>
                          <div className='radio_group'>
                            <input
                              type='radio'
                              id='op8'
                              name='options'
                              value='option'
                            />
                            <label htmlFor='op8'>사용</label>
                          </div>
                          <div className='radio_group'>
                            <input
                              type='radio'
                              id='op9'
                              name='options'
                              value='option'
                            />
                            <label htmlFor='op9'>미사용</label>
                          </div>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>2</td>
                      <td className='t-left pe-14px'>언제부터 아팠나요?</td>
                      <td className='t-left pe-14px'>
                        ① 오늘 ② 어제 ③ 며칠 전부터 계속 ④ 모름
                      </td>
                      <td>
                        <div className='radio_wrap w-fit m-auto'>
                          <div className='radio_group'>
                            <input
                              type='radio'
                              id='op10'
                              name='options'
                              value='option'
                            />
                            <label htmlFor='op10'>사용</label>
                          </div>
                          <div className='radio_group'>
                            <input
                              type='radio'
                              id='op11'
                              name='options'
                              value='option'
                            />
                            <label htmlFor='op11'>미사용</label>
                          </div>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>3</td>
                      <td className='t-left pe-14px'>
                        얼마나 아픈가요?(1~10까지 통증척도 표시)
                      </td>
                      <td className='t-left pe-14px'></td>
                      <td>
                        <div className='radio_wrap w-fit m-auto'>
                          <div className='radio_group'>
                            <input
                              type='radio'
                              id='op12'
                              name='options'
                              value='option'
                            />
                            <label htmlFor='op12'>사용</label>
                          </div>
                          <div className='radio_group'>
                            <input
                              type='radio'
                              id='op13'
                              name='options'
                              value='option'
                            />
                            <label htmlFor='op13'>미사용</label>
                          </div>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>4</td>
                      <td className='t-left pe-14px'>약은 먹었나요?</td>
                      <td className='t-left pe-14px'>① 아니오 ② 예</td>
                      <td>
                        <div className='radio_wrap w-fit m-auto'>
                          <div className='radio_group'>
                            <input
                              type='radio'
                              id='op14'
                              name='options'
                              value='option'
                            />
                            <label htmlFor='op14'>사용</label>
                          </div>
                          <div className='radio_group'>
                            <input
                              type='radio'
                              id='op15'
                              name='options'
                              value='option'
                            />
                            <label htmlFor='op15'>미사용</label>
                          </div>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>5</td>
                      <td className='t-left pe-14px'>
                        약이나 음식에 알레르기가 있나요?
                      </td>
                      <td className='t-left pe-14px'>① 없다. ② 있다.</td>
                      <td>
                        <div className='radio_wrap w-fit m-auto'>
                          <div className='radio_group'>
                            <input
                              type='radio'
                              id='op16'
                              name='options'
                              value='option'
                            />
                            <label htmlFor='op16'>사용</label>
                          </div>
                          <div className='radio_group'>
                            <input
                              type='radio'
                              id='op17'
                              name='options'
                              value='option'
                            />
                            <label htmlFor='op17'>미사용</label>
                          </div>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>6</td>
                      <td className='t-left pe-14px'>
                        보건선생님께 미리 알려야 할 내용이 더 있나요?
                        <br />
                        (없으면 적지 않아도 됩니다.)
                      </td>
                      <td className='t-left pe-14px'></td>
                      <td>
                        <div className='radio_wrap w-fit m-auto'>
                          <div className='radio_group'>
                            <input
                              type='radio'
                              id='op18'
                              name='options'
                              value='option'
                            />
                            <label htmlFor='op18'>사용</label>
                          </div>
                          <div className='radio_group'>
                            <input
                              type='radio'
                              id='op19'
                              name='options'
                              value='option'
                            />
                            <label htmlFor='op19'>미사용</label>
                          </div>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className='flex_end'>
                <TotalBtnPublish
                  btnText='저장'
                  className='color1 w-92px h-46px'
                />
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
};

export default SettingPublish1;

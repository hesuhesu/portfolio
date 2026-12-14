import React, { useEffect, useRef, useState } from 'react';
import HeaderPublish from '../../common/layout/HeaderPublish';
import FooterPublish from '../../common/layout/FooterPublish';
import { Tab, Tabs } from 'react-bootstrap';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import CalenderPublish from '../../common/components/calender/CalenderPublish';
import PieChartPublish from '../../common/components/chart/PieChartPublish';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import ToggleSwitchPublish from '../../common/components/button/ToggleSwitchPublish';
import AutoCompleteInputPublish from '../../common/components/input/AutoCompleteInputPublish';

const MainPublish1 = () => {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const formatDateToString = (date: Date | null) => {
    if (!date) return '';
    return `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')}`;
  };

  const handleInputClick = () => {
    setIsCalendarOpen(true);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);

    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (dateRegex.test(value)) {
      const [year, month, day] = value.split('-').map(Number);
      const newDate = new Date(year, month - 1, day);
      if (!isNaN(newDate.getTime())) {
        setSelectedDate(newDate);
      }
    }
  };

  const handleDateSelect = (date: Date | null) => {
    setSelectedDate(date);
    setInputValue(formatDateToString(date));
    setIsCalendarOpen(false);
  };

  useEffect(() => {
    setInputValue(formatDateToString(selectedDate));
  }, [selectedDate]);

  const getInputPosition = () => {
    if (inputRef.current) {
      const rect = inputRef.current.getBoundingClientRect();
      return {
        top: rect.bottom + window.scrollY,
        left: rect.left + window.scrollX,
      };
    }
    return undefined;
  };

  //table 정렬
  const [sortStates, setSortStates] = useState({
    no: 'down' as 'down' | 'up',
    grade: 'down' as 'down' | 'up',
    name: 'down' as 'down' | 'up',
  });

  const toggleSort = (column: keyof typeof sortStates) => {
    setSortStates((prev) => ({
      ...prev,
      [column]: prev[column] === 'down' ? 'up' : 'down',
    }));
  };

  // 왼쪽 영역 표시/숨김 상태 추가
  const [isLeftVisible, setIsLeftVisible] = useState(true);

  const toggleLeftVisibility = () => {
    setIsLeftVisible(!isLeftVisible);
  };

  const names = [
    '교원 김예일(여)',
    '직원 김민정(여)',
    '1 - 바이어식품과1 김강민(남)',
    '1 - 바이어식품과1 김다연(여)',
  ];

  // react-select용 옵션
  const selectOptions = names.map((name) => ({ value: name, label: name }));

  const handleSelect = (selected: any) => {};

  return (
    <main className='main_wrap'>
      <section className='main-top_sec'>
        <article className='main_top1'>
          <div className='top1_wrap'>
            <span>
              <b>천*방</b>님
            </span>
            <p>한국디지털미디어고등학교</p>
            <div className='input_btn_group'>
              <div className='input_date_group date_btns'>
                <span className='date_icon' />
                <input
                  type='text'
                  className='my_input'
                  ref={inputRef}
                  value={inputValue}
                  onClick={handleInputClick}
                  onChange={handleInputChange}
                  placeholder='날짜 선택'
                />
                <div className='date_control_btns_wrap'>
                  <button className='up_btn'></button>
                  <button className='down_btn'></button>
                </div>
              </div>

              <CalenderPublish
                isOpen={isCalendarOpen}
                onClose={() => setIsCalendarOpen(false)}
                onDateSelect={handleDateSelect}
                selectedDate={selectedDate}
                position={getInputPosition()}
              />
              <button className='input_btn color1 w-95px'>오늘 일지</button>
            </div>
            <div className='input_btn_group'>
              {/* <input
                  type='text'
                  className='my_input'
                  placeholder='이름을 입력해주세요.'
                /> */}
              <AutoCompleteInputPublish
                options={selectOptions}
                onSelect={handleSelect}
              />
              <button className='input_btn color3 w-95px'>검색</button>
            </div>
          </div>
        </article>
        <article className='main_top2'>
          <Tabs defaultActiveKey='계획서식' className='my_table_tabs'>
            <Tab
              eventKey='계획서식'
              title={
                <span>
                  계획서식
                  <span
                    className='tab_add_btn'
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                  />
                </span>
              }
            >
              <div className='table_wrap'>
                <table className='my_table tab_table'>
                  <colgroup>
                    <col style={{ width: '100px' }} />
                    <col style={{ width: 'auto' }} />
                    <col style={{ width: '105px' }} />
                  </colgroup>
                  <tbody>
                    <tr>
                      <td>업무서식</td>
                      <td className='td_no_wrap'>
                        (마약,백일해 간단 추가) 여름방학 계획표를
                        작성하겠습니다. 여름방학 계획표를 작성하겠습니다.
                        여름방학 계획표를 작성하겠습니다.
                      </td>
                      <td>2024.08.07</td>
                    </tr>
                    <tr>
                      <td>업무서식</td>
                      <td className='td_no_wrap'>
                        (마약,백일해 간단 추가) 여름방학 계획표를
                        작성하겠습니다.
                      </td>
                      <td>2024.08.07</td>
                    </tr>
                    <tr>
                      <td>업무서식</td>
                      <td className='td_no_wrap'>
                        (마약,백일해 간단 추가) 여름방학 계획표를
                        작성하겠습니다.
                      </td>
                      <td>2024.08.07</td>
                    </tr>
                    <tr>
                      <td>업무서식</td>
                      <td className='td_no_wrap'>
                        (마약,백일해 간단 추가) 여름방학 계획표를
                        작성하겠습니다.
                      </td>
                      <td>2024.08.07</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </Tab>
            <Tab
              eventKey='의약품 Q&A'
              title={
                <span>
                  의약품 Q&A
                  <span
                    className='tab_add_btn'
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                  />
                </span>
              }
            >
              <div className='table_wrap'>
                <table className='my_table tab_table'>
                  <colgroup>
                    <col style={{ width: '400px' }} />
                    <col style={{ width: '105px' }} />
                  </colgroup>
                  <tbody>
                    <tr>
                      <td className='td_no_wrap'>
                        (마약,백일해 간단 추가) 여름방학 계획표를
                        작성하겠습니다. 여름방학 계획표를 작성하겠습니다.
                        여름방학 계획표를 작성하겠습니다.
                      </td>
                      <td>2024.08.07</td>
                    </tr>
                    <tr>
                      <td className='td_no_wrap'>
                        (마약,백일해 간단 추가) 여름방학 계획표를
                        작성하겠습니다.
                      </td>
                      <td>2024.08.07</td>
                    </tr>
                    <tr>
                      <td className='td_no_wrap'>
                        (마약,백일해 간단 추가) 여름방학 계획표를
                        작성하겠습니다.
                      </td>
                      <td>2024.08.07</td>
                    </tr>
                    <tr>
                      <td className='td_no_wrap'>
                        (마약,백일해 간단 추가) 여름방학 계획표를
                        작성하겠습니다.
                      </td>
                      <td>2024.08.07</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </Tab>
            <Tab
              eventKey='보건일지 Q&A'
              title={
                <span>
                  보건일지 Q&A
                  <span
                    className='tab_add_btn'
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                  />
                </span>
              }
            >
              <div className='table_wrap'>
                <table className='my_table tab_table'>
                  <tbody>
                    <tr>
                      <td className='td_no_wrap'>
                        (마약,백일해 간단 추가) 여름방학 계획표를
                        작성하겠습니다. 여름방학 계획표를 작성하겠습니다.
                        여름방학 계획표를 작성하겠습니다.
                      </td>
                    </tr>
                    <tr>
                      <td className='td_no_wrap'>
                        (마약,백일해 간단 추가) 여름방학 계획표를
                        작성하겠습니다.
                      </td>
                    </tr>
                    <tr>
                      <td className='td_no_wrap'>
                        (마약,백일해 간단 추가) 여름방학 계획표를
                        작성하겠습니다.
                      </td>
                    </tr>
                    <tr>
                      <td className='td_no_wrap'>
                        (마약,백일해 간단 추가) 여름방학 계획표를
                        작성하겠습니다.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </Tab>
            <Tab
              eventKey='의약품 등록 요청'
              title={
                <span>
                  의약품 등록 요청
                  <span
                    className='tab_add_btn'
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                  />
                </span>
              }
            >
              <div className='table_wrap'>
                <table className='my_table tab_table'>
                  <colgroup>
                    <col style={{ width: '400px' }} />
                    <col style={{ width: '80px' }} />
                  </colgroup>
                  <tbody>
                    <tr>
                      <td className='td_no_wrap'>
                        (마약,백일해 간단 추가) 여름방학 계획표를
                        작성하겠습니다. 여름방학 계획표를 작성하겠습니다.
                        여름방학 계획표를 작성하겠습니다.
                      </td>
                      <td>진행중</td>
                    </tr>
                    <tr>
                      <td className='td_no_wrap'>
                        (마약,백일해 간단 추가) 여름방학 계획표를
                        작성하겠습니다.
                      </td>
                      <td>진행중</td>
                    </tr>
                    <tr>
                      <td className='td_no_wrap'>
                        (마약,백일해 간단 추가) 여름방학 계획표를
                        작성하겠습니다.
                      </td>
                      <td>진행중</td>
                    </tr>
                    <tr>
                      <td className='td_no_wrap'>
                        (마약,백일해 간단 추가) 여름방학 계획표를
                        작성하겠습니다.
                      </td>
                      <td>진행중</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </Tab>
          </Tabs>
        </article>
        <article className='main_top3'>
          <Tabs defaultActiveKey='학교행사' className='my_table_tabs'>
            <Tab
              eventKey='학교행사'
              title={
                <span>
                  학교행사
                  <span className='tab_edit_btn' />
                </span>
              }
            >
              <div className='textarea_wrap'>
                <textarea placeholder='메모를 입력해주세요.'></textarea>
              </div>
            </Tab>
            <Tab
              eventKey='보건행사'
              title={
                <span>
                  보건행사
                  <span className='tab_edit_btn' />
                </span>
              }
            >
              <div className='textarea_wrap'>
                <textarea placeholder='메모를 입력해주세요.'></textarea>
              </div>
            </Tab>
          </Tabs>
        </article>
        <article className='main_top4'>
          <div className='banner_wrap'>
            <div className='banner'>
              <a href=''>
                <img
                  alt='banner'
                  src={`${import.meta.env.VITE_URL_PATH}/assets/images/main_banner1.png`}
                  className='banner_img'
                />
              </a>
            </div>
            <div className='banner'>
              <a href=''>
                <img
                  alt='banner'
                  src={`${import.meta.env.VITE_URL_PATH}/assets/images/main_banner2.png`}
                  className='banner_img'
                />
              </a>
            </div>
          </div>
        </article>
      </section>
      <section className='main-bottom-sec'>
        {isLeftVisible && (
          <div className='main-bottom-left'>
            <article className='main_bottom1'>
              <div className='sec_header mb-15px'>
                <h3 className='title'>현재 대기자</h3>
                <div className='sec_header_right'>
                  <button className='set_btn'>문진표 설정</button>
                  <span className='count_text'>
                    총&nbsp;<span className='point'>10</span>명
                  </span>
                </div>
              </div>
              <div className='my_table_wrap'>
                <table className='my_table'>
                  <colgroup>
                    <col style={{ width: '40px' }} />
                    <col style={{ width: '35px' }} />
                    <col style={{ width: '65px' }} />
                    <col style={{ width: '40px' }} />
                    <col style={{ width: '105px' }} />
                    <col style={{ width: '50px' }} />
                    <col />
                  </colgroup>
                  <thead>
                    <tr>
                      <th>No</th>
                      <th>학교</th>
                      <th
                        className={`sort sort_${sortStates.grade}`}
                        onClick={() => toggleSort('grade')}
                      >
                        <span>학년/반</span>
                      </th>
                      <th>번호</th>
                      <th
                        className={`sort sort_${sortStates.name}`}
                        onClick={() => toggleSort('name')}
                      >
                        <span>이름/성별</span>
                      </th>
                      <th>문진표</th>
                      <th>진행</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>1</td>
                      <td>초</td>
                      <td>1-1</td>
                      <td>1</td>
                      <td>
                        <div className='flex_row_center'>
                          <span className='mark1' />
                          김동휘/남
                        </div>
                      </td>
                      <td>
                        <button className='main_table_btn color3'>
                          문진표
                        </button>
                      </td>
                      <td>
                        <button className='main_table_btn color1'>진료</button>
                      </td>
                    </tr>
                    <tr>
                      <td>2</td>
                      <td>중</td>
                      <td>1-1</td>
                      <td>26</td>
                      <td>
                        <div className='flex_row_center'>
                          <span className='mark2' />
                          김동휘/남
                        </div>
                      </td>
                      <td>
                        <button className='main_table_btn color3'>
                          문진표
                        </button>
                      </td>
                      <td>
                        <button className='main_table_btn color3'>진료</button>
                      </td>
                    </tr>
                    <tr>
                      <td>3</td>
                      <td>고</td>
                      <td>1-1</td>
                      <td>26</td>
                      <td>
                        <div className='flex_row_center'>
                          <span className='mark3' />
                          김동휘.../남
                        </div>
                      </td>
                      <td>
                        <button className='main_table_btn color3'>
                          문진표
                        </button>
                      </td>
                      <td>
                        <button className='main_table_btn color3'>진료</button>
                      </td>
                    </tr>
                    <tr>
                      <td>4</td>
                      <td>고</td>
                      <td>1-1</td>
                      <td>2</td>
                      <td>
                        <div className=''>
                          <span className='' />
                          김동휘/ 남
                        </div>
                      </td>
                      <td>
                        <button className='main_table_btn color3'>
                          문진표
                        </button>
                      </td>
                      <td>
                        <button className='main_table_btn color3'>진료</button>
                      </td>
                    </tr>
                    <tr>
                      <td>5</td>
                      <td>고</td>
                      <td>1-1</td>
                      <td>2</td>
                      <td>
                        <div className=''>
                          <span className='' />
                          김동휘/ 남
                        </div>
                      </td>
                      <td>
                        <button className='main_table_btn color3'>
                          문진표
                        </button>
                      </td>
                      <td>
                        <button className='main_table_btn color3'>진료</button>
                      </td>
                    </tr>
                    <tr>
                      <td>6</td>
                      <td>고</td>
                      <td>1-1</td>
                      <td>2</td>
                      <td>
                        <div className=''>
                          <span className='' />
                          김동휘/ 남
                        </div>
                      </td>
                      <td>
                        <button className='main_table_btn color3'>
                          문진표
                        </button>
                      </td>
                      <td>
                        <button className='main_table_btn color3'>진료</button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </article>
            <article className='main_bottom2'>
              <Tabs defaultActiveKey='일일집계' className='my_table_tabs'>
                <Tab eventKey='일일집계' title='일일집계'>
                  <div className='tab_chart_wrap'>
                    {/* 차트 레이아웃 수정 필요 */}
                    <PieChartPublish />
                  </div>
                </Tab>
                <Tab eventKey='서식생성' title='서식생성'>
                  <div className='table_wrap'>
                    <table className='my_table tab_table'>
                      <colgroup>
                        <col style={{ width: 'auto' }} />
                        <col style={{ width: '100px' }} />
                      </colgroup>
                      <tbody>
                        <tr>
                          <td className='td_no_wrap'>
                            (마약,백일해 간단 추가) 여름방학 계획표를
                            작성하겠습니다. 여름방학 계획표를 작성하겠습니다.
                            여름방학 계획표를 작성하겠습니다.
                          </td>
                          <td>2024.08.07</td>
                        </tr>
                        <tr>
                          <td className='td_no_wrap'>
                            (마약,백일해 간단 추가) 여름방학 계획표를
                            작성하겠습니다.
                          </td>
                          <td>2024.08.07</td>
                        </tr>
                        <tr>
                          <td className='td_no_wrap'>
                            (마약,백일해 간단 추가) 여름방학 계획표를
                            작성하겠습니다.
                          </td>
                          <td>2024.08.07</td>
                        </tr>
                        <tr>
                          <td className='td_no_wrap'>
                            (마약,백일해 간단 추가) 여름방학 계획표를
                            작성하겠습니다.
                          </td>
                          <td>2024.08.07</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className='contents_bottom_wrap'>
                    <TotalBtnPublish
                      className='color1 w-110px h-38px f-500'
                      btnText='서식 만들기'
                    />
                  </div>
                </Tab>
                <Tab eventKey='공지사항' title='공지사항'>
                  <div className='table_wrap notices_wrap'>
                    <table className='my_table tab_table'>
                      <colgroup>
                        <col style={{ width: 'auto' }} />
                        <col style={{ width: '100px' }} />
                      </colgroup>
                      <tbody>
                        <tr>
                          <td className='td_no_wrap'>
                            (마약,백일해 간단 추가) 여름방학 계획표를
                            작성하겠습니다. 여름방학 계획표를 작성하겠습니다.
                            여름방학 계획표를 작성하겠습니다.
                          </td>
                          <td>2024.08.07</td>
                        </tr>
                        <tr>
                          <td className='td_no_wrap'>
                            (마약,백일해 간단 추가) 여름방학 계획표를
                            작성하겠습니다.
                          </td>
                          <td>2024.08.07</td>
                        </tr>
                        <tr>
                          <td className='td_no_wrap'>
                            (마약,백일해 간단 추가) 여름방학 계획표를
                            작성하겠습니다.
                          </td>
                          <td>2024.08.07</td>
                        </tr>
                        <tr>
                          <td className='td_no_wrap'>
                            (마약,백일해 간단 추가) 여름방학 계획표를
                            작성하겠습니다.
                          </td>
                          <td>2024.08.07</td>
                        </tr>
                        <tr>
                          <td className='td_no_wrap'>
                            (마약,백일해 간단 추가) 여름방학 계획표를
                            작성하겠습니다.
                          </td>
                          <td>2024.08.07</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </Tab>
              </Tabs>
              <button className='all_contents_btn'>전체보기</button>
            </article>
          </div>
        )}
        <div className='main_bottom3'>
          <button
            className={`bottom3_collapse ${isLeftVisible ? '' : 'collapse-close'}`}
            onClick={toggleLeftVisibility}
          />
          <Tabs defaultActiveKey='유치원' className='my_main_tabs'>
            <Tab eventKey='유치원' title='유치원'>
              <div className='sec_header mb-13px'>
                <h3 className='title'>처치 및 처방</h3>
                <div className='sec_header_right'>
                  <div className='font_size_btns'>
                    <span>글자크기</span>
                    <button>+</button>
                    <button>-</button>
                  </div>
                  <button className='excel'>엑셀 다운로드</button>
                  <button className='line'>인쇄</button>
                  <div className='auto_save'>자동저장중</div>
                </div>
              </div>
              <div className='my_table_wrap'>
                <table className='my_table basic_table even'>
                  <colgroup>
                    <col style={{ width: '50px' }} />
                    <col style={{ width: '35px' }} />
                    <col style={{ width: '75px' }} />
                    <col style={{ width: '105px' }} />
                    <col style={{ width: '40px' }} />
                    <col style={{ width: '40%' }} />
                    <col style={{ width: '60%' }} />
                    <col style={{ width: '50px' }} />
                    <col style={{ width: '60px' }} />
                    <col style={{ width: '60px' }} />
                    <col style={{ width: '60px' }} />
                    <col style={{ width: '40px' }} />
                    <col style={{ width: '60px' }} />
                  </colgroup>
                  <thead>
                    <tr>
                      <th>
                        <input type='checkbox' className='my_checkbox' />
                      </th>
                      <th
                        className={`sort sort_${sortStates.no}`}
                        onClick={() => toggleSort('no')}
                      >
                        <span>No</span>
                      </th>
                      <th
                        className={`sort sort_${sortStates.grade}`}
                        onClick={() => toggleSort('grade')}
                      >
                        <span>학년/반</span>
                      </th>
                      <th
                        className={`sort sort_${sortStates.name}`}
                        onClick={() => toggleSort('name')}
                      >
                        <span>이름/성별</span>
                      </th>
                      <th>이력</th>
                      <th>증상</th>
                      <th>처치 및 처방</th>
                      <th>
                        AI
                        <br />
                        처방
                      </th>
                      <th>
                        맞춤처방
                        <br />
                        <div className='explain_icon mt-2px' />
                      </th>
                      <th>
                        입실
                        <br />
                        <ToggleSwitchPublish className='mt-2px' />
                      </th>
                      <th>
                        퇴실
                        <br />
                        <ToggleSwitchPublish className='mt-2px' />
                      </th>
                      <th>
                        사진
                        <br />
                        첨부
                      </th>
                      <th>
                        처치자
                        <br />
                        <div className='explain_icon mt-2px' />
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <input type='checkbox' className='my_checkbox' />
                      </td>
                      <td>1</td>
                      <td>1-1</td>
                      <td>
                        <div className='flex_row_center'>
                          <span className='mark1' />
                          김동휘/남
                        </div>
                      </td>
                      <td>
                        <button className='btn_icon'>
                          <img
                            alt='icon'
                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/table-history-icon.svg`}
                          />
                        </button>
                      </td>
                      <td className='t-left'>
                        <div className='flex_row_center_wrap g-5_0px'>
                          <button className='write_btn mr-8px' />
                          <span className='add_text'>
                            빈혈의심
                            <button className='delete_icon' />
                          </span>
                          <span className='add_text'>
                            저림증상
                            <button className='delete_icon' />
                          </span>
                        </div>
                      </td>
                      <td className='t-left'>
                        <div className='flex_row_center_wrap g-5_0px'>
                          <span className='add_text'>
                            보건지도
                            <button className='delete_icon' />
                          </span>
                          <span className='add_text'>
                            침상안정
                            <button className='delete_icon' />
                          </span>
                        </div>
                      </td>
                      <td>
                        <button className='btn_icon'>
                          <img
                            alt='icon'
                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/ai-icon-active.svg`}
                          />
                        </button>
                      </td>
                      <td>
                        <button className='btn_icon'>
                          <img
                            alt='icon'
                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/recipe-icon-active.svg`}
                          />
                        </button>
                      </td>
                      <td>10:11</td>
                      <td>-</td>
                      <td>
                        <button className='btn_icon'>
                          <img
                            alt='icon'
                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/photo-icon-active.svg`}
                          />
                        </button>
                      </td>
                      <td>천*방</td>
                    </tr>
                    <tr className='active'>
                      <td>
                        <input type='checkbox' className='my_checkbox' />
                      </td>
                      <td>2</td>
                      <td>1-1</td>
                      <td>
                        <div className='flex_row_center'>
                          <span className='mark2' />
                          김동휘/남
                        </div>
                      </td>
                      <td>
                        <button className='btn_icon'>
                          <img
                            alt='icon'
                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/table-history-icon.svg`}
                          />
                        </button>
                      </td>
                      <td className='t-left'>
                        <div className='flex_row_center_wrap g-5_0px'>
                          <button className='write_btn mr-8px' />
                          <span className='add_text'>
                            빈혈의심
                            <button className='delete_icon' />
                          </span>
                          <span className='add_text'>
                            저림증상
                            <button className='delete_icon' />
                          </span>
                        </div>
                      </td>
                      <td className='t-left'>
                        <div className='flex_row_center_wrap g-5_0px'>
                          <span className='add_text'>
                            타이네롤
                            <button className='delete_icon' />
                            <button className='pill_icon' />
                          </span>
                          <span className='add_text'>
                            침상안정
                            <button className='delete_icon' />
                          </span>
                        </div>
                      </td>
                      <td>
                        <button className='btn_icon'>
                          <img
                            alt='icon'
                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/ai-icon-default.svg`}
                          />
                        </button>
                      </td>
                      <td>
                        <button className='btn_icon'>
                          <img
                            alt='icon'
                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/recipe-icon-default.svg`}
                          />
                        </button>
                      </td>
                      <td>10:11</td>
                      <td>-</td>
                      <td>
                        <button className='btn_icon'>
                          <img
                            alt='icon'
                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/photo-icon-default.svg`}
                          />
                        </button>
                      </td>
                      <td>천*방</td>
                    </tr>
                    <tr>
                      <td>
                        <input type='checkbox' className='my_checkbox' />
                      </td>
                      <td>3</td>
                      <td>1-1</td>
                      <td>
                        <div className='flex_row_center'>
                          <span className='mark3' />
                          최연서.../여
                        </div>
                      </td>
                      <td>
                        <button className='btn_icon'>
                          <img
                            alt='icon'
                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/table-history-icon.svg`}
                          />
                        </button>
                      </td>
                      <td className='t-left'>
                        <div className='flex_row_center_wrap g-5_0px'>
                          <button className='write_btn mr-8px' />
                          <span className='add_text'>
                            빈혈의심
                            <button className='delete_icon' />
                          </span>
                          <span className='add_text'>
                            저림증상
                            <button className='delete_icon' />
                          </span>
                        </div>
                      </td>
                      <td className='t-left'>
                        <div className='flex_row_center_wrap g-5_0px'>
                          <span className='add_text'>
                            보건지도
                            <button className='delete_icon' />
                          </span>
                          <span className='add_text'>
                            침상안정
                            <button className='delete_icon' />
                          </span>
                        </div>
                      </td>
                      <td>
                        <button className='btn_icon'>
                          <img
                            alt='icon'
                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/ai-icon-default.svg`}
                          />
                        </button>
                      </td>
                      <td>
                        <button className='btn_icon'>
                          <img
                            alt='icon'
                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/recipe-icon-default.svg`}
                          />
                        </button>
                      </td>
                      <td>10:11</td>
                      <td>-</td>
                      <td>
                        <button className='btn_icon'>
                          <img
                            alt='icon'
                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/photo-icon-default.svg`}
                          />
                        </button>
                      </td>
                      <td>천*방</td>
                    </tr>

                    {[4, 5, 6, 7, 8, 9, 10, 11, 12].map((item) => (
                      <tr>
                        <td>
                          <input type='checkbox' className='my_checkbox' />
                        </td>
                        <td>{item}</td>
                        <td>1-1</td>
                        <td>
                          <div className=''>
                            <span className='' />
                            최연서/여
                          </div>
                        </td>
                        <td>
                          <button className='btn_icon'>
                            <img
                              alt='icon'
                              src={`${import.meta.env.VITE_URL_PATH}/assets/icons/table-history-icon.svg`}
                            />
                          </button>
                        </td>
                        <td className='t-left'>
                          <div className='flex_row_center_wrap'>
                            <span className='add_text'>
                              빈혈의심
                              <button className='delete_icon' />
                            </span>
                            <span className='add_text'>
                              저림증상
                              <button className='delete_icon' />
                            </span>
                          </div>
                        </td>
                        <td className='t-left'>
                          <div className='flex_row_center_wrap'>
                            <span className='add_text'>
                              보건지도
                              <button className='delete_icon' />
                            </span>
                            <span className='add_text'>
                              침상안정
                              <button className='delete_icon' />
                            </span>
                          </div>
                        </td>
                        <td>
                          <button className='btn_icon'>
                            <img
                              alt='icon'
                              src={`${import.meta.env.VITE_URL_PATH}/assets/icons/ai-icon-default.svg`}
                            />
                          </button>
                        </td>
                        <td>
                          <button className='btn_icon'>
                            <img
                              alt='icon'
                              src={`${import.meta.env.VITE_URL_PATH}/assets/icons/recipe-icon-default.svg`}
                            />
                          </button>
                        </td>
                        <td>10:11</td>
                        <td>-</td>
                        <td>
                          <button className='btn_icon'>
                            <img
                              alt='icon'
                              src={`${import.meta.env.VITE_URL_PATH}/assets/icons/photo-icon-default.svg`}
                            />
                          </button>
                        </td>
                        <td>천*방</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {/* <div className='table_row_add_sec'>
                <span>
                  하단에
                  <div className='add_btns_wrap'>
                    <button>-</button>
                    <input type='text' defaultValue={1} />
                    <button>+</button>
                  </div>
                  개씩 행을 추가합니다.
                </span>
                <button className='color1'>+ 추가</button>
              </div> */}
              <div className='contents_bottom_wrap'>
                <TotalBtnPublish
                  btnText='선택 삭제'
                  className='line2 w-92px h-38px'
                />
                <div className='bottom_right_wrap'>
                  <TotalBtnPublish
                    btnText='일지 복사'
                    className='line2 w-92px h-38px'
                  />
                  <TotalBtnPublish
                    btnText='실행 취소'
                    className='line2 w-92px h-38px'
                  />
                  <TotalBtnPublish
                    btnText='학생추가'
                    className='color1 h-38px'
                  />
                </div>
              </div>
            </Tab>
            <Tab eventKey='초등학교' title='초등학교'></Tab>
            <Tab eventKey='중학교' title='중학교'></Tab>
            <Tab eventKey='고등학교' title='고등학교'></Tab>
          </Tabs>
        </div>
      </section>
    </main>
  );
};

export default MainPublish1;

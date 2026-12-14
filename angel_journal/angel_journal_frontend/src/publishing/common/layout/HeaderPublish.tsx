import React, { useRef, useState } from 'react';
import Select from 'react-select';

const HeaderPublish = () => {
  const [isSubMenuVisible, setIsSubMenuVisible] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  const handleMouseEnter = () => {
    // 150ms 후에 서브메뉴 표시
    timeoutRef.current = setTimeout(() => {
      setIsSubMenuVisible(true);
    }, 150) as unknown as number;
  };

  const handleMouseLeave = () => {
    // 마우스가 떠나면 타이머 취소하고 서브메뉴 숨김
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setIsSubMenuVisible(false);
  };

  return (
    <header className='header_wrap'>
      <nav>
        <h1>
          <a href=''>
            <img
              alt='logo'
              src={`${import.meta.env.VITE_URL_PATH}/assets/icons/header_logo.svg`}
              className='intro_logo_img'
            />
          </a>
        </h1>
        <div
          className='menu_wrap'
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <ul className='header_menu_list'>
            <li className='main-menu active'>
              <a href=''>메뉴</a>
              <ul className={`sub-menu ${isSubMenuVisible ? 'visible' : ''}`}>
                <li className='active'>
                  <a href=''>내 정보 확인</a>
                </li>
                <li>
                  <a href=''>일지 사용 현황</a>
                </li>
                <li>
                  <a href=''>환경 설정</a>
                </li>
              </ul>
            </li>
            <li className='main-menu'>
              <a href=''>기본자료</a>
              <ul className={`sub-menu ${isSubMenuVisible ? 'visible' : ''}`}>
                <li>
                  <a href=''>학생/요보호자 등록</a>
                </li>
                <li>
                  <a href=''>교직원 등록 및 현황</a>
                </li>
                <li>
                  <a href=''>맞춤처방관리</a>
                </li>
                <li>
                  <a href=''>병명등록 </a>
                </li>
              </ul>
            </li>
            <li className='main-menu'>
              <a href=''>약품관리</a>
              <ul className={`sub-menu ${isSubMenuVisible ? 'visible' : ''}`}>
                <li>
                  <a href=''>약품등록</a>
                </li>
                <li>
                  <a href=''>약품 현황 및 재고</a>
                </li>
              </ul>
            </li>
            <li className='main-menu'>
              <a href=''>요보호/특수 관리</a>
              <ul className={`sub-menu ${isSubMenuVisible ? 'visible' : ''}`}>
                <li>
                  <a href=''>보건실 이용현황</a>
                </li>
              </ul>
            </li>
            <li className='main-menu'>
              <a href=''>이용현황</a>
              <ul className={`sub-menu ${isSubMenuVisible ? 'visible' : ''}`}>
                <li>
                  <a href=''>다빈도 이용학생 현황</a>
                </li>
                <li>
                  <a href=''>보건실 이용현황</a>
                </li>
                <li>
                  <a href=''>학생 병원이송 현황</a>
                </li>
                <li>
                  <a href=''>학생 건강상담 현황</a>
                </li>
                <li>
                  <a href=''>교직원 보건실 이용현황</a>
                </li>
              </ul>
            </li>
            <li className='main-menu'>
              <a href=''>검색/집계</a>
              <ul className={`sub-menu ${isSubMenuVisible ? 'visible' : ''}`}>
                <li>
                  <a href=''>전체 계통 집계</a>
                </li>
                <li>
                  <a href=''>학년도, 반, 월 집계</a>
                </li>
                <li>
                  <a href=''>학생 병원이송 집계</a>
                </li>
                <li>
                  <a href=''>학생 건강상담 집계</a>
                </li>
                <li>
                  <a href=''>질환(병명)별 집계</a>
                </li>
                <li>
                  <a href=''>행사검색</a>
                </li>
                <li>
                  <a href=''>대기자 전체 명단</a>
                </li>
              </ul>
            </li>
            <li className='main-menu'>
              <a href=''>커뮤니티</a>
              <ul className={`sub-menu ${isSubMenuVisible ? 'visible' : ''}`}>
                <li>
                  <a href=''>공지사항</a>
                </li>
                <li>
                  <a href=''>Q&A</a>
                </li>
              </ul>
            </li>
            <li className='main-menu'>
              <a href=''>관리자페이지</a>
              <ul className={`sub-menu ${isSubMenuVisible ? 'visible' : ''}`}>
                <li>
                  <a href=''>지역별 보건실 이용현황</a>
                </li>
                <li>
                  <a href=''>전국 약품별 이용현황</a>
                </li>
                <li>
                  <a href=''>다빈도 약품 사용현황</a>
                </li>
                <li>
                  <a href=''>접속자 집계(ID별)</a>
                </li>
                <li>
                  <a href=''>기간별 병명 누적집계</a>
                </li>
                <li>
                  <a href=''>기간별 처치 누적집계</a>
                </li>
                <li>
                  <a href=''>회원정보 관리</a>
                </li>
                <li>
                  <a href=''>배너 관리</a>
                </li>
                <li>
                  <a href=''>말풍선 관리</a>
                </li>
                <li>
                  <a href=''>의약품 등록 요청 관리</a>
                </li>
              </ul>
            </li>
          </ul>
          <div
            className={`submenu_background publish ${isSubMenuVisible ? 'visible' : ''}`}
          ></div>
        </div>

        {/* <div className="sub_menu_wrap"> </div> */}
        <Select
          classNamePrefix='header_select'
          className=''
          isClearable={false}
          isSearchable={false}
          components={{
            DropdownIndicator: ({ selectProps }) => (
              <svg
                width='18'
                height='18'
                viewBox='0 0 18 18'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'
                style={{ width: '18px', marginRight: '13px' }}
              >
                <path
                  d='M14.5 6.53711L9 12.0371L3.5 6.53711'
                  stroke='#ffff'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </svg>
            ),
            IndicatorSeparator: () => null,
          }}
          options={[
            {
              value: '한국디지털미디어고등학교',
              label: '한국디지털미디어고등학교',
            },
            { value: '선택1', label: '선택1' },
            { value: '선택2', label: '선택2' },
          ]}
          noOptionsMessage={() => ''}
          placeholder='한국디지털미디어고등학교'
        />
        <div className='right-header-wrap'>
          <div className='user_name'>천*방님</div>
          <button className='logout'>로그아웃</button>
        </div>
      </nav>
      {/* <div className="submenu_background"></div> */}
    </header>
  );
};

export default HeaderPublish;

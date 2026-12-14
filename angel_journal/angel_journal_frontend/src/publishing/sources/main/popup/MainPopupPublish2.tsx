import React, { useState } from 'react';
import MainPublish1 from '../MainPublish1';
import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';

const MainPopupPublish2 = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };
  return (
    <>
      <div
        className='popup_wrap ver2'
        style={{ position: 'absolute', left: '25%', top: '10%' }}
      >
        <header className='popup_header'>
          <div className='flex_row'>
            <h3 className='mt-5px'>보건이용기록</h3>
            <div className='wrap_bg_card w-474px mr-10px me-30px'>
              <div className='flex_row'>
                <span>
                  학년/반<span className='point'>1학년 1반</span>
                </span>
                <span>
                  번호<span className='point'>20번</span>
                </span>
                <span className='flex_row_center'>
                  이름
                  <span className='point flex_row_center'>
                    <span className='mark1' />
                    김동휘
                  </span>
                </span>
                <span>
                  성별<span className='point'>남성</span>
                </span>
              </div>
            </div>
            <TotalBtnPublish
              btnText='건강상태'
              className='line w-115px h-46px mr-40px detail_icon'
            />
            <TotalBtnPublish
              btnText='엑셀 다운로드'
              className='excel w-123px h-46px mr-8px'
            />
            <TotalBtnPublish btnText='인쇄' className='line w-92px h-46px' />
          </div>

          <button className='popup_closed'>
            <img
              alt='closed icon'
              src={`${import.meta.env.VITE_URL_PATH}/assets/icons/popup_closed-icon.svg`}
              className=''
            />
          </button>
        </header>
        <main className='popup_body'>
          <div className='flex_end'>
            <button onClick={toggleExpand}>
              {isExpanded ? '접기' : '펼치기'}
            </button>
          </div>
          <div className='my_table_wrap popup_table'>
            <table className='my_table basic_table'>
              <colgroup>
                <col style={{ width: '60px' }} />
                <col style={{ width: '160px' }} />
                <col style={{ width: '40%' }} />
                <col style={{ width: '60%' }} />
                <col style={{ width: '45px' }} />
                <col style={{ width: '45px' }} />
                <col style={{ width: '45px' }} />
                <col style={{ width: '45px' }} />
                <col style={{ width: '80px' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>No.</th>
                  <th>일시</th>
                  <th>증상</th>
                  <th>처치 및 처방</th>
                  <th>처방</th>
                  <th>사진</th>
                  <th>입실증</th>
                  <th>쪽지</th>
                  <th>처치자</th>
                </tr>
              </thead>
              <tbody
                style={{ display: isExpanded ? 'table-row-group' : 'none' }}
              >
                <tr>
                  <td>5</td>
                  <td>
                    <span>
                      <b>2024.05.02</b> 10:18
                    </span>
                  </td>
                  <td className='t-left'>빈혈의심</td>
                  <td className='t-left'>
                    V/S 측정, 병원이송, 부목, 1회용 밴드
                  </td>
                  <td>
                    <button className='btn_icon'>
                      <img
                        alt='icon'
                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/recipe-icon-active.svg`}
                      />
                    </button>
                  </td>
                  <td>
                    <button className='btn_icon'>
                      <img
                        alt='icon'
                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/photo-icon-active.svg`}
                      />
                    </button>
                  </td>
                  <td>
                    <button className='btn_icon'>
                      <img
                        alt='icon'
                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/admission-icon-active.svg`}
                      />
                    </button>
                  </td>
                  <td>
                    <button className='btn_icon'>
                      <img
                        alt='icon'
                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/msg-icon-active.svg`}
                      />
                    </button>
                  </td>
                  <td>홍*동</td>
                </tr>

                {[4, 3, 2, 1, 0].map((item) => (
                  <tr>
                    <td>{item}</td>
                    <td>
                      <span>
                        <b>2024.05.02</b> 10:18
                      </span>
                    </td>
                    <td className='t-left'>빈혈의심</td>
                    <td className='t-left'>
                      V/S 측정, 병원이송, 부목, 1회용 밴드
                    </td>
                    <td>
                      <button className='btn_icon'>
                        <img
                          alt='icon'
                          src={`${import.meta.env.VITE_URL_PATH}/assets/icons/recipe-icon-default.svg`}
                        />
                      </button>
                    </td>
                    <td>
                      <button className='btn_icon'>
                        <img
                          alt='icon'
                          src={`${import.meta.env.VITE_URL_PATH}/assets/icons/photo-icon-default.svg`}
                        />
                      </button>
                    </td>
                    <td>
                      <button className='btn_icon'>
                        <img
                          alt='icon'
                          src={`${import.meta.env.VITE_URL_PATH}/assets/icons/admission-icon-default.svg`}
                        />
                      </button>
                    </td>
                    <td>
                      <button className='btn_icon'>
                        <img
                          alt='icon'
                          src={`${import.meta.env.VITE_URL_PATH}/assets/icons/msg-icon-default.svg`}
                        />
                      </button>
                    </td>
                    <td>홍*동</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>
      <MainPublish1 />
    </>
  );
};

export default MainPopupPublish2;

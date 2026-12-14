import React from 'react';
import PageLocalNavPublish from '../../common/components/navigation/PageLocalNavPublish';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';

const AdminManagePublish2 = () => {
  return (
    <>
      <div className='common_page_wrap2'>
        <PageLocalNavPublish menu1='관리자페이지' menu2='배너 관리' />
        <section className='filter_wrap'>
          <div className='filter_contents'>
            <span className='filter_text'>사용 배너</span>
            <div className='radio_wrap'>
              <div className='radio_group'>
                <input type='radio' id='op1' name='options1' />
                <label htmlFor='op1'>1단 배너</label>
              </div>
              <div className='radio_group'>
                <input type='radio' id='op2' name='options1' />
                <label htmlFor='op2'>2단 배너</label>
              </div>
            </div>
          </div>
        </section>

        <section className='page_contents_wrap'>
          <h3 className='title mb-25px'>배너 목록</h3>
          <div className='my_table_wrap mb-25px'>
            <table className='my_table basic_table pd-0'>
              <colgroup>
                <col style={{ width: '80px' }} />
                <col style={{ width: '8.29%' }} />
                <col style={{ width: '400px' }} />
                <col style={{ width: '24.86%' }} />
                <col />
                <col style={{ width: '6.63%' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>
                    <input type='checkbox' className='my_checkbox' />
                  </th>
                  <th>배너</th>
                  <th>이미지</th>
                  <th>첨부</th>
                  <th>링크주소</th>
                  <th>사용상태</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <input type='checkbox' className='my_checkbox' />
                  </td>
                  <td>1단 배너</td>
                  <td className='pd-20px'>
                    <img
                      alt='banner'
                      src={`${import.meta.env.VITE_URL_PATH}/assets/images/main_banner3.png`}
                      className='banner_img'
                    />
                  </td>
                  <td className='pd-14px'>
                    <div className='flex_row_between_center'>
                      <div className='flex_row_center'>
                        <span className='pointer'>banner1.jpg</span>
                        <button className='delete_icon2 me-10px' />
                      </div>
                      <TotalBtnPublish
                        btnText='파일첨부'
                        className='color2 w-92px h-44px'
                      />
                    </div>
                  </td>
                  <td className='t-left pe-12px'>
                    <a href='' target='_blank'>
                      <span className='flex_row_center'>
                        www.1004bang.net/bbs/board.php?bo_table=1004_drug2
                        <button className='link_icon'></button>
                      </span>
                    </a>
                  </td>
                  <td className='t-red'>미사용</td>
                </tr>
                <tr>
                  <td rowSpan={2}>
                    <input type='checkbox' className='my_checkbox' />
                  </td>
                  <td rowSpan={2}>2단 배너</td>
                  <td className='pd-20px'>
                    <img
                      alt='banner'
                      src={`${import.meta.env.VITE_URL_PATH}/assets/images/main_banner1.png`}
                      className='banner_img'
                    />
                  </td>
                  <td className='pd-14px'>
                    <div className='flex_row_between_center'>
                      <div className='flex_row_center'>
                        <span className='pointer'>banner2.jpg</span>
                        <button className='delete_icon2 me-10px' />
                      </div>
                      <TotalBtnPublish
                        btnText='파일첨부'
                        className='color2 w-92px h-44px'
                      />
                    </div>
                  </td>
                  <td className='t-left pe-12px'>
                    <a href='' target='_blank'>
                      <span className='flex_row_center'>
                        www.1004bang.net/bbs/board.php?bo_table=1004_drug2
                        <button className='link_icon'></button>
                      </span>
                    </a>
                  </td>
                  <td className='t-green' rowSpan={2}>
                    사용중
                  </td>
                </tr>
                <tr>
                  <td className='pd-20px'>
                    <img
                      alt='banner'
                      src={`${import.meta.env.VITE_URL_PATH}/assets/images/main_banner2.png`}
                      className='banner_img'
                    />
                  </td>
                  <td className='pd-14px'>
                    <div className='flex_row_between_center'>
                      <div className='flex_row_center'>
                        <span className='pointer'>banner3.jpg</span>
                        <button className='delete_icon2 me-10px' />
                      </div>
                      <TotalBtnPublish
                        btnText='파일첨부'
                        className='color2 w-92px h-44px'
                      />
                    </div>
                  </td>
                  <td className='t-left pe-12px br'>
                    <a href='' target='_blank'>
                      <span className='flex_row_center'>
                        www.1004bang.net/bbs/board.php?bo_table=1004_drug2
                        <button className='link_icon'></button>
                      </span>
                    </a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className='flex_end'>
            <TotalBtnPublish btnText='저장' className='color1 w-95px h-46px' />
          </div>
        </section>
      </div>
    </>
  );
};

export default AdminManagePublish2;

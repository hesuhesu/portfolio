import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import BasicModalPublish from '../../common/components/modal/BasicModalPublish';

const BannerPublish3 = () => {
  return (
    <>
      <BasicModalPublish
        className='alert_modal'
        modalTitle='확인'
        modalText='배너를 수정하시겠습니까?'
        showOneBtn={false}
        showTwoBtns
      />

      <h3 className='title'>배너 관리</h3>
      <section className='main_contents mb-20px'>
        <h5 className='sub_title'>목록</h5>
        <table className='my_table mb-20px'>
          <colgroup>
            <col style={{ width: '7.4%' }} />
            <col style={{ width: '25.5%' }} />
            <col style={{ width: '16%' }} />
            <col />
            <col style={{ width: '7.4%' }} />
            <col style={{ width: '100px' }} />
            <col style={{ width: '100px' }} />
          </colgroup>
          <thead>
            <tr>
              <th>등록 순위</th>
              <th>이미지</th>
              <th>첨부</th>
              <th>배너 연결 주소</th>
              <th>사용 여부</th>
              <th>수정</th>
              <th>삭제</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>
                <img
                  alt='banner'
                  src={`${import.meta.env.VITE_URL_PATH}/assets/images/banner1.png`}
                  className='banner_manage_img'
                />
              </td>
              <td>
                <div className='board_file_wrap'>
                  <a className='board_file'>
                    <span>banner1.png</span>
                  </a>
                </div>
              </td>
              <td className='t-left'>
                <a
                  href='https://www.straumann.com/kr/ko/dental-professionals.html'
                  target='_blank'
                  className='underline'
                >
                  https://www.straumann.com/kr/ko/dental-professionals.html
                </a>
              </td>
              <td>사용</td>
              <td>
                <TotalBtnPublish
                  className='grey3 w-48px h-28px f-14px m-auto'
                  btnText='수정'
                />
              </td>
              <td>
                <TotalBtnPublish
                  className='grey1 w-48px h-28px f-14px m-auto'
                  btnText='삭제'
                />
              </td>
            </tr>
            <tr>
              <td>2</td>
              <td>
                <img
                  alt='banner'
                  src={`${import.meta.env.VITE_URL_PATH}/assets/images/banner2.png`}
                  className='banner_manage_img'
                />
              </td>
              <td>
                <div className='board_file_wrap'>
                  <a className='board_file'>
                    <span>banner2.png</span>
                  </a>
                </div>
              </td>
              <td className='t-left'>
                <a
                  href='https://shop.straumann.com/kr/ko_kr'
                  target='_blank'
                  className='underline'
                >
                  https://shop.straumann.com/kr/ko_kr
                </a>
              </td>
              <td>미사용</td>
              <td>
                <TotalBtnPublish
                  className='grey3 w-48px h-28px f-14px m-auto'
                  btnText='수정'
                />
              </td>
              <td>
                <TotalBtnPublish
                  className='grey1 w-48px h-28px f-14px m-auto'
                  btnText='삭제'
                />
              </td>
            </tr>
          </tbody>
        </table>
        <div className='flex_end'>
          <TotalBtnPublish className='black' btnText='+ 배너 등록' />
        </div>
      </section>

      <section className='main_contents'>
        <h5 className='sub_title'>배너 수정</h5>
        <table className='my_table col_table mb-20px'>
          <colgroup>
            <col style={{ width: '180px' }} />
            <col />
            <col style={{ width: '180px' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>이미지 첨부</th>
              <td>
                <div className='flex_row_center g-6px'>
                  <input
                    type='text'
                    className='my_input file'
                    placeholder='배너 이미지 파일을 첨부해 주세요.'
                    readOnly
                  />
                  <TotalBtnPublish
                    btnText='첨부파일'
                    className='color2 file w-70px h-34px'
                  />
                </div>
              </td>
              <th>사용 여부</th>
              <td>
                <div className='flex_row_center g-20px'>
                  <div className='radio_wrap'>
                    <input type='radio' name='radio' id='radio1' />
                    <label htmlFor='radio1' className='radio_label'>
                      사용
                    </label>
                  </div>
                  <div className='radio_wrap'>
                    <input type='radio' name='radio' id='radio2' />
                    <label htmlFor='radio2' className='radio_label'>
                      미사용
                    </label>
                  </div>
                </div>
              </td>
            </tr>
            <tr>
              <th>배너 연결 주소</th>
              <td colSpan={3}>
                <input
                  type='text'
                  className='my_input'
                  placeholder='배너 클릭 시 연결될 주소 URL을 작성해 주세요.'
                />
              </td>
            </tr>
          </tbody>
        </table>
        <div className='flex_end g-8px'>
          <TotalBtnPublish btnText='취소' className='grey1' />
          <TotalBtnPublish btnText='저장 ' className='color1' />
        </div>
      </section>
    </>
  );
};

export default BannerPublish3;

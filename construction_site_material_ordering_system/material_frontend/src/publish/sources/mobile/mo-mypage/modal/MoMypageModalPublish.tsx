import BasicModalPublish from '../../../../common/components/modal/BasicModalPublish';
import CommonModalPublish from '../../../../common/components/modal/CommonModalPublish';
import MobileMypagePublish from '../MobileMypagePublish';

const MoMypageModalPublish = () => {
  return (
    <>
      <CommonModalPublish
        title='현장 검색'
        modalClass='m_sm'
        children={
          <>
            <div className='sc_input_wrap mb-20px'>
              <input
                type='text'
                className='my_input search_input'
                placeholder='현장코드/현장명'
              />
              <button className='search-btn-icon' />
            </div>
            <h3 className='title mb-2px'>
              현장 목록
              <span className='point'>12</span>건
            </h3>
            <ul className='my_list_wrap ula'>
              {Array.from({ length: 16 }, (_, i) => (
                <li>
                  <p>현장명</p>
                  <div className='li_bottom_contents'>
                    <span>회사명</span>
                    <span>현장코드</span>
                  </div>
                </li>
              ))}
            </ul>
          </>
        }
      />

      <CommonModalPublish
        title='권한 선택'
        modalClass='m_sm pd16'
        children={
          <>
            <p className='t-center mod_p'>
              팀원은 자재요청만 가능해요!
              <br />
              지급이나 구매, 다양한 데이터를
              <br />
              취급한다면 관리자로 입장하세요!
            </p>
            <div className='login_btns_wrap'>
              <button className='login_btn color2 c'>
                <span>관리자로 입장</span>
              </button>
              <button className='login_btn color1 b'>
                <span>팀원으로 입장</span>
              </button>
            </div>
          </>
        }
      />

      <BasicModalPublish
        modalTitle='직무입력'
        modalText={
          <>
            <input
              type='text'
              className='my_input'
              placeholder='직무를 입력해주세요.(최대 8글자)'
            />
          </>
        }
        showOneBtn={false}
        showTwoBtns
      />

      <BasicModalPublish modalText={'입장 신청이 완료되었습니다.'} />

      <MobileMypagePublish />
    </>
  );
};

export default MoMypageModalPublish;

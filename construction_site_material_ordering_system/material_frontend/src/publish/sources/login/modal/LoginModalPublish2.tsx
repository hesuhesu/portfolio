import BasicModalPublish from '../../../common/components/modal/BasicModalPublish';
import CommonModalPublish from '../../../common/components/modal/CommonModalPublish';
import LoginPublish3 from '../LoginPublish3';

const LoginModalPublish2 = () => {
  return (
    <>
      {/* 로그인 - 현장선택 - 모달 */}
      <CommonModalPublish
        title='팀 검색'
        modalClass='m_sm'
        children={
          <>
            <div className='sc_input_wrap mb-20px'>
              <input
                type='text'
                className='my_input search_input'
                placeholder='팀코드/팀명'
              />
              <button className='search-btn-icon' />
            </div>
            <h3 className='title mb-2px'>
              팀 목록
              <span className='point'>12</span>건
            </h3>
            <ul className='my_list_wrap ulb'>
              {Array.from({ length: 16 }, (_, i) => (
                <li>
                  <p>AAA팀</p>
                  <div className='li_bottom_contents'>
                    <p>
                      비고내용 비고내용 비고내용 비고내용 비고내용비고내용
                      비고내용 비고내용 비고내용 비고내용 비고내용 비고내용
                      비고내용 비고내용 비고내용
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </>
        }
      />

      <BasicModalPublish modalText={'입장 신청이 완료되었습니다.'} />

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

      <LoginPublish3 />
    </>
  );
};

export default LoginModalPublish2;

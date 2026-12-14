import ModalBtnPublish from '../../../common/components/button/ModalBtnPublish';
import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';
import BasicModalPublish from '../../../common/components/modal/BasicModalPublish';
import CommonModalPublish from '../../../common/components/modal/CommonModalPublish';
import LoginPublish2 from '../LoginPublish2';

const LoginModalPublish1 = () => {
  return (
    <>
      {/* 로그인 - 회사선택 - 모달 */}

      {/* 개인정보 확인 모달 1215추가 */}
      <CommonModalPublish
        title='개인정보 확인'
        modalClass='m_sm'
        children={
          <>
            <input
              type='email'
              className='my_input mb-12px'
              placeholder='이메일을 확인해주세요.'
            />
            <input
              type='text'
              className='my_input mb-12px'
              placeholder='이름을 확인해주세요.'
            />
            <input
              type='text'
              className='my_input'
              placeholder='휴대폰 번호를 입력해주세요.'
            />
          </>
        }
        footer={<ModalBtnPublish btnText='확인' className='color1' />}
      />

      <BasicModalPublish modalText={'등록 신청이 완료되었습니다.'} />
      <CommonModalPublish
        title='회사등록 신청'
        modalClass='m_sm'
        children={
          <>
            <input
              type='text'
              className='my_input mb-12px'
              placeholder='회사명을 입력해주세요.'
            />
            <input
              type='text'
              className='my_input mb-12px'
              placeholder='대표자명을 입력해주세요.'
            />
            <input
              type='text'
              className='my_input mb-12px'
              placeholder='사업자등록번호를 입력해주세요.'
            />
            <input
              type='text'
              className='my_input'
              placeholder='담당자 E-Mail을 입력해주세요.'
            />
          </>
        }
        footer={
          <div className='flex_end g-6px'>
            <TotalBtnPublish btnText='취소' className='grey2' />
            <TotalBtnPublish btnText='신청' className='color1' />
          </div>
        }
      />
      <BasicModalPublish
        modalText={
          '현장을 생성하려면 회사등록이 필요합니다.\n등록을 신청하시겠습니까?'
        }
        showOneBtn={false}
        showTwoBtns
      />
      <BasicModalPublish modalText={'입장 신청이 완료되었습니다.'} />

      <LoginPublish2 />
    </>
  );
};

export default LoginModalPublish1;

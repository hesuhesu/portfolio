import { useEffect } from 'react';
import useGoToNavigation from '../../../../common/hooks/useGoToNavigation';
import { useModal } from '../../../../common/hooks/useModal';
import RegisterCompanyModal from './mod/RegisterCompanyModal';

const SelectedCompany = () => {
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const handleLogin = () =>
    goToNavigation('login/selected_worksite', {}, false);

  useEffect(() => {
    if (localStorage.getItem('material_accessToken')) {
      return;
    }
    handleModal({
      isOpen: true,
      contents: '회원가입이 필요한 서비스입니다.\n로그인 페이지로 이동합니다.',
      type: 'alert',
      closeAction: () => {
        goToNavigation('login', {}, true);
      },
    });
  }, []);

  const handleRegisterCompany = () => {
    handleModal({
      isOpen: true,
      contents:
        '현장을 생성하려면 회사등록이 필요합니다.\n 등록을 신청하시겠습니까?',
      type: 'select',
      callback: () => {
        handleModal({
          isOpen: true,
          className: 'm_sm',
          title: '회사등록 신청',
          contents: <RegisterCompanyModal />,
          type: '',
          depth: 2,
        });
      },
    });
  };

  return (
    <>
      <div className='step_sec'>
        <div className='step_wrap active'>
          <span>STEP</span>
          <b>1</b>
        </div>
        <div className='step_wrap'>
          <span>STEP</span>
          <b>2</b>
        </div>
        {/* <div className='step_wrap'>
          <span>STEP</span>
          <b>3</b>
        </div> */}
      </div>
      <h2>요청관리, 더이상 시간 뺏기지 마세요!</h2>
      <p>
        현장이 있다면 입장하기를,
        <br />
        없다면 생성하기를 눌러주세요!
      </p>
      <div className='btns_wrap'>
        <button className='login_btn line a' onClick={handleLogin}>
          <span>현장 입장하기</span>
        </button>
        <button className='login_btn color1 b' onClick={handleRegisterCompany}>
          <span>현장 생성하기</span>
        </button>
      </div>
    </>
  );
};

export default SelectedCompany;

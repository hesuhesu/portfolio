import { useLocation } from 'react-router-dom';
import TotalBtn from '../../../common/components/basic/TotalBtn';
import useGoToNavigation from '../../../common/hooks/useGoToNavigation';
import { useEffect } from 'react';
import { useModal } from '../../../common/hooks/useModal';

const FindIdResult = () => {
  const state = useLocation();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  useEffect(() => {
    if (state) {
      if (!state?.state?.id) {
        handleModal({
          isOpen: true,
          title: '확인',
          contents: '잘못된 접근입니다.\n 로그인 페이지로 이동합니다.',
          type: 'alert',
          closeAction: () => goToNavigation('login', {}, false),
        });
        return;
      }
    }
  }, [state]);

  const handleFindPw = () => goToNavigation('login/find_pw', {}, false);
  const handleLogin = () => goToNavigation('login', {}, false);

  return (
    <>
      <div className='intro_contents_wrap2'>
        <h2>아이디 찾기</h2>
        <p className='find_success_text'>
          회원님의 아이디는 아래와 같습니다.
          <br />
          비밀번호를 잊으셨다면,
          <br />
          비밀번호 찾기 버튼을 눌러 비밀번호를 찾아주세요.
        </p>
        <div className='find_result_wrap'>
          <span>{state?.state?.id}</span>
        </div>
        <div className='bottom_btns_wrap'>
          <TotalBtn
            className='line'
            btnText='비밀번호 찾기'
            onClick={handleFindPw}
          />
          <TotalBtn
            className='color1'
            btnText='로그인하기'
            onClick={handleLogin}
          />
        </div>
      </div>
    </>
  );
};

export default FindIdResult;

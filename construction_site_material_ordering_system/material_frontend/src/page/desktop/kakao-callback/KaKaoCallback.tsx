import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useModal } from '../../../common/hooks/useModal';
import { usePostKakaoCallback } from '../../../hooks/kakao/usePostKakaoCallback';
// import { usePostSignUpWithKakao } from '../../hooks/kakao/usePostSignUpWithKakao';
import useGoToNavigation from '../../../common/hooks/useGoToNavigation';
import SignUpModal from './mod/SignUpModal';

export default function KakaoCallback() {
  const [params] = useSearchParams();
  const code = params.get('code');

  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  const { mutate: postKakaoCallback } = usePostKakaoCallback();

  useEffect(() => {
    if (!code) return;
    postKakaoCallback(code, {
      onSuccess: (res) => {
        if (String(res?.data?.code) === 'E900002') {
          handleModal({
            isOpen: true,
            contents: '회원 정보가 없습니다.\n 회원가입 하시겠습니까?',
            type: 'select',
            callback: () => {
              // postSignUpWithKakao(res?.data?.result?.access_token);
              handleModal({
                isOpen: true,
                title: '개인정보 확인',
                className: 'm_sm',
                contents: (
                  <SignUpModal token={res?.data?.result?.access_token} />
                ),
                type: '',
                depth: 2,
                closeAction: () => {
                  goToNavigation('landing', {}, false);
                },
              });
            },
            cancelAction: () => {
              goToNavigation('landing', {}, false);
            },
          });
        }
      },
    });
  }, [code]);

  return (
    <div className='kakao-callback-container'>
      <div className='kakao-gradient-layer'></div>

      <div className='kakao-box mb-50px'>
        {/* <div className='kakao-spinner'></div> */}
        <p className='kakao-text mb-50px'>카카오 계정 연동 중입니다...</p>
      </div>
    </div>
  );
}

import { useForm } from 'react-hook-form';
import PwInputGroup from '../../../../common/components/basic/PwInputGroup';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import { useAtomValue } from 'jotai';
import { jwtInfo } from '../../../../common/state';
import { usePostAuthSignIn } from '../../../../hooks/auth/usePostAuthSignIn';
import { useModal } from '../../../../common/hooks/useModal';
import { useEffect, useState } from 'react';

const AuthPage = ({ setAuth }: { setAuth: (value: boolean) => void }) => {
  const jwt = useAtomValue(jwtInfo);
  const { handleModal } = useModal();

  const [showErrorText, setShowErrorText] = useState<string>('');

  const { mutate: postAuthSignIn } = usePostAuthSignIn(2);

  const { control, handleSubmit, reset } = useForm<{
    id: string;
    password: string;
  }>();

  useEffect(() => {
    if (!jwt) return;
    reset({ id: jwt.loginId, password: '' });
  }, [jwt]);

  const onSubmit = (data: { id: string; password: string }) => {
    postAuthSignIn(
      {
        id: data?.id,
        password: data?.password,
        logYn: 'N', // 로그인 로그 남기지 않기
      },
      {
        onSuccess: (res) => {
          if (String(res?.data?.code) === '0000' && res?.status === 200) {
            setAuth(true);
            return;
          }
          handleModal({
            isOpen: true,
            contents: '인증에 실패했습니다.',
            type: 'alert',
          });
          setShowErrorText(res?.data?.message ?? '인증에 실패했습니다.');
        },
        onError: (err) => {},
      },
    );
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <main className='myinfo_wrap'>
        <div className='myinfo_contents_wrap'>
          <div className='logo_wrap'>
            <img
              alt='logo'
              src={`${import.meta.env.VITE_URL_PATH}/assets/icons/logo.svg`}
              className='intro_logo_img'
            />
            <span>학교 보건 기록 시스템</span>
          </div>
          <div className='myinfo_contents'>
            <h2>내 정보 확인</h2>
            <p className='myinfo_text'>
              내 정보 확인을 위해 비밀번호를 입력해주세요.
            </p>
            <PwInputGroup
              control={control}
              name='password'
              className='mb-30px'
              pwLabelText='비밀번호'
              placeholder='비밀번호를 입력해주세요.'
              showErrorText={showErrorText}
            />
          </div>
          <TotalBtn
            btnText='확인'
            className='color1 h-46px'
            onClick={handleSubmit(onSubmit)}
          />
        </div>
      </main>
    </form>
  );
};

export default AuthPage;

import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import PwInputGroup from '../../../common/components/basic/PwInputGroup';
import TextInputGroup from '../../../common/components/basic/TextInputGroup';
import TotalBtn from '../../../common/components/basic/TotalBtn';
import useGoToNavigation from '../../../common/hooks/useGoToNavigation';
import { useModal } from '../../../common/hooks/useModal';
import { usePostAuthDecode } from '../../../hooks/auth/usePostAuthDecode';
import { usePostAuthSignIn } from '../../../hooks/auth/usePostAuthSignIn';

interface LoginForm {
  id: string;
  password: string;
  logYn: 'Y' | 'N';
}

const Main = () => {
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  const { mutate: postAuthSignIn } = usePostAuthSignIn();
  const { mutate: postAuthDecode } = usePostAuthDecode();
  const [autoLogin, setAutoLogin] = useState<boolean>(false);
  const { control, handleSubmit, reset } = useForm<LoginForm>({
    defaultValues: { id: '', password: '', logYn: 'Y' },
  });

  useEffect(() => {
    localStorage.removeItem('angel_accessToken');
    localStorage.removeItem('schoolOid');
    localStorage.removeItem('schoolSub');
    const checkTrueFalse = localStorage.getItem('autoLogin');
    // 여기에 바로 로그인 후 메인페이지 가는 로직 추가
    const id = localStorage.getItem('authId');
    const pw = localStorage.getItem('authPw');

    let decryptedId = '';
    let decryptedPw = '';

    if (!id || !pw) return;

    postAuthDecode(String(id), {
      onSuccess: (res) => {
        if (String(res?.data?.code) === '0000') {
          decryptedId = res?.data?.result;
          postAuthDecode(String(pw), {
            onSuccess: (res) => {
              if (String(res?.data?.code) === '0000') {
                decryptedPw = res?.data?.result;
                setAutoLogin(checkTrueFalse === 'true' ? true : false);
                // reset({ id: decryptedId, password: decryptedPw });

                if (checkTrueFalse === 'true' && id && pw) {
                  // handleModal({
                  //   isOpen: true,
                  //   title: '자동 로그인',
                  //   contents: `자동 로그인 중입니다.\n아이디 : ${decryptedId}\n 확인 시 메인페이지로 넘어갑니다.`,
                  //   type: 'select',
                  //   callback: () => {
                  postAuthSignIn(
                    {
                      id: decryptedId,
                      password: decryptedPw,
                      logYn: 'Y',
                    },
                    {
                      onSuccess: (res) => {
                        if (String(res?.data?.code) === '0000') {
                          localStorage.setItem('authId', id);
                          localStorage.setItem('authPw', pw);
                          localStorage.setItem('autoLogin', 'true');
                        }
                      },
                    },
                  );
                  //   },
                  // });
                }
                return;
              }
            },
          });
        }
      },
    });
  }, []);

  const handleFindId = () => goToNavigation('login/find_id', {}, false);
  const handleFindPw = () => goToNavigation('login/find_pw', {}, false);

  const handleSignUp = () => goToNavigation('login/sign_up', {}, false);

  const handleLoginReset = () => {
    handleModal({
      isOpen: true,
      title: '천사일지 로그인 초기화',
      contents:
        '간헐적으로 로그인 에러가 발생하는 선생님들께서 사용하시는 버튼입니다.\n로그인 초기화 시, 자동로그인도 해제됩니다.',
      type: 'select',
      depth: 1,
      callback: () => {
        localStorage.clear();
        sessionStorage.clear();

        // HttpOnly 쿠키는 JS로 삭제할 수 없고, 접근 가능한 쿠키만 초기화 가능
        document.cookie.split(';').forEach((cookie) => {
          const eqPos = cookie.indexOf('=');
          const name =
            eqPos > -1 ? cookie.slice(0, eqPos).trim() : cookie.trim();
          if (!name) return;
          document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/;`;
          document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${window.location.hostname};`;
        });

        setAutoLogin(false);
        reset({ id: '', password: '', logYn: 'Y' });
        handleModal({
          isOpen: true,
          contents: '초기화 되었습니다.',
          type: 'alert',
          depth: 2,
          closeAction: () => window.location.reload(),
        });
      },
    });
  };

  const onSubmit = (data: LoginForm) => {
    if (data?.id?.trim() === '' || data?.password?.trim() === '') {
      handleModal({
        isOpen: true,
        contents: '아이디와 비밀번호를 입력하세요.',
        type: 'alert',
        depth: 1,
      });
      return;
    }
    // api 추가
    postAuthSignIn(data, {
      onSuccess: (res) => {
        if (String(res?.data?.code) === '0000') {
          localStorage.setItem('authId', res?.data?.result?.encodedId);
          localStorage.setItem('authPw', res?.data?.result?.encodedPw);
          localStorage.setItem('autoLogin', String(autoLogin));
        }
      },
    });
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div
          className='bottom_guide_wrap mb-30px'
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div className='guide_text'>
            <span>천사일지 아이디는 천사방 아이디와 동일합니다.</span>
            <span>
              따라서 천사일지에 천사방 아이디를 등록해야 사용 가능합니다.
            </span>
          </div>
          <button type='button' onClick={handleSignUp}>
            천사일지 사용자 등록하기 GO
          </button>
        </div>
        <div className='intro_contents_wrap login'>
          <TextInputGroup
            control={control}
            name='id'
            className=''
            labeltext='아이디'
            Placeholder='아이디를 입력해주세요.'
          />
          <PwInputGroup
            control={control}
            className='mb-30px'
            name='password'
            pwLabelText='비밀번호'
            placeholder='비밀번호를 입력해주세요.'
          />
          <TotalBtn
            btnText='로그인'
            type='submit'
            onClick={handleSubmit(onSubmit)}
          />
          <div className='checkbox_group mt-25px mb-25px'>
            <input
              type='checkbox'
              className='my_checkbox'
              id='autologin'
              checked={autoLogin}
              onChange={() => setAutoLogin(!autoLogin)}
            />
            <label htmlFor='autologin' className='login_label'>
              자동로그인
            </label>
          </div>
          <div className='find_wrap'>
            <button type='button' onClick={handleFindId}>
              아이디 찾기
            </button>
            <button type='button' onClick={handleFindPw}>
              비밀번호 찾기
            </button>
          </div>
        </div>
        <p className='login_info_text'>
          {dayjs().format('YY')}년을 함께 해온 보건교사의 동반자 천사방과 함께
          하는 천사일지
          <br />
          보건교사 출신 CEO가 철저한 보안으로 믿음을, 기능 강화로 편리함을,
          <br />
          평생 무료 제공으로 선생님의 업무 경감에 최선을 다하겠습니다.
        </p>
      </form>
      <div className='login_reset_footer'>
        <div className='login_reset_footer_inner'>
          <button type='button' onClick={handleLoginReset}>
            로그인 초기화
          </button>
        </div>
      </div>
    </>
  );
};

export default Main;

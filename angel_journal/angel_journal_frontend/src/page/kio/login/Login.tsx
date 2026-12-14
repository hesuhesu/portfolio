import dayjs from 'dayjs';
import { useAtom, useAtomValue, useSetAtom } from 'jotai';
import { useEffect, useState, Dispatch } from 'react';
import { useForm } from 'react-hook-form';
import PwInputGroup from '../../../common/components/basic/PwInputGroup';
import TextInputGroup from '../../../common/components/basic/TextInputGroup';
import TotalBtn from '../../../common/components/basic/TotalBtn';
import useGoToNavigation from '../../../common/hooks/useGoToNavigation';
import { useModal } from '../../../common/hooks/useModal';
import { useResetData } from '../../../common/hooks/useResetData';
import { kioJwtInfo, kioSchoolInfo } from '../../../common/state';
import { usePostAuthDecode } from '../../../hooks/auth/usePostAuthDecode';
import { usePostAuthSignIn } from '../../../hooks/auth/usePostAuthSignIn';

interface LoginForm {
  id: string;
  password: string;
  logYn: 'Y' | 'N';
}

const Login = () => {
  const kioJwt = useAtomValue(kioJwtInfo);
  const setKioJwt = useSetAtom(kioJwtInfo);
  const [, setKioSchool] = useAtom(kioSchoolInfo);

  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  const [autoLogin, setAutoLogin] = useState<boolean>(false);
  const { control, handleSubmit, reset } = useForm<LoginForm>({
    defaultValues: { id: '', password: '', logYn: 'Y' },
  });

  const { mutate: postAuthSignIn } = usePostAuthSignIn(3);
  const { mutate: postAuthDecode } = usePostAuthDecode();

  const { resetData } = useResetData('kio');

  useEffect(() => {
    const checkTrueFalse = localStorage.getItem('kio_autoLogin');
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
                  //   contents: `자동 로그인 중입니다.\n아이디 : ${decryptedId}\n 확인 시 학교 선택 화면으로 넘어갑니다.`,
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
                          localStorage.setItem('kio_authId', id);
                          localStorage.setItem('kio_authPw', pw);
                          localStorage.setItem('kio_autoLogin', 'false');
                        }
                      },
                    },
                  );
                  // },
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

  useEffect(() => {
    if (!kioJwt) return;
    if (kioJwt?.schoolList?.length === 0) {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents:
          '등록된 학교 정보가 없습니다. 메인페이지에서 로그인 후 이용해주세요.',
        closeAction: () => resetData(),
      });
    } else if (kioJwt?.schoolList?.length === 1) {
      // 학교가 1개이면, 바로 학교 선택으로 이동
      // console.log('dd');
      localStorage.setItem('kio_schoolOid', String(kioJwt.schoolList[0].oid));
      goToNavigation('kio/grade-select', {}, true);
    }
  }, [kioJwt]);

  const handleFindId = () => goToNavigation('login/find_id', {}, false);
  const handleFindPw = () => goToNavigation('login/find_pw', {}, false);

  const handleSignUp = () => goToNavigation('login/sign_up', {}, false);

  const handleLogout = () => {
    // handleModal({
    //   isOpen: true,
    //   type: 'select',
    //   title: '알림',
    //   contents: '로그아웃 하시겠습니까?',
    //   callback: () => {
    //     localStorage.removeItem('kio_angel_accessToken');
    //     localStorage.removeItem('kio_authId');
    //     localStorage.removeItem('kio_authPw');
    //     localStorage.removeItem('kio_autoLogin');
    //     localStorage.removeItem('kio_schoolOid');
    //     setKioJwt(null);
    //     setKioSchool(null);
    //     goToNavigation('kio', {}, false);
    //   },
    //   depth: 2,
    // });
    localStorage.removeItem('kio_angel_accessToken');
    localStorage.removeItem('kio_authId');
    localStorage.removeItem('kio_authPw');
    localStorage.removeItem('kio_autoLogin');
    localStorage.removeItem('kio_schoolOid');
    setKioJwt(null);
    setKioSchool(null);
    goToNavigation('kio', {}, false);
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
          localStorage.setItem('kio_authId', res?.data?.result?.encodedId);
          localStorage.setItem('kio_authPw', res?.data?.result?.encodedPw);
          localStorage.setItem('kio_autoLogin', String(autoLogin));
        }
      },
    });
  };

  const [index, setIndex] = useState(0);

  const [selectedSchool, setSelectedSchool] = useState<any | null>(null);

  useEffect(() => {
    if (!kioJwt?.schoolList?.length) return;
    setSelectedSchool(kioJwt.schoolList[index]);
  }, [index, kioJwt]);

  return (
    <>
      <div
        style={{
          position: 'relative',
          minHeight: '100vh',
          width: '100vw',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg,#eaf7f9,#d7f0f3)',
        }}
      >
        {localStorage.getItem('kio_angel_accessToken') &&
        kioJwt &&
        kioJwt?.schoolList?.length > 1 ? (
          <div className='school-select-overlay'>
            <div
              style={{
                position: 'fixed',
                top: '20px',
                right: '20px',
                zIndex: 900,
              }}
            >
              {localStorage.getItem('kio_angel_accessToken') && (
                <div
                  className='bold ft-20px'
                  style={{ display: 'flex', alignItems: 'center' }}
                >
                  {/* <span>{kioJwt?.name}님 안녕하세요!</span> */}
                  <button
                    className='logout-btn ml-10px color-18afba'
                    onClick={handleLogout}
                  >
                    로그아웃
                  </button>
                </div>
              )}
            </div>
            <div className='school-select-card'>
              <h2 className='school-select-title'>학교를 선택해주세요</h2>

              <div className='slot-frame'>
                <div className='slot-window'>
                  <ul
                    className='slot-list'
                    style={{
                      transform: `translateY(-${index * 80}px)`,
                    }}
                  >
                    {kioJwt?.schoolList.map((school, index) => (
                      <li
                        key={school.oid}
                        className={`slot-item ${
                          selectedSchool?.oid === school.oid ? 'active' : ''
                        }`}
                        onClick={() => setSelectedSchool(school)}
                      >
                        {school.schoolName}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <button
                className='school-confirm-btn'
                disabled={!selectedSchool}
                onClick={() => {
                  if (!selectedSchool) return;
                  setKioSchool(selectedSchool);
                  localStorage.setItem('kio_schoolOid', selectedSchool.oid);
                  goToNavigation('kio/grade-select', {}, true);
                }}
              >
                이 학교로 시작하기
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)}>
            <div
              className='school-select-card'
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                width: '760px',
                maxWidth: '90%',
                height: 'fit-content',
                maxHeight: '90vh',
              }}
            >
              <div
                className='bottom_guide_wrap '
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '50vw',
                  marginBottom: '30px',
                }}
              >
                <div className='guide_text bold ft-20px mb-20px'>
                  <img
                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/healthcheck_img1.png`}
                    alt='info'
                    className='mr-8px'
                  />
                  <br />
                  <br />
                  <span className='color-18afba'>학생 문진표</span>{' '}
                  <span>작성 페이지입니다.</span>
                  <br />
                  <span className='bold'>
                    천사일지에 천사방 아이디를 등록해야 사용 가능합니다.
                  </span>
                </div>
                {/* <button type='button' onClick={handleSignUp}>
              천사일지 사용자 등록하기 GO
            </button> */}
              </div>
              <div className='intro_contents_wrap kio'>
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
                {/* <div className='checkbox_group mt-25px mb-25px'>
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
              </div> */}
                {/* <div className='find_wrap'>
            <button type='button' onClick={handleFindId}>
              아이디 찾기
            </button>
            <button type='button' onClick={handleFindPw}>
              비밀번호 찾기
            </button>
          </div> */}
              </div>
              <p className='login_info_text mt-40px mb-0px'>
                {dayjs().format('YY')}년을 함께 해온 보건교사의 동반자 천사방과
                함께 하는 천사일지
                <br />
                보건교사 출신 CEO가 철저한 보안으로 믿음을, 기능 강화로
                편리함을,
                <br />
                평생 무료 제공으로 선생님의 업무 경감에 최선을 다하겠습니다.
              </p>
            </div>
          </form>
        )}
      </div>
    </>
  );
};

export default Login;

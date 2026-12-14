import { useState, useEffect } from 'react';
import styles from './intro.module.css';
// import introRightImage from '../images/intro_right.png';
// import introRightImage2 from '../images/intro_screen2.png';
import avatarImage from '../../../images/login_person.svg';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { useTranslation } from 'react-i18next';
import { useResetAuth } from '../../../common/hooks/useResetAuth';
import useGoToNavigation from '../../../common/hooks/useGoToNavigation';
import { Languages } from '../../../common/language';
import Logo from '../../../images/logo_topheader.svg';
import { useForm } from 'react-hook-form';
import { usePostV1AuthAmLogin } from '../../../hooks/login/usePostV1AuthAmLogin';
import { usePostV1AuthLogin } from '../../../hooks/login/usePostV1AuthLogin';
import IconAlert from '/assets/icons/icon_alert.png';

interface MasterLoginForm {
  login_id: string;
  login_pw: string;
}

interface AdminLoginForm {
  login_id2: string;
  login_pw2: string;
}

const Intro = () => {

  const { t } = useTranslation();

  const [key, setKey] = useState<string>('master');
  const { reset: reset } = useResetAuth();
  const { goToNavigation } = useGoToNavigation();

  // 페이지 로드 시 스크롤 방지
  useEffect(() => {
    reset();
    // 기존 body 스타일 저장
    const originalOverflow = document.body.style.overflow;

    // body에 스크롤 방지 스타일 적용
    document.body.style.overflow = 'hidden';

    // 컴포넌트 언마운트 시 원래 스타일로 복원
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  const handleMasterRegister = () => goToNavigation('signup', {}, false);

  // 관장 로그인 영역
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<MasterLoginForm>({
    defaultValues: {
      login_id: '',
      login_pw: '',
    },
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showWarning, setShowWarning] = useState(false);
  const { mutate: postV1AuthLogin } = usePostV1AuthLogin();

  const onSubmit = (data: MasterLoginForm) => {
    postV1AuthLogin(
      { login_id: data?.login_id?.trim(), login_pw: data?.login_pw?.trim() },
      {
        onSuccess: (res) => {
          if (Number(res?.data?.code) === 1000) {
            localStorage.setItem('t-nectAccessToken', res?.data?.data?.token);
            localStorage.setItem('t-nectEmail', data?.login_id);

            goToNavigation('dashboard', {}, true);
            return;
          }
          setShowWarning(true);
        },
        onError: () => {
          setShowWarning(true);
        },
      },
    );
  };

  // 관리자 / 사범 로그인 영역
  const [showPassword2, setShowPassword2] = useState(false);
  const {
    register: register2,
    handleSubmit: handleSubmit2,
    formState: { errors: error2 },
  } = useForm<AdminLoginForm>({
    defaultValues: {
      login_id2: '',
      login_pw2: '',
    },
  });
  const [showWarning2, setShowWarning2] = useState(false);
  const { mutate: postV1AuthAmLogin } = usePostV1AuthAmLogin();

  const onSubmit2 = (data: AdminLoginForm) => {
    postV1AuthAmLogin(
      { login_id: data?.login_id2?.trim(), login_pw: data?.login_pw2?.trim() },
      {
        onSuccess: (res) => {
          if (Number(res?.data?.code) === 1000) {
            localStorage.setItem('t-nectAccessToken', res?.data?.data?.token);
            localStorage.setItem('t-nectEmail', data?.login_id2);
            localStorage.setItem('t-nectMaster', res?.data?.data?.g_master_id);
            localStorage.setItem('t-nectGym', res?.data?.data?.gym_id);
            goToNavigation('dashboard', {}, true);
            return;
          }
          setShowWarning2(true);
        },
        onError: () => {
          setShowWarning2(true);
        },
      },
    );
  };

  return (
    <div className={`${styles.introContainer} container-fluid p-0 vh-100 d-flex`}>
      <Languages />
      <div className={`${styles.introSubContainer}`}>
        {/* 왼쪽 로그인 영역 */}
        <div className={`${styles.loginSection}`}>
          <div className={styles.loginContent}>
            {/* 로그인 헤더 */}
            <div
              className={`${styles.loginHeader} d-flex align-items-center justify-content-center`}
            >
              <img
                // src={`${import.meta.env.VITE_URL_PATH}/assets/images/intro_logo_top.png`}
                src={Logo}
                alt=""
                style={{ width: '108px', height: '40px' }}
              />
              <h1 style={{ display: 'flex', alignContent: 'center', margin: '0 0 0 10px' }}>
                {t('loginButt')}
              </h1>
            </div>

            {/** 관장 로그인 */}
            <Tabs id="tabs_login" activeKey={key} onSelect={(k) => k && setKey(k)} className="mb-3">
              <Tab eventKey="master" title={t('masterLogin')}>
                <form onSubmit={handleSubmit(onSubmit)}>
                  {/* 아바타 영역 */}
                  <div className={styles.avatarArea}>
                    <div className={styles.avatarCircle}>
                      <img src={avatarImage} alt="아바타" className={styles.avatar} />
                    </div>
                  </div>

                  {/* 로그인 정보 텍스트 */}
                  <div className={styles.loginInfoArea}>
                    <p className={styles.loginInfoText}>
                      {t('masterComment1')}
                      <br />
                      {t('masterComment2')}
                    </p>
                  </div>

                  {/* 로그인 필드 추가 */}
                  <div className="my_intro_login_sec">
                    <div className="frmlogin_row">
                      <label>{t('emailLoginLabel')}</label>
                      <input
                        type="text"
                        className="form-control"
                        {...register('login_id', { required: t('emailRequired') })}
                        placeholder={t('emailPlaceholder')}
                      />
                    </div>
                    <div className="frmlogin_row mt-25px">
                      <label>{t('passwordLabel')}</label>
                      <div className="input-group input">
                        <input
                          placeholder={t('pwPlaceholder')}
                          className="form-control border-end-0"
                          id="password"
                          type={showPassword ? 'text' : 'password'}
                          {...register('login_pw', {
                            required: t('pwRequired'),
                          })}
                        />
                        <span
                          className="input-group-text w-46px bg_fff"
                          role="button"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          <img
                            src={
                              showPassword
                                ? `${import.meta.env.VITE_URL_PATH}/assets/icons/eye_closed_icon.png`
                                : `${import.meta.env.VITE_URL_PATH}/assets/icons/icon_eye.png`
                            }
                            alt={showPassword ? 'Hide password' : 'Show password'}
                          />
                        </span>
                      </div>
                    </div>
                    {(showWarning || errors.login_id || errors.login_pw) && (
                      <div className="login_error">
                        <img src={IconAlert} alt="" />
                        {t('loginError')}
                      </div>
                    )}
                  </div>

                  {/* 버튼 그룹 */}
                  <div className={styles.buttonGroup}>
                    <button className={styles.primaryButton}>
                      {t('loginButt')}
                    </button>
                    <button className={styles.secondaryButton} type="button" onClick={handleMasterRegister}>
                      {t('masterSignUpButt')}
                    </button>
                  </div>

                  {/* 찾기 영역 추가 */}
                  <div className="my_intro_loginhelp_sec">
                    <div className="login_links">
                      <a href={`${import.meta.env.VITE_URL_PATH}/forgot_account`}>
                        {t('findEmailButt')}
                      </a>
                      <a href={`${import.meta.env.VITE_URL_PATH}/forgot_account`}>
                        {t('findPwButt')}
                      </a>
                    </div>
                  </div>
                </form>
              </Tab>

              {/** 관리자 / 사범 로그인 */}
              <Tab eventKey="admin" title={t('managerLogin')}>
                <form onSubmit={handleSubmit2(onSubmit2)}>
                  {/* 아바타 영역 */}
                  <div className={styles.avatarArea}>
                    <div className={styles.avatarCircle}>
                      <img src={avatarImage} alt="아바타" className={styles.avatar} />
                    </div>
                  </div>

                  {/* 로그인 정보 텍스트 */}
                  <div className={styles.loginInfoArea}>
                    <p className={styles.loginInfoText}>
                      {t('managerComment1')}
                      <br />
                      {t('managerComment2')}
                    </p>
                  </div>

                  {/* 로그인 필드 추가 */}
                  <div className="my_intro_login_sec">
                    <div className="frmlogin_row">
                      <label>{t('idLoginLabel')}</label>
                      <input type="text" className="form-control" placeholder={t('idPlaceholder')}
                        {...register2('login_id2')} />
                    </div>
                    <div className="frmlogin_row mt-25px">
                      <label>{t('passwordLabel')}</label>
                      <div className="input-group input">
                        <input
                          placeholder={t('pwPlaceholder')}
                          className="form-control border-end-0"
                          id="password2"
                          type={showPassword ? 'text' : 'password'}
                          {...register2('login_pw2')}
                        />
                        <span
                          className="input-group-text w-46px bg_fff"
                          role="button"
                          onClick={() => setShowPassword2(!showPassword2)}
                        >
                          <img
                            src={
                              showPassword
                                ? `${import.meta.env.VITE_URL_PATH}/assets/icons/eye_closed_icon.png`
                                : `${import.meta.env.VITE_URL_PATH}/assets/icons/icon_eye.png`
                            }
                            alt={showPassword ? 'Hide password' : 'Show password'}
                          />
                        </span>
                      </div>
                    </div>
                    {(showWarning2 || error2.login_id2 || error2.login_pw2) && (
                      <div className="login_error">
                        <img src={IconAlert} alt="" />
                        {t('loginError')}
                      </div>
                    )}
                  </div>

                  {/* 버튼 그룹 */}
                  <div className={styles.buttonGroup}>
                    <button className={styles.primaryButton}>
                      {t('loginButt')}
                    </button>
                  </div>

                  {/* 찾기 영역 추가 */}
                  <div className="my_intro_loginhelp_sec">
                    <div className="login_links">
                      <a href={`${import.meta.env.VITE_URL_PATH}/forgot_account`}>
                        {t('findEmailButt')}
                      </a>
                      <a href={`${import.meta.env.VITE_URL_PATH}/forgot_account`}>
                        {t('findPwButt')}
                      </a>
                    </div>
                  </div>
                </form>
              </Tab>
            </Tabs>
          </div>
        </div>
        {/* 일러스트레이션 이미지 - intro_right.png 이미지만 사용 */}
        <div
          className={
            key === 'master' ? styles.introRightImageContainer : styles.introRightImageContainer2
          }
        >
          <div className={styles.intro_imagetext_wrapper}>
            <h3>{t('loginRightMent1')}</h3>
            <h2>{t('loginRightMent2')}</h2>
            <p>
              {t('loginRightMent3')}
              <br />
              {t('loginRightMent4')}
              <br />
              {t('loginRightMent5')}
              <br />
              {t('loginRightMent6')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Intro;
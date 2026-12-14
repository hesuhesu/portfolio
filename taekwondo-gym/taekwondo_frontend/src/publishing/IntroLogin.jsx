import { useState, useEffect } from 'react';
import styles from './intro.module.css';
// import introRightImage from '../images/intro_right.png';
// import introRightImage2 from '../images/intro_screen2.png';
import avatarImage from '../images/login_person.svg';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import useGoToNavigation from '../common/hooks/useGoToNavigation';
import { useResetAuth } from '../common/hooks/useResetAuth';
import {Languages} from '../common/language'
import { useTranslation } from 'react-i18next';
import Logo from '../images/logo_topheader.png';

export default function IntroLogin() {
  const { t } = useTranslation();

  const { reset: reset } = useResetAuth();
  const { goToNavigation } = useGoToNavigation();
  
  const [showPassword, setShowPassword] = useState(false);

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

  const [key, setKey] = useState('master');

  const handleMasterLogin = () => goToNavigation('login_master', {}, false);
  const handleMasterRegister = () => goToNavigation('signup', {}, false);
  const handleAdminLogin = () => goToNavigation('login_admin', {}, false);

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
              />
              <h1 style={{ display: 'flex', alignContent: 'center', margin: '0 0 0 10px' }}>
                {t('loginButt')}
              </h1>
            </div>

            {/* 탭 영역 */}
            <Tabs id="tabs_login" activeKey={key} onSelect={(k) => setKey(k)} className="mb-3">
              <Tab eventKey="master" title={t('masterLogin')}>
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
                        name="password"
                        type={showPassword ? 'text' : 'password'}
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
                </div>

                {/* 버튼 그룹 */}
                <div className={styles.buttonGroup}>
                  <button className={styles.primaryButton} onClick={handleMasterLogin}>
                    {t('masterLoginButt')}
                  </button>
                  <button className={styles.secondaryButton} onClick={handleMasterRegister}>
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
              </Tab>

              <Tab eventKey="admin" title={t('managerLogin')}>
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
                    <input type="text" className="form-control" placeholder={t('idPlaceholder')} />
                  </div>
                  <div className="frmlogin_row mt-25px">
                    <label>{t('passwordLabel')}</label>
                    <div className="input-group input">
                      <input
                        placeholder={t('pwPlaceholder')}
                        className="form-control border-end-0"
                        id="password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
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
                </div>

                {/* 버튼 그룹 */}
                <div className={styles.buttonGroup}>
                  <button className={styles.primaryButton} onClick={handleAdminLogin}>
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
            <h2>
              {t('loginRightMent2')}
            </h2>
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

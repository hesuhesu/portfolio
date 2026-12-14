import React from 'react';
import Logo from '../images/logo_topheader.png';
import styles from './signup_header.module.css';
import { useTranslation } from 'react-i18next';
import useGoToNavigation from '../common/hooks/useGoToNavigation';

const SignupHeader = () => {

  const { t } = useTranslation();

  const { goToNavigation } = useGoToNavigation();
  
  return (
    <header className={styles.headerContainer}>
      <div className={styles.headerContent}>
        <div className={styles.logoContainer}>
          <img
                // src={`${import.meta.env.VITE_URL_PATH}/assets/images/intro_logo_top.png`}
                className="pointer"
                src={Logo}
                alt=""
                onClick={() => {
                  navigate('intro');
                  console.log('intro');
                }}
              />
              <h1 style={{ display: 'flex', alignContent: 'center', margin: '0 0 0 10px', fontSize: '16px' }}>{t('findEmailButt')} / {t('findPwButt')}</h1>
          {/* <img src={Logo} alt="태권도장 로고" className={styles.logo} /> 
          <h1>{t('signUpButt')}</h1> */}
        </div>
        <div className={styles.headerRightSection}>
          <p className={styles.accountText}>{t('noMasterEmail')}</p>
          <button
            onClick={() => goToNavigation('signup', {}, false)}
            className="btn btn-light w-80px h-38px"
          >
            {t('signUpButt')}
          </button>
        </div>
      </div>
    </header>
  );
};

export default SignupHeader;

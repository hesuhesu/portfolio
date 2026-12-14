import { Link } from 'react-router-dom';
import Logo from '../../images/logo_topheader.png';
import styles from '../../publishing/login_header.module.css';
import '../../login.css';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { usePostV1AuthLogin } from '../../hooks/login/usePostV1AuthLogin';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';
import OpenEye from '/assets/icons/icon_eye.png';
import CloseEye from '/assets/icons/eye_closed_icon.png';
import IconAlert from '/assets/icons/icon_alert.png';
import { useTranslation } from 'react-i18next';

function LoginPublish2() {

  const { t } = useTranslation();
  const { goToNavigation } = useGoToNavigation();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      login_id: '',
      login_pw: '',
    },
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showWarning, setShowWarning] = useState(false);
  const { mutate: postV1AuthLogin } = usePostV1AuthLogin();

  const handleRegister = () => goToNavigation('signup', {}, false);

  const onSubmit = (data) => {
    postV1AuthLogin(
      { login_id: data?.login_id?.trim(), login_pw: data?.login_pw?.trim() },
      {
        onSuccess: (res, variable) => {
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

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <header className={styles.headerContainer}>
        <div className={styles.headerContent}>
          <div className={styles.logoContainer}>
            <Link to="/intro">
              <img src={Logo} alt="태권도장 로고" className={styles.logo} />
            </Link>
          </div>
          <div className={styles.headerRightSection}>
            <p className={styles.accountText}>{t('masterRightLabel')}</p>
            <button
              type="button"
              className="btn btn-light w-80px h-38px"
              onClick={handleRegister}
            >
              {t('signUpButt')}
            </button>
          </div>
        </div>
      </header>
      <div className="login_container">
        <div className="login_wrap">
          <h1>
            {t('helloMaster')}
            <br />
            {t('pleaseLoginFirst')}
          </h1>
          <div className="frmlogin_row">
            <label>{t('emailLoginLabel')}</label>
            <input
              type="text"
              className="form-control"
              {...register('login_id', { required: t('emailRequired') })}
              placeholder= {t('emailPlaceholder')}
            />
          </div>
          <div className="frmlogin_row mt-25px">
            <label> {t('passwordLabel')} </label>
            <div className="input-group input">
              <input
                placeholder= {t('pwPlaceholder')}
                className="form-control border-end-0"
                id="password"
                name="password"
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
                  src={showPassword ? CloseEye : OpenEye}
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
          <button className="btn btn-primary h-46px w-100 mt-30px">
            {t('loginButt')}
          </button>

          <div className="login_links">
            <a href={`${import.meta.env.VITE_URL_PATH}/forgot_account`}>
              {t('findEmailButt')}
            </a>
            <a href={`${import.meta.env.VITE_URL_PATH}/forgot_account`}>
              {t('findPwButt')}
            </a>
          </div>

          <div className="login_newuser">
            <div> {t('masterBottomLabel')} </div>
            <a href={`${import.meta.env.VITE_URL_PATH}/signup`}>
              {t('signUpButt2')}
            </a>
          </div>
        </div>
      </div>
    </form>
  );
}

export default LoginPublish2;

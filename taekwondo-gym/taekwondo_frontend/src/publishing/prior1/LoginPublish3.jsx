import { Link } from 'react-router-dom';
import styles from '../../publishing/login_header.module.css';
import '../../login.css';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { usePostV1AuthAmLogin } from '../../hooks/login/usePostV1AuthAmLogin';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';
import OpenEye from '/assets/icons/icon_eye.png';
import CloseEye from '/assets/icons/eye_closed_icon.png';
import IconAlert from '/assets/icons/icon_alert.png';
import { useTranslation } from 'react-i18next';

function LoginPublish3() {

  const { t } = useTranslation();

  const { goToNavigation } = useGoToNavigation();
  const [showPassword, setShowPassword] = useState(false);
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
  const [showWarning, setShowWarning] = useState(false);
  const { mutate: postV1AuthAmLogin } = usePostV1AuthAmLogin();

  const handleLoginMaster = () => goToNavigation('login_master', {}, false);

  const onSubmit = (data) => {
    postV1AuthAmLogin(
      { login_id: data?.login_id?.trim(), login_pw: data?.login_pw?.trim() },
      {
        onSuccess: (res, variable) => {
          if (Number(res?.data?.code) === 1000) {
            localStorage.setItem('t-nectAccessToken', res?.data?.data?.token);
            localStorage.setItem('t-nectEmail', data?.login_id);
            localStorage.setItem('t-nectMaster', res?.data?.data?.g_master_id);
            localStorage.setItem('t-nectGym', res?.data?.data?.gym_id);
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
              <img
                src={`${import.meta.env.VITE_URL_PATH}/assets/images/logo_header2.png`}
                alt="태권도장 로고"
              />
            </Link>
          </div>
          <div className={styles.headerRightSection}>
            <p className={styles.accountText}>
              {t('managerRightLabel')}
            </p>
            <button
              type="button"
              className="btn btn-primary w-64px h-38px"
              onClick={handleLoginMaster}
            >
              {t('loginButt')}
            </button>
          </div>
        </div>
      </header>
      <div className="login_container">
        <div className="login_wrap">
          <h1>
            {t('helloManager')}
            <br />
            {t('pleaseLoginFirst')}
          </h1>
          <div className="frmlogin_row">
            <label> {t('idLoginLabel')} </label>
            <input
              type="text"
              className="form-control"
              {...register('login_id')}
              placeholder= {t('idPlaceholder')}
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
                {...register('login_pw')}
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

          <div className="login_newadmin">
            <h3>{t('managerBottomLabel')}</h3>
            <p>
              {t('managerBottomComment1')}&nbsp;
              <span>{t('managerBottomComment2')}</span>
              {t('managerBottomComment3')}
              <br />
              {t('managerBottomComment4')}
              <br />
              {t('managerBottomComment5')}
              <br />
              {t('managerBottomComment6')}
              <br />
              {t('managerBottomComment7')}
            </p>
          </div>
        </div>
      </div>
    </form>
  );
}

export default LoginPublish3;

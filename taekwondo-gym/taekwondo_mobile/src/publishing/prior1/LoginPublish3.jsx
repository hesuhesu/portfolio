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

function LoginPublish3() {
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
            goToNavigation('register_stamp/start', {}, true);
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
              관장 이메일 로그인을 하시겠습니까?
            </p>
            <button
              type="button"
              className="btn btn-primary w-64px h-38px"
              onClick={handleLoginMaster}
            >
              로그인
            </button>
          </div>
        </div>
      </header>
      <div className="login_container">
        <div className="login_wrap">
          <h1>
            관리자님 반갑습니다.
            <br />
            로그인 후 이용해주세요.
          </h1>
          <div className="frmlogin_row">
            <label>아이디 로그인</label>
            <input
              type="text"
              className="form-control"
              {...register('login_id')}
              placeholder="이메일을 입력"
            />
          </div>
          <div className="frmlogin_row mt-25px">
            <label>비밀번호 입력</label>
            <div className="input-group input">
              <input
                placeholder="비밀번호를 입력"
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
              이메일/아이디 또는 비밀번호가 올바르지 않습니다.
            </div>
          )}

          <button className="btn btn-primary h-46px w-100 mt-30px">
            로그인
          </button>

          <div className="login_links">
            <a href={`${import.meta.env.VITE_URL_PATH}/forgot_account`}>
              아이디 찾기
            </a>
            <a href={`${import.meta.env.VITE_URL_PATH}/forgot_account`}>
              비밀번호 찾기
            </a>
          </div>

          <div className="login_newadmin">
            <h3>관리자 사범 아이디가 없으신가요?</h3>
            <p>
              관리자/사범 아이디는 <span>관장(최고 관리자)</span>만 생성할 수
              있는 계정입니다.
              <br />
              계정이 필요하신 경우, 담당 관장 또는 최고 관리자에게 연락하여,
              관리자/사범으로 등록해 주시고, 아이디를 생성한 후 계정을 공유해
              달라고 요청해 주세요.
            </p>
          </div>
        </div>
      </div>
    </form>
  );
}

export default LoginPublish3;

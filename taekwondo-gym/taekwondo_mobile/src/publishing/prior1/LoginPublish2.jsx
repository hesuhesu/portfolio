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

function LoginPublish2() {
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
              <img src={Logo} alt="태권도장 로고" className={styles.logo} />
            </Link>
          </div>
          <div className={styles.headerRightSection}>
            <p className={styles.accountText}>관장 이메일 계정이 있으신가요?</p>
            <button
              type="button"
              className="btn btn-light w-80px h-38px"
              onClick={handleRegister}
            >
              회원 가입
            </button>
          </div>
        </div>
      </header>
      <div className="login_container">
        <div className="login_wrap">
          <h1>
            관장님 반갑습니다.
            <br />
            로그인 후 이용해주세요.
          </h1>
          <div className="frmlogin_row">
            <label>이메일 로그인</label>
            <input
              type="text"
              className="form-control"
              {...register('login_id', { required: '이메일을 입력해주세요.' })}
              placeholder="이메일을 입력"
            />
          </div>
          <div className="frmlogin_row mt-25px">
            <label>비밀번호 입력</label>
            <div className="input-group input">
              <input
                placeholder="8~20자리의 숫자, 영문, 특수문자 조합"
                className="form-control border-end-0"
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                {...register('login_pw', {
                  required: '비밀번호를 입력해주세요.',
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
              이메일/아이디 또는 비밀번호가 올바르지 않습니다.
            </div>
          )}
          <button className="btn btn-primary h-46px w-100 mt-30px">
            로그인
          </button>

          <div className="login_links">
            <a href={`${import.meta.env.VITE_URL_PATH}/forgot_account`}>
              이메일 찾기
            </a>
            <a href={`${import.meta.env.VITE_URL_PATH}/forgot_account`}>
              비밀번호 찾기
            </a>
          </div>

          <div className="login_newuser">
            <div>T-nect 계정이 없으신가요?</div>
            <a href={`${import.meta.env.VITE_URL_PATH}/signup`}>
              회원가입하러 가기
            </a>
          </div>
        </div>
      </div>
    </form>
  );
}

export default LoginPublish2;

import { Link } from 'react-router-dom';
import Logo from '../../../images/logo_topheader.svg';
import styles from './login_header.module.css';
import useGoToNavigation from '../../../common/hooks/useGoToNavigation';

const LoginHeader = () => {
  const { goToNavigation } = useGoToNavigation();

  return (
    <header className={styles.headerContainer}>
      <div className={styles.headerContent}>
        <div className={styles.logoContainer}>
          <Link to="/intro">
            <img src={Logo} alt="태권도장 로고" className={styles.logo} style={{ width: '108px', height: '40px' }}/>
          </Link>
        </div>
        <div className={styles.headerRightSection}>
          <p className={styles.accountText}>관장 이메일 계정이 있으신가요?</p>
          {/* <Link to="/forgotaccount" className={styles.findAccountLink}>
            계정 찾기
          </Link> */}
          <button
            onClick={() => goToNavigation('intro', {}, false)}
            className={styles.loginButton}
          >
            로그인
          </button>
        </div>
      </div>
    </header>
  );
};

export default LoginHeader;

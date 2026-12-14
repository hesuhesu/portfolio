import { useState, useEffect } from 'react';
import styles from './intro.module.css';
// import introRightImage from '../images/intro_right.png';
// import introRightImage2 from '../images/intro_screen2.png';
import avatarImage from '../images/login_person.svg';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import useGoToNavigation from '../common/hooks/useGoToNavigation';
import { useResetAuth } from '../common/hooks/useResetAuth';

export default function Intro() {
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

  const [key, setKey] = useState('master');

  const handleMasterLogin = () => goToNavigation('login_master', {}, false);
  const handleMasterRegister = () => goToNavigation('signup', {}, false)
  const handleAdminLogin = () => goToNavigation('login_admin', {}, false);

  return (
    <div className={`${styles.introContainer} container-fluid p-0 vh-100 d-flex`}>
      <div className={`${styles.introSubContainer}`}>
        {/* 왼쪽 로그인 영역 */}
        <div className={`${styles.loginSection}`}>
          <div className={styles.loginContent}>
            {/* 로그인 헤더 */}
            <div className={`${styles.loginHeader} d-flex align-items-center justify-content-center`}>
              <img src={`${import.meta.env.VITE_URL_PATH}/assets/images/intro_logo_top.png`} alt="" />
            </div>

            {/* 탭 영역 */}
            <Tabs
              id="tabs_login"
              activeKey={key}
              onSelect={(k) => setKey(k)}
              className="mb-3"
            >
              <Tab eventKey="master" title="관장 로그인">
                {/* 아바타 영역 */}
                <div className={styles.avatarArea}>
                  <div className={styles.avatarCircle}>
                    <img src={avatarImage} alt="아바타" className={styles.avatar} />
                  </div>
                </div>

                {/* 로그인 정보 텍스트 */}
                <div className={styles.loginInfoArea}>
                  <p className={styles.loginInfoText}>
                    관장은 T-Nect에서 도장을 직접 등록하고,<br />
                    하위 관리자/사범을 관리할 수 있는
                  </p>
                </div>

                {/* 버튼 그룹 */}
                <div className={styles.buttonGroup}>
                  <button className={styles.primaryButton} onClick={handleMasterLogin}>
                    관장 이메일 로그인
                  </button>
                  <button className={styles.secondaryButton} onClick={handleMasterRegister}>
                    관장 회원 가입
                  </button>
                </div>
              </Tab>
              <Tab eventKey="admin" title="관리자/사범 로그인">
                {/* 아바타 영역 */}
                <div className={styles.avatarArea}>
                  <div className={styles.avatarCircle}>
                    <img src={avatarImage} alt="아바타" className={styles.avatar} />
                  </div>
                </div>

                {/* 로그인 정보 텍스트 */}
                <div className={styles.loginInfoArea}>
                  <p className={styles.loginInfoText}>
                    관리자/사범 도장 운영자에게 부여 받은 아이디로 로그인 할 수 있으며
                    도장 운영자에게 부여 받은 권한에 따라 시스템을 이용 할 수 있습니다.
                  </p>
                </div>

                {/* 버튼 그룹 */}
                <div className={styles.buttonGroup}>
                  <button className={styles.primaryButton} onClick={handleAdminLogin}>로그인</button>
                </div>
              </Tab>
            </Tabs>
          </div>
        </div>
        {/* 일러스트레이션 이미지 - intro_right.png 이미지만 사용 */}
        <div className={key === 'master' ? styles.introRightImageContainer : styles.introRightImageContainer2}>
          <h2>태권도<br />
            전자 승급 관리 시스템</h2>
          <p>수련생들의 승급 관리를 위한 전자 승급심사,<br />
            전자승급증 발급, 자동 출결 관리,<br />
            수련비 관리까지<br />
            T-Nect로 간편하게 관리하세요.</p>
        </div>
      </div>
    </div>
  );
}

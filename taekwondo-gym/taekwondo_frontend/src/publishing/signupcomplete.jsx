import React from 'react';
import { useNavigate } from 'react-router-dom';
import SignupHeader from './login_header.jsx';
import AlertIcon from '../images/signup_alert.svg';
import TaekwondoImage from '../images/signup_taekwondo.svg';
import styles from './signupcomplete.module.css';
import IconComplete1 from '/assets/images/icon_complete1.png';
import IconComplete2 from '/assets/images/icon_complete2.png';

export default function Signupcomplete() {
  const navigate = useNavigate();

  return (
    <div className={styles.container}>
      <SignupHeader />

      <div className={styles.contentWrapper}>
        <div className={styles.logoWrapper}>
          <img src={TaekwondoImage} alt="태권도 이미지" className={styles.logoImage} />
        </div>

        <h1 className={styles.title}>
          <span className={styles.blue}>T-Nect</span>
          <span className="black">
            태권도 관리 시스템에 오신 것을 환영합니다.</span><br />
          원활한 서비스 이용을 위해 먼저 도장 정보를<br />
          등록해 주셔야 합니다.
        </h1>

        <div className={styles.cardContainer}>
          <div className={styles.card}>
            <div className={styles.cardimgtxt}>
              <img className={styles.cardimg1} src={IconComplete1} alt="" width={80} />
              <p className={styles.cardText}>
                서비스를 이용하기 위하여<br />
                도장 정보 등록을 원하시면<br />
                아래 버튼을 클릭 해 주세요
              </p>
            </div>
            <button
              className={styles.cardButton}
              onClick={() => navigate('/dojang-register')}
            >
              도장 정보 등록 하러 가기
            </button>
          </div>

          <div className={styles.card}>
            <div className={styles.cardimgtxt}>
              <img className={styles.cardimg2} src={IconComplete2} alt="" />
              <p className={styles.cardText}>
                서비스를 이용하기 전에<br />
                서비스 미리보기를 원하시면<br />
                아래 버튼을 클릭 해 주세요
              </p>
            </div>
            <button
              className={styles.cardButton}
              onClick={() => navigate('/preview')}
            >
              나중에 등록하고 서비스 미리보기
            </button>
          </div>
        </div>

        <div className={styles.footerSection}>
          <div className={styles.alertBox}>
            <img src={AlertIcon} alt="주의 아이콘" className={styles.alertIcon} />
            <p className={styles.alertText}>
              T-Nect 서비스는 <span className={styles.blue}>“도장 정보 등록”</span> 및 <span className={styles.blue}>“서비스 이용 신청”</span>을 완료하신 후 이용이 가능하며,<br />
              도장 정보를 등록하지 않으신 경우 일부 기능의 사용이 제한됩니다.
            </p>
          </div>
        </div>
      </div>
    </div >
  );
}
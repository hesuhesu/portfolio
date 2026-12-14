import SignupHeader from '../common/SignupHeader';
import AlertIcon from '../../../images/signup_alert.svg';
import TaekwondoImage from '../../../images/signup_taekwondo.svg';
import styles from './signupcomplete.module.css';
import IconComplete1 from '/assets/images/icon_complete1.png';
import IconComplete2 from '/assets/images/icon_complete2.png';
import useGoToNavigation from '../../../common/hooks/useGoToNavigation';
import { useTranslation } from 'react-i18next';

export default function SignUpComplete() {

  const { t } = useTranslation();

  const { goToNavigation } = useGoToNavigation();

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
            {t('serviceIntroAfterSignup1')}</span><br />
          {t('serviceIntroAfterSignup2')}<br />
          {t('serviceIntroAfterSignup3')}
        </h1>

        <div className={styles.cardContainer}>
          <div className={styles.card}>
            <div className={styles.cardimgtxt}>
              <img className={styles.cardimg1} src={IconComplete1} alt="" width={80} />
              <p className={styles.cardText}>
                {t('serviceIntroAfterSignup4')}<br />
                {t('serviceIntroAfterSignup5')}<br />
                {t('serviceIntroAfterSignup6')}
              </p>
            </div>
            <button
              className={styles.cardButton}
              onClick={() => goToNavigation('intro', {}, true)}
            >
              {t('goToRegisterGymInfo')}
            </button>
          </div>

          <div className={styles.card}>
            <div className={styles.cardimgtxt}>
              <img className={styles.cardimg2} src={IconComplete2} alt="" />
              <p className={styles.cardText}>
                {t('serviceIntroAfterSignup7')}<br />
                {t('serviceIntroAfterSignup8')}<br />
                {t('serviceIntroAfterSignup9')}
              </p>
            </div>
            <button
              className={styles.cardButton}
              onClick={() => navigate('/preview')}
            >
              {t('previewServiceLater')}
            </button>
          </div>
        </div>

        <div className={styles.footerSection}>
          <div className={styles.alertBox}>
            <img src={AlertIcon} alt="주의 아이콘" className={styles.alertIcon} />
            <p className={styles.alertText}>
              {t('serviceIntroAfterSignup10')}<span className={styles.blue}>{t('serviceIntroAfterSignup11')}</span>{t('serviceIntroAfterSignup12')}<span className={styles.blue}>{t('serviceIntroAfterSignup13')}</span>{t('serviceIntroAfterSignup14')}<br />
              {t('serviceIntroAfterSignup15')}
            </p>
          </div>
        </div>
      </div>
    </div >
  );
}
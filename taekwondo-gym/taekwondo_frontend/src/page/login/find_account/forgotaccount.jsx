import { useState } from 'react';
import SignupHeader from '../common/SignupHeader';
import styles from './forgotaccount.module.css';
import { usePostV1AuthEmailSearch } from '../../../hooks/master_management/usePostV1AuthEmailSearch';
import { usePostV1CommonSendSms } from '../../../hooks/common/usePostV1CommonSendSms';
import { usePostV1CommonSendSmsVerif } from '../../../hooks/common/usePostV1CommonSendSmsVerif';
import { usePostV1AuthResetPwd } from '../../../hooks/master_management/usePostV1AuthResetPwd';
import { formatPhoneNumber } from '../../../common/utils/formatPhoneNumber';
import useGoToNavigation from '../../../common/hooks/useGoToNavigation';
import { showToastAtom } from '../../../common/state';
import { useSetAtom } from 'jotai';
import { useTranslation } from 'react-i18next';


const ForgotAccount = () => {

  const { t } = useTranslation();

  const showToast = useSetAtom(showToastAtom);
  const { goToNavigation } = useGoToNavigation();
  const [emailForm, setEmailForm] = useState({
    phone: '',
    verificationCode: '',
    isVerified: false
  });
  const [passwordForm, setPasswordForm] = useState({
    phone: '',
    verificationCode: '',
    isVerified: false,
    newPassword: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [showRePassword, setShowRePassword ] = useState(false);
  const [emailResult, setEmailResult]  = useState([]);

  const { mutate: postV1CommonSendSms } = usePostV1CommonSendSms(); // 인증번호 발송
  const { mutate: postV1CommonSendSmsVerif } = usePostV1CommonSendSmsVerif(); // 인증번호 확인
  const { mutate: postV1AuthEmailSearch } = usePostV1AuthEmailSearch(); // 이메일 찾기
  const { mutate: postV1AuthResetPwd } = usePostV1AuthResetPwd(); // 비밀번호 재설정

  // 이메일 찾기 폼 핸들러
  const handleEmailFormChange = (e) => {
    const { name, value } = e.target;
    if (name === 'phone'){
      const formatted = formatPhoneNumber(value);

      setEmailForm(prev => ({
        ...prev,
        [name]: formatted
      }));
      return;
    }
    setEmailForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // 비밀번호 찾기 폼 핸들러
  const handlePasswordFormChange = (e) => {
    const { name, value } = e.target;
    if (name === 'phone'){
      const formatted = formatPhoneNumber(value);

      setPasswordForm(prev => ({
        ...prev,
        [name]: formatted
      }));
      return;
    }
    setPasswordForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // 이메일 인증번호 발송 핸들러
  const handleSendEmailVerification = () => {
    if (!/^\d{3}-\d{1,4}-\d{1,4}$|^\d{3}-\d{1,4}$|^\d{1,3}$/.test(emailForm?.phone)){
      showToast({
            string: t('invalidPhoneFormat'),
            type: 1, // 0: success, 1: error
          });
      return;
    }
    postV1CommonSendSms({sms_to: emailForm?.phone, sms_se: 'B'}, {
      onSuccess:(res) => {
        if (Number(res?.data?.code) === 1000){
          showToast({ string: t('smsCodeSend'), type: 0 });
          return;
        }
        showToast({
            string: t('sendCodeFailed'),
            type: 1,
          });
      },
      onError:() => {
        showToast({
            string: t('sendCodeFailed'),
            type: 1,
          });
      }
    });
  };

  // 비밀번호 인증번호 발송 핸들러
  const handleSendPassowrdVerification = () => {
    if (!/^\d{3}-\d{1,4}-\d{1,4}$|^\d{3}-\d{1,4}$|^\d{1,3}$/.test(passwordForm?.phone)){
      showToast({
            string: t('invalidPhoneFormat'),
            type: 1,
          });
      return;
    }
    postV1CommonSendSms({sms_to: passwordForm?.phone, sms_se: 'C'}, {
      onSuccess:(res) => {
        if (Number(res?.data?.code) === 1000){
          showToast({ string: t('smsCodeSend'), type: 0 });
          return;
        }
        showToast({
            string: t('sendCodeFailed'),
            type: 1,
          });
      },
      onError:() => {
        showToast({
            string: t('sendCodeFailed'),
            type: 1,
          });
      }
    });
  };

  // 이메일 찾기
  const handleFindEmail = () => {
    console.log(emailForm);
    postV1CommonSendSmsVerif({sms_to: emailForm?.phone, sms_se: "B", sms_cert_cd: emailForm?.verificationCode }, {
      onSuccess:(res) => {
        if (Number(res?.data?.code) === 1000){
           postV1AuthEmailSearch({sms_to: emailForm?.phone, sms_se: "B", sms_cert_cd: emailForm?.verificationCode }, {
            onSuccess:(res) => {
            if (Number(res?.data?.code) === 1000){
              setEmailResult(res?.data?.data);
              setShowResult(true);
              setErrors([]);
              return;
              } 
            }, onError:() => {
              showToast({
                string: t('codeMismatch'),
                type: 1,
              });
            }
          });
          return;
        }
      },
      onError:() => {
        showToast({
                string: t('codeMismatch'),
                type: 1,
              });
      }
    })
  }

  // 비밀번호 재설정
  const handleFindPassword = () => {
    console.log(passwordForm);
    postV1CommonSendSmsVerif({sms_to: passwordForm?.phone, sms_se: "C", sms_cert_cd: passwordForm?.verificationCode }, {
      onSuccess:(res) => {
        if (Number(res?.data?.code) === 1000){
          setShowRePassword(true);
          return;
        }
        showToast({
                string: t('codeMismatch'),
                type: 1,
              });
      },
      onError:() => {
        showToast({
                string: t('codeMismatch'),
                type: 1,
              });
      }
    })
  }

  const handleResetPassword = () => {
    if (passwordForm?.newPassword?.trim() !== passwordForm?.confirmPassword?.trim()){
      showToast({
            string: t('NotMatchPwd'),
            type: 1,
          });
      return;
    }
    postV1AuthResetPwd({sms_to: passwordForm?.phone, sms_se: "C", sms_cert_cd: passwordForm?.verificationCode, pswd: passwordForm?.newPassword }, {
      onSuccess:(res) => {
        if (Number(res?.data?.code) === 1000){
          goToNavigation('intro', {}, true);
          return;
        }
        showToast({
            string: t('resetPwFailed'),
            type: 1,
          });
      },
      onError:() => {
        showToast({
            string: t('resetPwFailed'),
            type: 1,
          });
      }
    })
  }

  return (
    <div className={styles.container}>
      <SignupHeader />
      <main className={styles.main}>
        <div className={styles.formContainer}>
          {/* 이메일/아이디 찾기 카드 */}
          <div className={styles.card}>
            <h1 className={styles.sectionTitle}>{t('findEmailButt')}</h1>
            <div className={styles.formContent}>
              {/* 휴대폰 인증 */}
              <div className={styles.formGroup}>
                <div className={styles.labelWrapper}>
                  <label className={styles.inputLabel}>{t('phoneVerifi')}</label>
                </div>
                <div className={styles.inputWithButton}>
                  <input
                    type="tel"
                    name="phone"
                    value={emailForm.phone}
                    onChange={handleEmailFormChange}
                    placeholder= {t('enterPhoneNo')}
                    className={`${styles.textInput} ${errors.phone ? styles.inputError : ''}`}
                  />
                  <button
                    type="button"
                    onClick={handleSendEmailVerification}
                    className={styles.verificationButton}
                  >
                    {t('sendCode')}
                  </button>
                </div>
                {errors.phone && <p className={styles.errorText}>{errors.phone}</p>}
              </div>
              {/* 인증번호 입력 */}
              <div className={styles.formGroup}>
                <div className={styles.labelWrapper}>
                  <label className={styles.inputLabel}>{t('enterVerifiCode')}</label>
                </div>
                <input
                  type="text"
                  name="verificationCode"
                  value={emailForm.verificationCode}
                  onChange={handleEmailFormChange}
                  placeholder= {t('verifyPlaceholder')}
                  className={`${styles.textInput} ${errors.verification ? styles.inputError : ''}`}
                />
                {errors.verification && <p className={styles.errorText}>{errors.verification}</p>}
              </div>
              {/* 이메일 찾기 버튼 */}
              {!showResult && 
              <button
                type="button"
                onClick={handleFindEmail}
                className={styles.primaryButton}
              >
                {t('findEmailButt')}
              </button>
              }
              {/* 조회 결과 안내 박스 */}
              {showResult && (
                <>
                {errors.verification && <p className={styles.errorText}>{errors.verification}</p>}
                <div className="msg_success mt-10px"><img className="me-10px" src={`${import.meta.env.VITE_URL_PATH}/assets/icons/toast_icon_success.png`} alt="" />{t('verifiComplete')}</div>
                  <div className={styles.resultBox}>
                    <div className={styles.resultTitle}>{t('accountResult')} {emailResult?.length !== 0 ? 1 : 0}{t('accountResult2')}</div>
                    <div className={styles.resultEmail}>{emailResult?.info}</div>
                  </div>
                  <button
                    type="button"
                    className={styles.primaryButton}
                    style={{ marginTop: '24px' }}
                    onClick={() => goToNavigation('login_master', {}, true)}
                  >
                    {t('goToLogin')}
                  </button>
                </>
              )}
            </div>
          </div>

          {/* 비밀번호 재설정 카드 */}
          <div className={styles.card}>
            <h1 className={styles.sectionTitle}>{t('resetPw')}</h1>
            <div className={styles.formContent}>
              {/* 휴대폰 인증 */}
              <div className={styles.formGroup}>
                <div className={styles.labelWrapper}>
                  <label className={styles.inputLabel}>{t('phoneVerifi')}</label>
                </div>
                <div className={styles.inputWithButton}>
                  <input
                    type="tel"
                    name="phone"
                    value={passwordForm.phone}
                    onChange={handlePasswordFormChange}
                    placeholder={t('enterPhoneNo')}
                    className={`${styles.textInput} ${errors.phone ? styles.inputError : ''}`}
                  />
                  <button
                    type="button"
                    onClick={handleSendPassowrdVerification}
                    className={styles.verificationButton}
                  >
                    {t('sendCode')}
                  </button>
                </div>
                {errors.phone && <p className={styles.errorText}>{errors.phone}</p>}
              </div>
              {/* 인증번호 입력 */}
              <div className={styles.formGroup}>
                <div className={styles.labelWrapper}>
                  <label className={styles.inputLabel}>{t('enterVerifiCode')}</label>
                </div>
                <input
                  type="text"
                  name="verificationCode"
                  value={passwordForm.verificationCode}
                  onChange={handlePasswordFormChange}
                  placeholder= {t('verifyPlaceholder')}
                  className={`${styles.textInput} ${errors.verification ? styles.inputError : ''}`}
                />
              </div>
              {!showRePassword &&
              <button
                type="button"
                className={styles.primaryButton}
                onClick={handleFindPassword}
              >
                {t('findPwButt')}
              </button>
              }
              {/* 새 비밀번호 입력 */}
              {
                showRePassword && 
                <>
                {errors.verification && <p className={styles.errorText}>{errors.verification}</p>}
                <div className="msg_success mt-10px">
                  <img className="me-10px" src={`${import.meta.env.VITE_URL_PATH}/assets/icons/toast_icon_success.png`} alt="" />
                    {t('verifDoneSetPassword')}
                </div>
                <div className={styles.formGroup}>
                              <div className={styles.labelWrapper}>
                                <label className={styles.inputLabel}>{t('resetPw')}</label>
                              </div>
                              <input
                                type="password"
                                name="newPassword"
                                value={passwordForm.newPassword}
                                onChange={handlePasswordFormChange}
                                placeholder= {t('pwPlaceholder2')}
                                className={`form-control h-55px`}
                              />
                            </div>
                            <div className={styles.formGroup}>
                              <div className={styles.labelWrapper}>
                                <label className={styles.inputLabel}>{t('rePwLabel')}</label>
                              </div>
                              <input
                                type="password"
                                name="confirmPassword"
                                value={passwordForm.confirmPassword}
                                onChange={handlePasswordFormChange}
                                placeholder= {t('rePwLabel')}
                                className={`form-control h-55px`}
                              />
                            </div>
                            <button
                              type="button"
                              className={styles.primaryButton}
                              onClick={handleResetPassword}
                            >
                              {t('resetPw')}
                            </button>
                  </>
              }
            </div>
          </div>
        </div>
      </main>
      {/* 토스트 메시지 */}
      {/* {showEmailToast && (
        <div className={styles.toast}>
          <div className={styles.toastIcon}>
            <div className={styles.toastIconInner}></div>
          </div>
          <p className={styles.toastText}>입력하신 전화번호로 인증 코드가 전송되었습니다.</p>
        </div>
      )}
      {showPasswordToast && (
        <div className={styles.toast}>
          <div className={styles.toastIcon}>
            <div className={styles.toastIconInner}></div>
          </div>
          <p className={styles.toastText}>입력하신 전화번호로 인증 코드가 전송되었습니다.</p>
        </div>
      )} */}
    
    </div>
  );
};

export default ForgotAccount;

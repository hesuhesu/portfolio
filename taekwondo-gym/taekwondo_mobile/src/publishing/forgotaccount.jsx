import { useState } from 'react';
import styles from './forgotaccount.module.css';
import SignupHeader from './signup_header.jsx';
import { usePostV1AuthEmailSearch } from '../hooks/master_management/usePostV1AuthEmailSearch';
import { usePostV1CommonSendSms } from '../hooks/common/usePostV1CommonSendSms';
import { usePostV1CommonSendSmsVerif } from '../hooks/common/usePostV1CommonSendSmsVerif';
import { usePostV1AuthResetPwd } from '../hooks/master_management/usePostV1AuthResetPwd';
import { formatPhoneNumber } from '../common/utils/formatPhoneNumber';
import useGoToNavigation from '../common/hooks/useGoToNavigation';
import { showToastAtom } from '../common/state';
import { useSetAtom } from 'jotai';

const ForgotAccount = () => {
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

  const { mutate: postV1CommonSendSms } = usePostV1CommonSendSms();
  const { mutate: postV1CommonSendSmsVerif } = usePostV1CommonSendSmsVerif();
  const { mutate: postV1AuthEmailSearch } = usePostV1AuthEmailSearch();
  const { mutate: postV1AuthResetPwd } = usePostV1AuthResetPwd();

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
            string: '휴대폰 형식에 맞지 않음.',
            type: 1, // 0: success, 1: error
          });
      return;
    }
    postV1CommonSendSms({sms_to: emailForm?.phone, sms_se: 'B'}, {
      onSuccess:(res) => {
        if (Number(res?.data?.code) === 1000){
          showToast({ string: '입력하신 전화번호로 인증코드가 전송되었습니다.' });
          return;
        }
        console.log("이메일");
        showToast({
            string: '입력하신 전화번호로 인증 코드 전송에 실패하였습니다.',
            type: 1,
          });
      },
      onError:() => {
        showToast({
            string: '입력하신 전화번호로 인증 코드 전송에 실패하였습니다.',
            type: 1,
          });
      }
    });
  };

  // 비밀번호 인증번호 발송 핸들러
  const handleSendPassowrdVerification = () => {
    if (!/^\d{3}-\d{1,4}-\d{1,4}$|^\d{3}-\d{1,4}$|^\d{1,3}$/.test(passwordForm?.phone)){
      showToast({
            string: '휴대폰 형식에 맞지 않음.',
            type: 1,
          });
      return;
    }
    postV1CommonSendSms({sms_to: passwordForm?.phone, sms_se: 'C'}, {
      onSuccess:(res) => {
        if (Number(res?.data?.code) === 1000){
          showToast({ string: '입력하신 전화번호로 인증코드가 전송되었습니다.', });
          return;
        }
        console.log("비밀번호");
        showToast({
            string: '입력하신 전화번호로 인증 코드 전송에 실패하였습니다.',
            type: 1,
          });
      },
      onError:() => {
        showToast({
            string: '입력하신 전화번호로 인증 코드 전송에 실패하였습니다.',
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
                string: '인증 번호가 일치하지 않습니다.',
                type: 1,
              });
            }
          });
          return;
        }
      },
      onError:() => {
        showToast({
                string: '인증 번호가 일치하지 않습니다.',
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
                string: '인증 정보가 일치하지 않습니다',
                type: 1,
              });
      },
      onError:() => {
        showToast({
                string: '인증 정보가 일치하지 않습니다',
                type: 1,
              });
      }
    })
  }

  const handleResetPassword = () => {
    if (passwordForm?.newPassword?.trim() !== passwordForm?.confirmPassword?.trim()){
      showToast({
            string: '비밀번호가 일치하지 않습니다.',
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
            string: '비밀번호 재설정 실패',
            type: 1,
          });
      },
      onError:() => {
        showToast({
            string: '비밀번호 재설정 실패',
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
            <h1 className={styles.sectionTitle}>이메일 찾기</h1>
            <div className={styles.formContent}>
              {/* 휴대폰 인증 */}
              <div className={styles.formGroup}>
                <div className={styles.labelWrapper}>
                  <label className={styles.inputLabel}>휴대폰 인증</label>
                </div>
                <div className={styles.inputWithButton}>
                  <input
                    type="tel"
                    name="phone"
                    value={emailForm.phone}
                    onChange={handleEmailFormChange}
                    placeholder="휴대폰 번호 입력"
                    className={`${styles.textInput} ${errors.phone ? styles.inputError : ''}`}
                  />
                  <button
                    type="button"
                    onClick={handleSendEmailVerification}
                    className={styles.verificationButton}
                  >
                    인증 코드 전송
                  </button>
                </div>
                {errors.phone && <p className={styles.errorText}>{errors.phone}</p>}
              </div>
              {/* 인증번호 입력 */}
              <div className={styles.formGroup}>
                <div className={styles.labelWrapper}>
                  <label className={styles.inputLabel}>인증번호 입력</label>
                </div>
                <input
                  type="text"
                  name="verificationCode"
                  value={emailForm.verificationCode}
                  onChange={handleEmailFormChange}
                  placeholder="[인증하기]를 누른 후, 휴대폰으로 전송된 6자리 인증번호를 입력"
                  className={`${styles.textInput} ${errors.verification ? styles.inputError : ''}`}
                />
                {errors.verification && <p className={styles.errorText}>{errors.verification}</p>}
              </div>
              {/* 이메일 찾기 버튼 */}
              <button
                type="button"
                onClick={handleFindEmail}
                className={styles.primaryButton}
              >
                이메일 찾기
              </button>
              {/* 조회 결과 안내 박스 */}
              {showResult && (
                <>
                  <div className={styles.resultBox}>
                    <div className={styles.resultTitle}>조회결과 계정 {emailResult?.length !== 0 ? 1 : 0}개가 있습니다.</div>
                    <div className={styles.resultEmail}>{emailResult?.info}</div>
                  </div>
                  <button
                    type="button"
                    className={styles.primaryButton}
                    style={{ marginTop: '24px' }}
                    onClick={() => window.location.href = '/login'}
                  >
                    이메일 찾기
                  </button>
                </>
              )}
            </div>
          </div>

          {/* 비밀번호 재설정 카드 */}
          <div className={styles.card}>
            <h1 className={styles.sectionTitle}>비밀번호 재설정</h1>
            <div className={styles.formContent}>
              {/* 휴대폰 인증 */}
              <div className={styles.formGroup}>
                <div className={styles.labelWrapper}>
                  <label className={styles.inputLabel}>휴대폰 인증</label>
                </div>
                <div className={styles.inputWithButton}>
                  <input
                    type="tel"
                    name="phone"
                    value={passwordForm.phone}
                    onChange={handlePasswordFormChange}
                    placeholder="휴대폰 번호 입력"
                    className={`${styles.textInput} ${errors.phone ? styles.inputError : ''}`}
                  />
                  <button
                    type="button"
                    onClick={handleSendPassowrdVerification}
                    className={styles.verificationButton}
                  >
                    인증 코드 전송
                  </button>
                </div>
                {errors.phone && <p className={styles.errorText}>{errors.phone}</p>}
              </div>
              {/* 인증번호 입력 */}
              <div className={styles.formGroup}>
                <div className={styles.labelWrapper}>
                  <label className={styles.inputLabel}>인증번호 입력</label>
                </div>
                <input
                  type="text"
                  name="verificationCode"
                  value={passwordForm.verificationCode}
                  onChange={handlePasswordFormChange}
                  placeholder="[인증하기]를 누른 후, 휴대폰으로 전송된 6자리 인증번호를 입력"
                  className={`${styles.textInput} ${errors.verification ? styles.inputError : ''}`}
                />
                {errors.verification && <p className={styles.errorText}>{errors.verification}</p>}
              </div>
              <button
                type="button"
                className={styles.primaryButton}
                onClick={handleFindPassword}
              >
                비밀번호 찾기
              </button>

              {/* 새 비밀번호 입력 */}
              {
                showRePassword && 
                <>
                <div className={styles.formGroup}>
                              <div className={styles.labelWrapper}>
                                <label className={styles.inputLabel}>비밀번호 재설정</label>
                              </div>
                              <input
                                type="password"
                                name="newPassword"
                                value={passwordForm.newPassword}
                                onChange={handlePasswordFormChange}
                                placeholder="8~20자리의 숫자, 영문, 특수문자 조합"
                                className={`form-control h-55px`}
                              />
                            </div>
                            <div className={styles.formGroup}>
                              <div className={styles.labelWrapper}>
                                <label className={styles.inputLabel}>비밀번호 재입력</label>
                              </div>
                              <input
                                type="password"
                                name="confirmPassword"
                                value={passwordForm.confirmPassword}
                                onChange={handlePasswordFormChange}
                                placeholder="비밀번호 재입력"
                                className={`form-control h-55px`}
                              />
                            </div>
                            <button
                              type="button"
                              className={styles.primaryButton}
                              onClick={handleResetPassword}
                            >
                              비밀번호 재설정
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

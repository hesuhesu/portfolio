import React, { useState } from 'react';
import styles from './forgotaccount.module.css';
import SignupHeader from './signup_header.jsx';

const ForgotAccount3 = () => {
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
  const [showToast, setShowToast] = useState(false);
  const [showResult, setShowResult] = useState(false);

  // 이메일 찾기 폼 핸들러
  const handleEmailFormChange = (e) => {
    const { name, value } = e.target;
    setEmailForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // 비밀번호 찾기 폼 핸들러
  const handlePasswordFormChange = (e) => {
    const { name, value } = e.target;
    setPasswordForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // 인증번호 발송 핸들러
  const handleSendVerification = () => {
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  // 계정 찾기 처리
  const handleFindAccount = () => {
    setShowResult(true);
    setErrors([]);
  };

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
                    onClick={handleSendVerification}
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
                <div className="msg_success mt-10px"><img className="me-10px" src={`${import.meta.env.VITE_URL_PATH}/assets/icons/toast_icon_success.png`} alt="" />인증이 완료되었습니다. 확인된 정보를 아래에서 확인해 주세요.</div>

                <div className="accounts_found">
                  <div>조회결과 계정 <span>1개</span>가 있습니다.</div>
                  <div>t***@assembrix.co.kr</div>
                </div>

              </div>

              {/* 이메일 찾기 버튼 */}
              <button
                type="button"
                onClick={handleFindAccount}
                className={styles.primaryButton}
              >
                로그인하러 가기
              </button>
              {/* 조회 결과 안내 박스 */}
              {showResult && (
                <>
                  <div className={styles.resultBox}>
                    <div className={styles.resultTitle}>조회결과 계정 1개가 있습니다.</div>
                    <div className={styles.resultEmail}>t***@assembrix.co.kr</div>
                  </div>
                  <button
                    type="button"
                    className={styles.primaryButton}
                    style={{ marginTop: '24px' }}
                    onClick={() => window.location.href = '/login'}
                  >
                    로그인하러 가기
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
                    onClick={handleSendVerification}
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
                <div className="msg_success mt-10px"><img className="me-10px" src={`${import.meta.env.VITE_URL_PATH}/assets/icons/toast_icon_success.png`} alt="" />인증이 완료되었습니다. 비밀번호를 재설정해 주세요.</div>
              </div>

              {/* 새 비밀번호 입력 */}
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
              {/* 새 비밀번호 재입력 */}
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
              {/* 비밀번호 재설정 버튼 */}
              <button
                type="button"
                className={styles.primaryButton}
                disabled
              >
                비밀번호 재설정
              </button>
            </div>
          </div>
        </div>
      </main>
      {/* 토스트 메시지 */}
      {showToast && (
        <div className={styles.toast}>
          <div className={styles.toastIcon}>
            <div className={styles.toastIconInner}></div>
          </div>
          <p className={styles.toastText}>입력하신 이메일로 인증 코드가 전송되었습니다.</p>
        </div>
      )}
    </div>
  );
};

export default ForgotAccount3;

import { useState } from 'react';
import SignupHeader from './login_header.jsx';
import styles from './signup.module.css';
import useGoToNavigation from '../common/hooks/useGoToNavigation';
import { usePostV1CommonSendEmail } from '../hooks/common/usePostV1CommonSendEmail';
import { usePostV1CommonSendEmailVerif } from '../hooks/common/usePostV1CommonSendEmailVerif';
import { usePostV1CommonSendSms } from '../hooks/common/usePostV1CommonSendSms';
import { usePostV1CommonSendSmsVerif } from '../hooks/common/usePostV1CommonSendSmsVerif';
import { usePostV1AuthJoin } from '../hooks/master_management/usePostV1AuthJoin';
import OpenEye from '/assets/icons/icon_eye.png';
import CloseEye from '/assets/icons/eye_closed_icon.png';
import { useSetAtom } from 'jotai';
import { showToastAtom } from '../common/state/index';

const Signup2 = () => {
  const showToast = useSetAtom(showToastAtom);
  const { goToNavigation } = useGoToNavigation();
  const [formData, setFormData] = useState({
    g_master_eml: '',
    g_master_telno: '',
    g_master_pswd: '',
    passwordConfirm: '',
    g_master_last_nm: '',
    g_master_frst_nm: '',
    g_master_gender: 'X',
    g_master_brth_ymd: '',
    eml_cert_cd: '',
    sms_cert_cd: '',
    allTerms: false,
    agree_service_yn: 'N',
    agree_privacy_yn: 'N',
    agree_marketing_yn: 'N'
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [sendEmail, setSendEmail] = useState(false);
  const [sendSms, setSendSms] = useState(false);
  const [accessEmail, setAccessEmail] = useState(false);
  const [accessSms, setAccessSms] = useState(false);

  const { mutate: PostV1CommonSendEmail } = usePostV1CommonSendEmail();
  const { mutate: PostV1CommonSendEmailVerif } = usePostV1CommonSendEmailVerif();
  const { mutate: PostV1CommonSendSms } = usePostV1CommonSendSms();
  const { mutate: PostV1CommonSendSmsVerif } = usePostV1CommonSendSmsVerif();
  const { mutate: PostV1AuthJoin } = usePostV1AuthJoin();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === 'allTerms') {
      const yn = checked ? 'Y' : 'N';
      setFormData(prev => ({
        ...prev,
        allTerms: checked,
        agree_service_yn: yn,
        agree_privacy_yn: yn,
        agree_marketing_yn: yn
      }));
    } else if (
      name === 'agree_service_yn' ||
      name === 'agree_privacy_yn' ||
      name === 'agree_marketing_yn'
    ) {
      setFormData(prev => ({
        ...prev,
        [name]: checked ? 'Y' : 'N'
      }));
    } else if (name === 'g_master_telno') {
      // 숫자만 추출
      let digits = value.replace(/\D/g, '');

      // 최대 11자리까지만 허용
      if (digits.length > 11) {
        digits = digits.slice(0, 11);
      }

      // 하이픈 포맷 적용
      let formatted = digits;
      if (digits.length > 3 && digits.length <= 7) {
        formatted = `${digits.slice(0, 3)}-${digits.slice(3)}`;
      } else if (digits.length > 7) {
        formatted = `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
      }

      setFormData(prev => ({
        ...prev,
        [name]: formatted
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!accessEmail || !accessSms) {
      alert('이메일과 휴대폰 인증을 거친 후 회원가입 바랍니다!');
    }

    if (!formData.g_master_eml.trim()) {
      newErrors.g_master_eml = '이메일을 입력해주세요.';
    } else if (!/\S+@\S+\.\S+/.test(formData.g_master_eml)) {
      newErrors.g_master_eml = '올바른 이메일 형식이 아닙니다.';
    }

    if (!formData.g_master_telno.trim()) {
      newErrors.g_master_telno = '휴대폰 번호를 입력해주세요.';
    } else if (!/^\d{3}-\d{1,4}-\d{1,4}$|^\d{3}-\d{1,4}$|^\d{1,3}$/.test(formData.g_master_telno)) {
      newErrors.g_master_telno = '휴대폰 번호 양식과 일치하지 않습니다 ex) 010-1234-5678';
    }

    if (!formData.g_master_pswd) {
      newErrors.g_master_pswd = '비밀번호를 입력해주세요.';
    } else if (!/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,20}$/.test(formData.g_master_pswd)) {
      newErrors.g_master_pswd = '8~20자리의 숫자, 영문, 특수문자를 조합해주세요.';
    }

    if (formData.g_master_pswd !== formData.passwordConfirm) {
      newErrors.passwordConfirm = '비밀번호가 일치하지 않습니다.';
    }

    if (!formData.g_master_last_nm.trim()) {
      newErrors.g_master_last_nm = '성을 입력해주세요.';
    }

    if (!formData.g_master_frst_nm.trim()) {
      newErrors.g_master_frst_nm = '이름을 입력해주세요.';
    }

    if (!formData.g_master_gender) {
      newErrors.g_master_gender = '성별을 선택해주세요.';
    }

    if (!formData.g_master_brth_ymd) {
      newErrors.g_master_brth_ymd = '생년월일을 선택해주세요.';
    }

    if (formData.agree_service_yn !== 'Y') {
      newErrors.agree_service_yn = '서비스 이용약관에 동의해주세요.';
    }

    if (formData.agree_privacy_yn !== 'Y') {
      newErrors.agree_privacy_yn = '개인정보 수집/이용에 동의해주세요.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // 인증 코드 전송
  const handleSendEmail = () => {
    if (!formData.g_master_eml.trim()) {
      setErrors({ ...errors, g_master_eml: '이메일을 입력해주세요.' })
      return;
    } else if (!/\S+@\S+\.\S+/.test(formData.g_master_eml)) {
      setErrors({ ...errors, g_master_eml: '올바른 이메일 형식이 아닙니다.' })
      return;
    }
    showToast({
      string: '입력하신 이메일로 인증코드가 전송되었습니다.',
      type: 0, // 0: success, 1: error
    });
    setErrors({ ...errors, g_master_eml: '' });
    setAccessEmail(false); // 만약 인증 완료였다면 다시 미 인증으르 갱신함
    setFormData({ ...formData, eml_cert_cd: '' });
    setSendEmail(true);
    PostV1CommonSendEmail({ eml_to: formData?.g_master_eml, eml_se: "A" });
  }

  const handleSendSms = () => {
    if (!formData.g_master_telno.trim()) {
      setErrors({ ...errors, g_master_telno: '휴대폰 번호를 입력해주세요.' })
      return;
    }
    showToast({
      string: '입력하신 전화번호로 인증코드가 전송되었습니다.',
      type: 0, // 0: success, 1: error
    });
    setErrors({ ...errors, g_master_telno: '' });
    setAccessSms(false);
    setFormData({ ...formData, sms_cert_cd: '' });
    setSendSms(true);
    PostV1CommonSendSms({ sms_to: formData?.g_master_telno, sms_se: "A" });
    
  }

  // 인증 확인
  const handleVerifEmail = () => {
    PostV1CommonSendEmailVerif({ eml_to: formData?.g_master_eml, eml_cert_cd: formData?.eml_cert_cd, eml_se: "A" }, {
      onSuccess: (res) => {
        if (Number(res?.data?.code) === 1000) {
          setAccessEmail(true);
          return;
        }
      }, onError: () => {

      }
    });
  }

  const handleVerifSms = () => {
    PostV1CommonSendSmsVerif({ sms_to: formData?.g_master_telno, sms_cert_cd: formData?.sms_cert_cd, sms_se: "A" }, {
      onSuccess: (res) => {
        if (Number(res?.data?.code) === 1000) {
          setAccessSms(true);
          return;
        }
      }, onError: () => {

      }
    });
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      PostV1AuthJoin(formData, {
        onSuccess: (res) => {
          if (Number(res?.data?.code) === 1000) {
            goToNavigation('signup_complete', {}, false);
            return;
          }
          console.log(formData);
        }, onError: () => {
          console.log(formData);
        }
      })
      // goToNavigation('/signup_complete', {}, false);
    }
  };

  return (
    <>
      <div className={styles.signupContainer}>
        <SignupHeader />
        <main className="max-w-[1920px] mx-auto w-full px-10">
          <div className={styles.signupContent}>
            <h1 className={styles.title}>도장 운영자 회원가입</h1>

            <form onSubmit={handleSubmit}>
              <div className={styles.formGroup}>
                <div className={styles.formLabel}>
                  <label htmlFor="g_master_eml" className={styles.labelText}>이메일</label>
                  <div className={styles.requiredDot} />
                </div>
                <div className="flex gap-10px">
                  <input
                    type="email"
                    id="g_master_eml"
                    name="g_master_eml"
                    value={formData.g_master_eml}
                    onChange={handleChange}
                    placeholder="로그인에 사용할 이메일주소를 입력"
                    className={`form-control flex-1 ${errors.g_master_eml ? 'error' : ''}`}
                  />
                  <button
                    type="button"
                    className={styles.secondaryButton}
                    onClick={handleSendEmail}
                  >
                    인증 코드 전송
                  </button>
                </div>
                {sendEmail &&
                  <div className="flex gap-10px">
                    <input
                      type="text"
                      name="eml_cert_cd"
                      placeholder="이메일 인증 코드"
                      className={`form-control flex-1`}
                      onChange={handleChange}
                      value={formData?.eml_cert_cd}
                      disabled={accessEmail}
                    />
                    <button
                      type="button"
                      className={styles.secondaryButton}
                      onClick={handleVerifEmail}
                      disabled={accessEmail}
                    >
                      {accessEmail ? '인증 완료' : '인증 하기'}
                    </button>
                  </div>
                }
                {errors.g_master_eml && <p className={styles.errorMessage}>{errors.g_master_eml}</p>}
              </div>

              <div className={styles.formGroup}>
                <div className={styles.formLabel}>
                  <label htmlFor="g_master_telno" className={styles.labelText}>휴대폰 번호</label>
                  <div className={styles.requiredDot} />
                </div>
                <div className="flex gap-10px">
                  <input
                    type="tel"
                    id="g_master_telno"
                    name="g_master_telno"
                    value={formData.g_master_telno}
                    onChange={handleChange}
                    placeholder="휴대폰 번호 입력 후 [인증 코드 발송] 버튼 클릭"
                    className={`form-control flex-1 ${errors.g_master_telno ? 'error' : ''}`}
                  />
                  <button
                    type="button"
                    className={styles.secondaryButton}
                    onClick={handleSendSms}
                  >
                    인증 코드 전송
                  </button>
                </div>
                {sendSms &&
                  <div className="flex gap-10px">
                    <input
                      type="text"
                      name="sms_cert_cd"
                      placeholder="전화번호 인증 코드"
                      className={`form-control flex-1`}
                      value={formData.sms_cert_cd}
                      onChange={handleChange}
                      disabled={accessSms}
                    />
                    <button
                      type="button"
                      className={styles.secondaryButton}
                      onClick={handleVerifSms}
                      disabled={accessSms}
                    >
                      {accessSms ? '인증 완료' : '인증 하기'}
                    </button>
                  </div>
                }
                {errors.g_master_telno && <p className={styles.errorMessage}>{errors.g_master_telno}</p>}
              </div>

              <div className={styles.formGroup}>
                <div className={styles.formLabel}>
                  <label htmlFor="g_master_pswd" className={styles.labelText}>비밀번호</label>
                  <div className={styles.requiredDot} />
                </div>

                <div className={`input-group input ${errors.g_master_pswd ? 'error' : ''}`}>
                  <input
                    placeholder="8~20자리의 숫자, 영문, 특수문자 조합"
                    className="form-control border-end-0"
                    id="g_master_pswd"
                    name="g_master_pswd"
                    type={showPassword ? "text" : "password"}
                    value={formData.g_master_pswd}
                    onChange={handleChange}
                  />
                  <span
                    className="input-group-text w-46px bg_fff"
                    role="button"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    <img src={showPassword ? CloseEye : OpenEye} alt={showPassword ? "Hide password" : "Show password"} />
                  </span>
                </div>
                {/* <input
                  type="password"
                  id="g_master_pswd"
                  name="g_master_pswd"
                  value={formData.g_master_pswd}
                  onChange={handleChange}
                  placeholder="8~20자리의 숫자, 영문, 특수문자 조합"
                  className={`${styles.input} ${errors.g_master_pswd ? styles.inputError : ''}`}
                /> */}
                {errors.g_master_pswd && <p className={styles.errorMessage}>{errors.g_master_pswd}</p>}
              </div>

              <div className={styles.formGroup}>
                <div className={styles.formLabel}>
                  <label htmlFor="passwordConfirm" className={styles.labelText}>비밀번호 재입력</label>
                  <div className={styles.requiredDot} />
                </div>
                <div className={`input-group input ${errors.passwordConfirm ? 'error' : ''}`}>
                  <input placeholder="비밀번호 재입력"
                    className="form-control border-end-0"
                    id="passwordConfirm"
                    name="passwordConfirm"
                    value={formData.passwordConfirm}
                    onChange={handleChange}
                    type={showConfirmPassword ? "text" : "password"}
                  />
                  <span className="input-group-text w-46px bg_fff" role="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                    <img src={showConfirmPassword ? CloseEye : OpenEye} alt={showConfirmPassword ? "Hide password" : "Show password"} />
                  </span>
                </div>
                {/* <input
                type="password"
                id="passwordConfirm"
                name="passwordConfirm"
                value={formData.passwordConfirm}
                onChange={handleChange}
                placeholder="비밀번호 재입력"
                className={`${styles.input} ${errors.passwordConfirm ? styles.inputError : ''}`}
              /> */}
                {errors.passwordConfirm && <p className={styles.errorMessage}>{errors.passwordConfirm}</p>}
              </div>

              <div className={styles.inputRow}>
                <div className={`${styles.formGroup} ${styles.halfWidth}`}>
                  <div className={styles.formLabel}>
                    <label htmlFor="g_master_last_nm" className={styles.labelText}>성</label>
                    <div className={styles.requiredDot} />
                  </div>
                  <input
                    type="text"
                    id="g_master_last_nm"
                    name="g_master_last_nm"
                    value={formData.g_master_last_nm}
                    onChange={handleChange}
                    placeholder="성 입력"
                    className={`form-control ${errors.g_master_last_nm ? 'error' : ''}`}
                  />
                  {errors.g_master_last_nm && <p className={styles.errorMessage}>{errors.g_master_last_nm}</p>}
                </div>

                <div className={`${styles.formGroup} ${styles.halfWidth}`}>
                  <div className={styles.formLabel}>
                    <label htmlFor="g_master_frst_nm" className={styles.labelText}>이름</label>
                    <div className={styles.requiredDot} />
                  </div>
                  <input
                    type="text"
                    id="g_master_frst_nm"
                    name="g_master_frst_nm"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="이름 입력"
                    className={`form-control ${errors.g_master_frst_nm ? 'error' : ''}`}
                  />
                  {errors.g_master_frst_nm && <p className={styles.errorMessage}>{errors.g_master_frst_nm}</p>}
                </div>
              </div>

              <div className={styles.inputRow}>
                <div className={`${styles.formGroup} ${styles.halfWidth}`}>
                  <div className={styles.formLabel}>
                    <label htmlFor="g_master_gender" className={styles.labelText}>성별</label>
                    <div className={styles.requiredDot} />
                  </div>
                  <select
                    id="g_master_gender"
                    name="g_master_gender"
                    onChange={handleChange}
                    value={formData?.g_master_gender}
                    className={`${styles.input} ${errors.g_master_gender ? 'error' : ''} form-select`}
                  >
                    <option value="M">남</option>
                    <option value="F">여</option>
                    <option value="X">선택안함</option>
                  </select>
                  {errors.g_master_gender && <p className={styles.errorMessage}>{errors.g_master_gender}</p>}
                </div>

                <div className={`${styles.formGroup} ${styles.halfWidth}`}>
                  <div className={styles.formLabel}>
                    <label htmlFor="g_master_brth_ymd" className={styles.labelText}>생년월일</label>
                    <div className={styles.requiredDot} />
                  </div>
                  <div className={`input-group ${errors.g_master_brth_ymd ? 'error' : ''}`}>
                    <span className="input-group-text date m-0" role="button" onClick={(e) => e.currentTarget.nextElementSibling.showPicker()}>
                      <img src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_input_calendar.png`} alt="" />
                    </span>
                    <input placeholder="날짜 선택"
                      type="date"
                      className="form-control ps-0 border-start-0"
                      id="g_master_brth_ymd"
                      name="g_master_brth_ymd"
                      value={formData.g_master_brth_ymd}
                      onChange={handleChange}
                      onFocus="this.showPicker()"
                    />
                  </div>
                  {/* <input
                  type="date"
                  id="g_master_brth_ymd"
                  name="g_master_brth_ymd"
                  value={formData.g_master_brth_ymd}
                  onChange={handleChange}
                  placeholder="날짜 선택"
                  className={`${styles.input} ${errors.g_master_brth_ymd ? styles.inputError : ''}`}
                /> */}
                  {errors.g_master_brth_ymd && <p className={styles.errorMessage}>{errors.g_master_brth_ymd}</p>}
                </div>
              </div>

              <div className="divider my-40px"></div>

              <div className={styles.termsSection}>
                <h2 className={styles.sectionTitle}>이용약관 동의</h2>
                <div className={styles.termsItem}>
                  <div className="form-check">
                    <input
                      id="allTerms"
                      name="allTerms"
                      className="form-check-input"
                      type="checkbox"
                      onChange={handleChange}
                    />
                    <label className="form-check-label" htmlFor="allTerms">전체 동의하기</label>
                  </div>
                </div>

                <div className={styles.termsContainer}>
                  <div>
                    <div className={styles.termsItem}>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="agree_service_yn"
                          name="agree_service_yn"
                          checked={formData.agree_service_yn === 'Y'}
                          onChange={handleChange}
                        />
                        <label className="form-check-label" htmlFor="agree_service_yn">서비스 이용 약관에 동의합니다. <span className="mandatory">(필수)</span></label>
                      </div>
                    </div>
                    <div className={styles.termsItem}>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="agree_privacy_yn"
                          name="agree_privacy_yn"
                          checked={formData.agree_privacy_yn === 'Y'}
                          onChange={handleChange}
                        />
                        <label className="form-check-label" htmlFor="agree_privacy_yn">개인정보 수집/이용에 동의합니다. <span className="mandatory">(필수)</span></label>
                      </div>
                    </div>
                    <div className={styles.termsItem}>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="agree_marketing_yn"
                          name="agree_marketing_yn"
                          checked={formData.agree_marketing_yn === 'Y'}
                          onChange={handleChange}
                        />
                        <label className="form-check-label" htmlFor="agree_marketing_yn">마케팅 수신 및 홍보 목적의 개인정보 수집 및 이용에<br />동의합니다. (선택)</label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {(formData.agree_service_yn !== 'Y' || formData.agree_privacy_yn !== 'Y') && (
                <div className={styles.termsError}>
                  (필수) 이용약관을 동의하지 않을 경우, 서비스 이용이 제한됩니다.<br />
                  원활한 서비스 이용과 개인정보 처리를 위해 필수 항목은 동의해 주시길 바랍니다.
                </div>
              )}

              <button
                type="submit"
                className={`${styles.button} ${formData.agree_service_yn && formData.agree_privacy_yn ? styles.primaryButton : styles.disabledButton
                  }`}
                disabled={!formData.agree_service_yn || !formData.agree_privacy_yn}
              >
                회원 가입 하기
              </button>
            </form>
          </div>
        </main>
      </div>
    </>
  );
};

export default Signup2;

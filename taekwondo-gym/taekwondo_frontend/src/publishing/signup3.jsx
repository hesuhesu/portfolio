import { useState } from 'react';
import SignupHeader from './login_header.jsx';
import styles from './signup.module.css';
import Toast from 'react-bootstrap/Toast';
import ToastContainer from 'react-bootstrap/ToastContainer';
import useGoToNavigation from '../common/hooks/useGoToNavigation';

const Signup3 = () => {
  const { goToNavigation } = useGoToNavigation();
  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    password: '',
    passwordConfirm: '',
    lastName: '',
    firstName: '',
    gender: '',
    birthDate: '',
    allTerms: false,
    terms: false,
    privacy: false,
    marketing: false,
  });

  const [showToast, setShowToast] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === 'allTerms') {
      setFormData((prev) => ({
        ...prev,
        allTerms: checked,
        terms: checked,
        privacy: checked,
        marketing: checked,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value,
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = '이메일을 입력해주세요.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = '올바른 이메일 형식이 아닙니다.';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = '휴대폰 번호를 입력해주세요.';
    }

    if (!formData.password) {
      newErrors.password = '비밀번호를 입력해주세요.';
    } else if (
      !/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,20}$/.test(formData.password)
    ) {
      newErrors.password = '8~20자리의 숫자, 영문, 특수문자를 조합해주세요.';
    }

    if (formData.password !== formData.passwordConfirm) {
      newErrors.passwordConfirm = '비밀번호가 일치하지 않습니다.';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = '성을 입력해주세요.';
    }

    if (!formData.firstName.trim()) {
      newErrors.firstName = '이름을 입력해주세요.';
    }

    if (!formData.gender) {
      newErrors.gender = '성별을 선택해주세요.';
    }

    if (!formData.birthDate) {
      newErrors.birthDate = '생년월일을 선택해주세요.';
    }

    if (!formData.terms) {
      newErrors.terms = '서비스 이용약관에 동의해주세요.';
    }

    if (!formData.privacy) {
      newErrors.privacy = '개인정보 수집/이용에 동의해주세요.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      goToNavigation('signupcomplete', {}, false);
    }
  };

  return (
    <>
      <ToastContainer position="top-end">
        <Toast
          className="mytoast sm"
          onClose={() => setShowToast(false)}
          autohide
          delay={15000}
          show={showToast}
          bg={'secondary'}
        >
          <Toast.Body>
            <div className="d-flex align-items-center color_fff w-autox">
              <img
                className="me-20px"
                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/toast_icon_success.png`}
                alt=""
                width={20}
                height={20}
              />
              입력하신 이메일로 인증코드가 전송되었습니다.
            </div>
          </Toast.Body>
        </Toast>
      </ToastContainer>

      <div className={styles.signupContainer}>
        <SignupHeader />

        <main className="max-w-[1920px] mx-auto w-full px-10">
          <div className={styles.signupContent}>
            <h1 className={styles.title}>도장 운영자 회원가입</h1>

            <form onSubmit={handleSubmit}>
              <div className={styles.formGroup}>
                <div className={styles.formLabel}>
                  <label htmlFor="email" className={styles.labelText}>
                    이메일
                  </label>
                  <div className={styles.requiredDot} />
                </div>
                <div className="flex gap-10px">
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="로그인에 사용할 이메일주소를 입력"
                    className={`form-control flex-1 ${errors.email ? 'error' : ''}`}
                  />
                  <button type="button" className={styles.secondaryButton}>
                    인증 코드 전송
                  </button>
                </div>
                <div className="flex gap-10px">
                  <input
                    type="text"
                    placeholder=""
                    className={`form-control flex-1`}
                    value={'456789'}
                    disabled
                  />
                  <button type="button" className={styles.secondaryButton} disabled>
                    인증 하기
                  </button>
                </div>
                {errors.email && <p className={styles.errorMessage}>{errors.email}</p>}
              </div>

              <div className={styles.formGroup}>
                <div className={styles.formLabel}>
                  <label htmlFor="phone" className={styles.labelText}>
                    휴대폰 번호
                  </label>
                  <div className={styles.requiredDot} />
                </div>
                <div className="flex gap-10px">
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="휴대폰 번호 입력 후 [인증 코드 발송] 버튼 클릭"
                    className={`form-control flex-1 ${errors.phone ? 'error' : ''}`}
                  />
                  <button type="button" className={styles.secondaryButton}>
                    인증 코드 전송
                  </button>
                </div>
                <div className="flex gap-10px">
                  <input
                    type="text"
                    placeholder=""
                    value={'456789'}
                    className={`form-control flex-1`}
                    disabled
                  />
                  <button type="button" className={styles.secondaryButton} disabled>
                    인증 하기
                  </button>
                </div>
                {errors.phone && <p className={styles.errorMessage}>{errors.phone}</p>}
              </div>

              <div className={styles.formGroup}>
                <div className={styles.formLabel}>
                  <label htmlFor="password" className={styles.labelText}>
                    비밀번호
                  </label>
                  <div className={styles.requiredDot} />
                </div>

                <div className={`input-group input ${errors.password ? 'error' : ''}`}>
                  <input
                    placeholder="8~20자리의 숫자, 영문, 특수문자 조합"
                    className="form-control border-end-0"
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={handleChange}
                  />
                  <span
                    className="input-group-text w-46px bg_fff"
                    role="button"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    <img
                      src={
                        showPassword
                          ? `${import.meta.env.VITE_URL_PATH}/assets/icons/eye_closed_icon.png`
                          : `${import.meta.env.VITE_URL_PATH}/assets/icons/icon_eye.png`
                      }
                      alt={showPassword ? 'Hide password' : 'Show password'}
                    />
                  </span>
                </div>
                {/* <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="8~20자리의 숫자, 영문, 특수문자 조합"
                  className={`${styles.input} ${errors.password ? styles.inputError : ''}`}
                /> */}
                {errors.password && <p className={styles.errorMessage}>{errors.password}</p>}
              </div>

              <div className={styles.formGroup}>
                <div className={styles.formLabel}>
                  <label htmlFor="passwordConfirm" className={styles.labelText}>
                    비밀번호 재입력
                  </label>
                  <div className={styles.requiredDot} />
                </div>
                <div className={`input-group input ${errors.passwordConfirm ? 'error' : ''}`}>
                  <input
                    placeholder="비밀번호 재입력"
                    className="form-control border-end-0"
                    id="passwordConfirm"
                    name="passwordConfirm"
                    value={formData.passwordConfirm}
                    onChange={handleChange}
                    type={showConfirmPassword ? 'text' : 'password'}
                  />
                  <span
                    className="input-group-text w-46px bg_fff"
                    role="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    <img
                      src={
                        showConfirmPassword
                          ? `${import.meta.env.VITE_URL_PATH}/assets/icons/eye_closed_icon.png`
                          : `${import.meta.env.VITE_URL_PATH}/assets/icons/icon_eye.png`
                      }
                      alt=""
                    />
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
                {errors.passwordConfirm && (
                  <p className={styles.errorMessage}>{errors.passwordConfirm}</p>
                )}
              </div>

              <div className={styles.inputRow}>
                <div className={`${styles.formGroup} ${styles.halfWidth}`}>
                  <div className={styles.formLabel}>
                    <label htmlFor="lastName" className={styles.labelText}>
                      성
                    </label>
                    <div className={styles.requiredDot} />
                  </div>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="성 입력"
                    className={`form-control ${errors.lastName ? 'error' : ''}`}
                  />
                  {errors.lastName && <p className={styles.errorMessage}>{errors.lastName}</p>}
                </div>

                <div className={`${styles.formGroup} ${styles.halfWidth}`}>
                  <div className={styles.formLabel}>
                    <label htmlFor="firstName" className={styles.labelText}>
                      이름
                    </label>
                    <div className={styles.requiredDot} />
                  </div>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="이름 입력"
                    className={`form-control ${errors.firstName ? 'error' : ''}`}
                  />
                  {errors.firstName && <p className={styles.errorMessage}>{errors.firstName}</p>}
                </div>
              </div>

              <div className={styles.inputRow}>
                <div className={`${styles.formGroup} ${styles.halfWidth}`}>
                  <div className={styles.formLabel}>
                    <label htmlFor="gender" className={styles.labelText}>
                      성별
                    </label>
                    <div className={styles.requiredDot} />
                  </div>
                  <select
                    id="gender"
                    name="gender"
                    onChange={handleChange}
                    className={`${styles.input} ${errors.gender ? 'error' : ''} form-select`}
                  >
                    <option value="male">남</option>
                    <option value="female">여</option>
                    <option disabled readOnly selected>
                      선택안함
                    </option>
                  </select>
                  {errors.gender && <p className={styles.errorMessage}>{errors.gender}</p>}
                </div>

                <div className={`${styles.formGroup} ${styles.halfWidth}`}>
                  <div className={styles.formLabel}>
                    <label htmlFor="birthDate" className={styles.labelText}>
                      생년월일
                    </label>
                    <div className={styles.requiredDot} />
                  </div>
                  <div className={`input-group ${errors.birthDate ? 'error' : ''}`}>
                    <span
                      className="input-group-text date m-0"
                      role="button"
                      onClick={(e) => e.currentTarget.nextElementSibling.showPicker()}
                    >
                      <img
                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/icon_input_calendar.png`}
                        alt=""
                      />
                    </span>
                    <input
                      placeholder="날짜 선택"
                      type="date"
                      className="form-control ps-0 border-start-0"
                      id="birthDate"
                      name="birthDate"
                      value={formData.birthDate}
                      onChange={handleChange}
                      onFocus="this.showPicker()"
                    />
                  </div>
                  {/* <input
                  type="date"
                  id="birthDate"
                  name="birthDate"
                  value={formData.birthDate}
                  onChange={handleChange}
                  placeholder="날짜 선택"
                  className={`${styles.input} ${errors.birthDate ? styles.inputError : ''}`}
                /> */}
                  {errors.birthDate && <p className={styles.errorMessage}>{errors.birthDate}</p>}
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
                    <label className="form-check-label" htmlFor="allTerms">
                      전체 동의하기
                    </label>
                  </div>
                </div>

                <div className={styles.termsContainer}>
                  <div>
                    <div className={styles.termsItem}>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="terms"
                          name="terms"
                          checked={formData.terms}
                          onChange={handleChange}
                        />
                        <label className="form-check-label" htmlFor="terms">
                          서비스 이용 약관에 동의합니다. <span className="mandatory">(필수)</span>
                        </label>
                      </div>
                    </div>
                    <div className={styles.termsItem}>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="privacy"
                          name="privacy"
                          checked={formData.privacy}
                          onChange={handleChange}
                        />
                        <label className="form-check-label" htmlFor="privacy">
                          개인정보 수집/이용에 동의합니다. <span className="mandatory">(필수)</span>
                        </label>
                      </div>
                    </div>
                    <div className={styles.termsItem}>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="marketing"
                          name="marketing"
                          checked={formData.marketing}
                          onChange={handleChange}
                        />
                        <label className="form-check-label" htmlFor="marketing">
                          마케팅 수신 및 홍보 목적의 개인정보 수집 및 이용에
                          <br />
                          동의합니다. (선택)
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className={`${styles.termsError}`}>
                (필수) 이용약관을 동의하지 않을 경우, 서비스 이용이 제한됩니다.
                <br />
                원활한 서비스 이용과 개인정보 처리를 위해 필수 항목은 동의해 주시길 바랍니다.
              </div>

              <button
                type="submit"
                className={`${styles.button} ${
                  formData.terms && formData.privacy ? styles.primaryButton : styles.disabledButton
                }`}
                disabled={!formData.terms || !formData.privacy}
              >
                회원가입 하기
              </button>
            </form>
          </div>
        </main>
      </div>
    </>
  );
};

export default Signup3;

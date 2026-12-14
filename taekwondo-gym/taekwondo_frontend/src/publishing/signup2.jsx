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
import { useHandleErrorCode } from '../common/hooks/useHandleErrorCode';
import { useTranslation } from 'react-i18next';
import Select from 'react-select';

const Signup2 = () => {
  const { t } = useTranslation();

  const showToast = useSetAtom(showToastAtom);
  const handleErrorCode = useHandleErrorCode();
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
    agree_marketing_yn: 'N',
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
  const { mutate: PostV1AuthJoin } = usePostV1AuthJoin(t('signUpCompleted'));

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    // 인증 여부 초기화
    if (name === 'g_master_eml') {
      setAccessEmail(false);
    }
    if (name === 'g_master_telno') {
      setAccessSms(false);
    }

    // 에러 제거 (필드 수정 시 에러 메시지 제거)
    setErrors((prevErrors) => {
      const updatedErrors = { ...prevErrors };
      if (updatedErrors[name]) {
        delete updatedErrors[name];
      }
      return updatedErrors;
    });

    if (name === 'allTerms') {
      const yn = checked ? 'Y' : 'N';
      setFormData((prev) => ({
        ...prev,
        allTerms: checked,
        agree_service_yn: yn,
        agree_privacy_yn: yn,
        agree_marketing_yn: yn,
      }));
    } else if (
      name === 'agree_service_yn' ||
      name === 'agree_privacy_yn' ||
      name === 'agree_marketing_yn'
    ) {
      setFormData((prev) => ({
        ...prev,
        [name]: checked ? 'Y' : 'N',
      }));
    } else if (name === 'g_master_telno') {
      let digits = value.replace(/\D/g, '');
      if (digits.length > 11) {
        digits = digits.slice(0, 11);
      }

      let formatted = digits;
      if (digits.length > 3 && digits.length <= 7) {
        formatted = `${digits.slice(0, 3)}-${digits.slice(3)}`;
      } else if (digits.length > 7) {
        formatted = `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
      }

      setFormData((prev) => ({
        ...prev,
        [name]: formatted,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value,
      }));
    }
  };

  // const validateForm = () => {
  //   const newErrors = {};

  //   if (!accessEmail || !accessSms) {
  //     showToast({
  //       string: '이메일과 휴대폰 인증을 거친 후 회원가입 바랍니다!',
  //       type: 1,
  //     });
  //     return;
  //   }

  //   if (!formData.g_master_eml.trim()) {
  //     newErrors.g_master_eml = '이메일을 입력해주세요.';
  //   }
  //   if (!/\S+@\S+\.\S+/.test(formData.g_master_eml)) {
  //     newErrors.g_master_eml = '올바른 이메일 형식이 아닙니다.';
  //   }

  //   if (!formData.g_master_telno.trim()) {
  //     newErrors.g_master_telno = '휴대폰 번호를 입력해주세요.';
  //   }
  //   if (!/^\d{3}-\d{1,4}-\d{1,4}$|^\d{3}-\d{1,4}$|^\d{1,3}$/.test(formData.g_master_telno)) {
  //     newErrors.g_master_telno = '휴대폰 번호 양식과 일치하지 않습니다 ex) 010-1234-5678';
  //   }

  //   if (!formData.g_master_pswd) {
  //     newErrors.g_master_pswd = '비밀번호를 입력해주세요.';
  //   } else if (
  //     !/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,20}$/.test(
  //       formData.g_master_pswd,
  //     )
  //   ) {
  //     newErrors.g_master_pswd = '8~20자리의 숫자, 영문, 특수문자를 조합해주세요.';
  //   }

  //   if (formData.g_master_pswd !== formData.passwordConfirm) {
  //     newErrors.passwordConfirm = '비밀번호가 일치하지 않습니다.';
  //   }

  //   if (!formData.g_master_last_nm.trim()) {
  //     newErrors.g_master_last_nm = '성을 입력해주세요.';
  //   }

  //   if (!formData.g_master_frst_nm.trim()) {
  //     newErrors.g_master_frst_nm = '이름을 입력해주세요.';
  //   }

  //   if (!formData.g_master_gender) {
  //     newErrors.g_master_gender = '성별을 선택해주세요.';
  //   }

  //   if (!formData.g_master_brth_ymd) {
  //     newErrors.g_master_brth_ymd = '생년월일을 선택해주세요.';
  //   }

  //   if (formData.agree_service_yn !== 'Y') {
  //     newErrors.agree_service_yn = '서비스 이용약관에 동의해주세요.';
  //   }

  //   if (formData.agree_privacy_yn !== 'Y') {
  //     newErrors.agree_privacy_yn = '개인정보 수집/이용에 동의해주세요.';
  //   }

  //   setErrors(newErrors);
  //   return Object.keys(newErrors).length === 0;
  // };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.g_master_eml.trim()) {
      newErrors.g_master_eml = t('emailRequired');
    } else if (!/\S+@\S+\.\S+/.test(formData.g_master_eml)) {
      newErrors.g_master_eml = t('emailPattern');
    } else if (!accessEmail) {
      newErrors.g_master_eml = t('emlVerifyChk');
    }

    if (!formData.g_master_telno.trim()) {
      newErrors.g_master_telno = t('phoneChk');
    } else if (!/^\d{3}-\d{3,4}-\d{4}$/.test(formData.g_master_telno)) {
      newErrors.g_master_telno = t('phonePattern');
    } else if (!accessSms) {
      newErrors.g_master_telno = t('smsVerifyChk');
    }

    if (!formData.g_master_pswd) {
      newErrors.g_master_pswd = t('pwChk');
    } else if (
      !/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,20}$/.test(
        formData.g_master_pswd,
      )
    ) {
      newErrors.g_master_pswd = t('pwPattern');
    }

    if (formData.g_master_pswd !== formData.passwordConfirm) {
      newErrors.passwordConfirm = t('NotMatchPwd');
    }

    if (!formData.g_master_last_nm.trim()) {
      newErrors.g_master_last_nm = t('enterLastName');
    }

    if (!formData.g_master_frst_nm.trim()) {
      newErrors.g_master_frst_nm = t('enterFirstName');
    }

    if (!formData.g_master_gender) {
      newErrors.g_master_gender = t('selectGender');
    }

    if (!formData.g_master_brth_ymd) {
      newErrors.g_master_brth_ymd = t('selectBirthDay');
    }

    if (formData.agree_service_yn !== 'Y') {
      newErrors.agree_service_yn = t('serviceAgree');
    }

    if (formData.agree_privacy_yn !== 'Y') {
      newErrors.agree_privacy_yn = t('privacyAgree');
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // 인증 코드 전송
  const handleSendEmail = () => {
    if (!formData.g_master_eml.trim()) {
      setErrors({ ...errors, g_master_eml: t('emailRequired') });
      return;
    } else if (!/\S+@\S+\.\S+/.test(formData.g_master_eml)) {
      setErrors({ ...errors, g_master_eml: t('emailPattern') });
      return;
    }
    showToast({
      string: t('emailCodeSend'),
      type: 0, // 0: success, 1: error
    });
    setErrors({ ...errors, g_master_eml: '' });
    setAccessEmail(false); // 만약 인증 완료였다면 다시 미 인증으르 갱신함
    setFormData({ ...formData, eml_cert_cd: '' });
    setSendEmail(true);
    PostV1CommonSendEmail({ eml_to: formData?.g_master_eml, eml_se: 'A' });
  };

  const handleSendSms = () => {
    if (!formData.g_master_telno.trim()) {
      setErrors({ ...errors, g_master_telno: t('phoneChk') });
      return;
    }
    showToast({
      string: t('smsCodeSend'),
      type: 0, // 0: success, 1: error
    });
    setErrors({ ...errors, g_master_telno: '' });
    setAccessSms(false);
    setFormData({ ...formData, sms_cert_cd: '' });
    setSendSms(true);
    PostV1CommonSendSms({ sms_to: formData?.g_master_telno, sms_se: 'A' });
  };

  // 인증 확인
  const handleVerifEmail = () => {
    PostV1CommonSendEmailVerif(
      { eml_to: formData?.g_master_eml, eml_cert_cd: formData?.eml_cert_cd, eml_se: 'A' },
      {
        onSuccess: (res) => {
          if (Number(res?.data?.code) === 1000) {
            setErrors({ ...errors, g_master_eml: '' });
            setAccessEmail(true);
            return;
          }
          console.log(res?.data?.code);
          console.log(res?.data?.message);
          handleErrorCode({
            code: res?.data?.code,
            string: String(t(res?.data?.code, { ns: 'error' })),
          });
        },
        onError: () => {
          showToast({
            string: t('unknownError'),
            type: 1,
          });
        },
      },
    );
  };

  const handleVerifSms = () => {
    PostV1CommonSendSmsVerif(
      { sms_to: formData?.g_master_telno, sms_cert_cd: formData?.sms_cert_cd, sms_se: 'A' },
      {
        onSuccess: (res) => {
          if (Number(res?.data?.code) === 1000) {
            setErrors({ ...errors, g_master_telno: '' });
            setAccessSms(true);
            return;
          }
          handleErrorCode({
            code: res?.data?.code,
            string: String(t(res?.data?.code, { ns: 'error' })),
          });
        },
        onError: () => {
          showToast({
            string: t('unknownError'),
            type: 1,
          });
        },
      },
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      PostV1AuthJoin(formData, {
        onSuccess: (res) => {
          if (Number(res?.data?.code) === 1000) {
            goToNavigation('signup_complete', {}, false);
            return;
          }
          handleErrorCode({
            code: res?.data?.code,
            string: String(t(res?.data?.code, { ns: 'error' })),
          });
        },
        onError: () => {
          showToast({
            string: t('unknownError'),
            type: 1,
          });
        },
      });
      // goToNavigation('/signup_complete', {}, false);
    }
  };

  const handleResetSendEmail = () => {
    setAccessEmail(false);
    setFormData({ ...formData, g_master_eml: '', eml_cert_cd: '' });
    setSendEmail(false);
  };
  const handleResetSendSms = () => {
    setAccessSms(false);
    setFormData({ ...formData, g_master_telno: '', sms_cert_cd: '' });
    setSendSms(false);
  };
  return (
    <>
      <div className={styles.signupContainer}>
        <SignupHeader />
        <main className="max-w-[1920px] mx-auto w-full px-10">
          <div className={styles.signupContent}>
            <h1 className={styles.title}> {t('gymMasterSignUp')} </h1>

            <form onSubmit={handleSubmit}>
              <div className={styles.formGroup}>
                <div className={styles.formLabel}>
                  <label htmlFor="g_master_eml" className={styles.labelText}>
                    {t('emlLabel')}
                  </label>
                  <div className={styles.requiredDot} />
                </div>
                <div className="flex gap-10px">
                  <input
                    type="email"
                    id="g_master_eml"
                    name="g_master_eml"
                    value={formData.g_master_eml}
                    onChange={handleChange}
                    placeholder={t('emlplaceholder')}
                    className={`form-control flex-1 ${errors.g_master_eml ? 'error' : ''}`}
                    disabled={accessEmail}
                    autoComplete="new-password"
                  />
                  {accessEmail ? (
                    <button
                      type="button"
                      className={styles.secondaryButton}
                      onClick={handleResetSendEmail}
                    >
                      {t('renewAuth')}
                    </button>
                  ) : (
                    <button
                      type="button"
                      className={styles.secondaryButton}
                      onClick={handleSendEmail}
                    >
                      {t('sendCode')}
                    </button>
                  )}
                </div>
                {sendEmail && (
                  <div className="flex gap-10px">
                    <input
                      type="text"
                      name="eml_cert_cd"
                      placeholder={t('emlCodePlaceholder')}
                      className={`form-control flex-1`}
                      onChange={handleChange}
                      value={formData?.eml_cert_cd}
                      disabled={accessEmail}
                      autoComplete="new-password"
                    />
                    <button
                      type="button"
                      className={styles.secondaryButton}
                      onClick={handleVerifEmail}
                      disabled={accessEmail}
                    >
                      {accessEmail ? t('verifyAcc') : t('verify')}
                    </button>
                  </div>
                )}
                {errors.g_master_eml && (
                  <p className={styles.errorMessage}>{errors.g_master_eml}</p>
                )}
              </div>

              <div className={styles.formGroup}>
                <div className={styles.formLabel}>
                  <label htmlFor="g_master_telno" className={styles.labelText}>
                    {t('phoneLabel')}
                  </label>
                  <div className={styles.requiredDot} />
                </div>
                <div className="flex gap-10px">
                  <input
                    type="tel"
                    id="g_master_telno"
                    name="g_master_telno"
                    value={formData.g_master_telno}
                    onChange={handleChange}
                    placeholder={t('smsPlaceholder')}
                    className={`form-control flex-1 ${errors.g_master_telno ? 'error' : ''}`}
                    disabled={accessSms}
                    autoComplete="new-password"
                  />
                  {accessSms ? (
                    <button
                      type="button"
                      className={styles.secondaryButton}
                      onClick={handleResetSendSms}
                    >
                      {t('renewAuth')}
                    </button>
                  ) : (
                    <button
                      type="button"
                      className={styles.secondaryButton}
                      onClick={handleSendSms}
                    >
                      {t('sendCode')}
                    </button>
                  )}
                </div>
                {sendSms && (
                  <div className="flex gap-10px">
                    <input
                      type="text"
                      name="sms_cert_cd"
                      placeholder={t('smsCodePlaceholder')}
                      className={`form-control flex-1`}
                      value={formData.sms_cert_cd}
                      onChange={handleChange}
                      disabled={accessSms}
                      autoComplete="new-password"
                    />
                    <button
                      type="button"
                      className={styles.secondaryButton}
                      onClick={handleVerifSms}
                      disabled={accessSms}
                    >
                      {accessSms ? t('verifyAcc') : t('verify')}
                    </button>
                  </div>
                )}
                {errors.g_master_telno && (
                  <p className={styles.errorMessage}>{errors.g_master_telno}</p>
                )}
              </div>

              <div className={styles.formGroup}>
                <div className={styles.formLabel}>
                  <label htmlFor="g_master_pswd" className={styles.labelText}>
                    {t('pwLabel')}
                  </label>
                  <div className={styles.requiredDot} />
                </div>

                <div className={`input-group input ${errors.g_master_pswd ? 'error' : ''}`}>
                  <input
                    placeholder={t('pwPattern')}
                    className="form-control border-end-0"
                    id="g_master_pswd"
                    name="g_master_pswd"
                    type={showPassword ? 'text' : 'password'}
                    value={formData.g_master_pswd}
                    onChange={handleChange}
                    autoComplete="new-password"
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
                {/* <input
                  type="password"
                  id="g_master_pswd"
                  name="g_master_pswd"
                  value={formData.g_master_pswd}
                  onChange={handleChange}
                  placeholder="8~20자리의 숫자, 영문, 특수문자 조합"
                  className={`${styles.input} ${errors.g_master_pswd ? styles.inputError : ''}`}
                /> */}
                {errors.g_master_pswd && (
                  <p className={styles.errorMessage}>{errors.g_master_pswd}</p>
                )}
              </div>

              <div className={styles.formGroup}>
                <div className={styles.formLabel}>
                  <label htmlFor="passwordConfirm" className={styles.labelText}>
                    {t('rePwLabel')}
                  </label>
                  <div className={styles.requiredDot} />
                </div>
                <div className={`input-group input ${errors.passwordConfirm ? 'error' : ''}`}>
                  <input
                    placeholder={t('rePwLabel')}
                    className="form-control border-end-0"
                    id="passwordConfirm"
                    name="passwordConfirm"
                    value={formData.passwordConfirm}
                    onChange={handleChange}
                    type={showConfirmPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                  />
                  <span
                    className="input-group-text w-46px bg_fff"
                    role="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    <img
                      src={showConfirmPassword ? CloseEye : OpenEye}
                      alt={showConfirmPassword ? 'Hide password' : 'Show password'}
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
                    <label htmlFor="g_master_last_nm" className={styles.labelText}>
                      {t('lastNameLabel')}
                    </label>
                    <div className={styles.requiredDot} />
                  </div>
                  <input
                    type="text"
                    id="g_master_last_nm"
                    name="g_master_last_nm"
                    value={formData.g_master_last_nm}
                    onChange={handleChange}
                    placeholder={t('lastNamePlaceholder')}
                    className={`form-control ${errors.g_master_last_nm ? 'error' : ''}`}
                    autoComplete="new-password"
                  />
                  {errors.g_master_last_nm && (
                    <p className={styles.errorMessage}>{errors.g_master_last_nm}</p>
                  )}
                </div>

                <div className={`${styles.formGroup} ${styles.halfWidth}`}>
                  <div className={styles.formLabel}>
                    <label htmlFor="g_master_frst_nm" className={styles.labelText}>
                      {t('firstNameLabel')}
                    </label>
                    <div className={styles.requiredDot} />
                  </div>
                  <input
                    type="text"
                    id="g_master_frst_nm"
                    name="g_master_frst_nm"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder={t('firstNamePlaceholder')}
                    className={`form-control ${errors.g_master_frst_nm ? 'error' : ''}`}
                    autoComplete="new-password"
                  />
                  {errors.g_master_frst_nm && (
                    <p className={styles.errorMessage}>{errors.g_master_frst_nm}</p>
                  )}
                </div>
              </div>

              <div className={styles.inputRow}>
                <div className={`${styles.formGroup} ${styles.halfWidth}`}>
                  <div className={styles.formLabel}>
                    <label htmlFor="g_master_gender" className={styles.labelText}>
                      {t('genderLabel')}
                    </label>
                    <div className={styles.requiredDot} />
                  </div>
                  <select
                    id="g_master_gender"
                    name="g_master_gender"
                    onChange={handleChange}
                    value={formData?.g_master_gender}
                    className={`${styles.input} ${errors.g_master_gender ? 'error' : ''} form-select formSelectField`}
                  >
                    <option value="M"> {t('male')} </option>
                    <option value="F"> {t('female')} </option>
                    <option value="X"> {t('notSelect')} </option>
                  </select>
                  {/* react-select 사용, 테스트 결과 가입 후 반영 안돼서 수정 필요 */}
                  {/* <Select
                    id="g_master_gender"
                    name="g_master_gender"
                    options={[
                      { value: 'M', label: t('male') },
                      { value: 'F', label: t('female') },
                      { value: 'X', label: t('notSelect') },
                    ]}
                    value={
                      [
                        { value: 'M', label: t('male') },
                        { value: 'F', label: t('female') },
                        { value: 'X', label: t('notSelect') },
                      ].find((option) => option.value === formData?.g_master_gender) || null
                    }
                    onChange={(val) =>
                      handleChange({
                        target: { name: 'g_master_gender', value: val ? val.value : '' },
                      })
                    }
                    classNamePrefix="my_custom_select"
                    className={`${errors.g_master_gender ? 'error' : ''} `}
                    isClearable={false}
                    isSearchable={false}
                    components={{
                      DropdownIndicator: ({ selectProps }) => (
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 18 18"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          style={{ width: '16px', marginRight: '14px' }}
                        >
                          <path
                            d="M14.5 6.53711L9 12.0371L3.5 6.53711"
                            stroke={selectProps.menuIsOpen ? '#2b73fb' : '#666666'}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      ),
                      IndicatorSeparator: () => null,
                    }}
                  /> */}
                  {errors.g_master_gender && (
                    <p className={styles.errorMessage}>{errors.g_master_gender}</p>
                  )}
                </div>

                <div className={`${styles.formGroup} ${styles.halfWidth}`}>
                  <div className={styles.formLabel}>
                    <label htmlFor="g_master_brth_ymd" className={styles.labelText}>
                      {t('birthDayLabel')}
                    </label>
                    <div className={styles.requiredDot} />
                  </div>
                  <div className={`input-group ${errors.g_master_brth_ymd ? 'error' : ''}`}>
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
                      placeholder={t('selectDate')}
                      type="date"
                      className="form-control ps-0 border-start-0"
                      id="g_master_brth_ymd"
                      name="g_master_brth_ymd"
                      value={formData.g_master_brth_ymd}
                      onChange={handleChange}
                      onFocus="this.showPicker()"
                      autoComplete="new-password"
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
                  {errors.g_master_brth_ymd && (
                    <p className={styles.errorMessage}>{errors.g_master_brth_ymd}</p>
                  )}
                </div>
              </div>

              <div className="divider my-40px"></div>

              <div className={styles.termsSection}>
                <h2 className={styles.sectionTitle}> {t('termsOfUse')} </h2>
                <div className={styles.termsItem}>
                  <div className="form-check">
                    <input
                      id="allTerms"
                      name="allTerms"
                      className="form-check-input"
                      type="checkbox"
                      onChange={handleChange}
                      autoComplete="new-password"
                    />
                    <label className="form-check-label" htmlFor="allTerms">
                      {t('allAgree')}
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
                          id="agree_service_yn"
                          name="agree_service_yn"
                          checked={formData.agree_service_yn === 'Y'}
                          onChange={handleChange}
                          autoComplete="new-password"
                        />
                        <label className="form-check-label" htmlFor="agree_service_yn">
                          {t('serviceLabel')}{' '}
                          {formData.agree_service_yn !== 'Y' && (
                            <span className="mandatory"> {t('required')} </span>
                          )}
                        </label>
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
                          autoComplete="new-password"
                        />
                        <label className="form-check-label" htmlFor="agree_privacy_yn">
                          {t('privacyLabel')}{' '}
                          {formData.agree_privacy_yn !== 'Y' && (
                            <span className="mandatory"> {t('required')} </span>
                          )}
                        </label>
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
                          autoComplete="new-password"
                        />
                        <label className="form-check-label" htmlFor="agree_marketing_yn">
                          {t('marketingLabel1')}
                          <br />
                          {t('marketingLabel2')}
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {(formData.agree_service_yn !== 'Y' || formData.agree_privacy_yn !== 'Y') && (
                <div className={styles.termsError}>
                  {t('termsOfUseComment1')}
                  <br />
                  {t('termsOfUseComment2')}
                </div>
              )}

              <button
                type="submit"
                className={`${styles.button} ${
                  formData.agree_service_yn && formData.agree_privacy_yn
                    ? styles.primaryButton
                    : styles.disabledButton
                }`}
                disabled={!formData.agree_service_yn || !formData.agree_privacy_yn}
              >
                {t('signUpButt3')}
              </button>
            </form>
          </div>
        </main>
      </div>
    </>
  );
};

export default Signup2;

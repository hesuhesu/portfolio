import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import useGoToNavigation from '../../../common/hooks/useGoNavigation';
import { SignUpApiForm, defaultSignUpApiForm } from '../interface/sign_up';
import { useCheckId } from '../sign_up/hooks/useCheckId';
import { useAuthCodeSendJoin } from './hooks/useAuthCodeSendJoin';
import { useAuthCodeVerify } from './hooks/useAuthCodeVerify';
import { useSignUp } from './hooks/useSignUp';
import { useGetFranchise } from '../../franchise/main/hooks/useGetFranchise';
import { useModal } from '../../../common/hooks/useModal';
import { formatPhoneNumber } from '../../../common/utils/formatPhoneNumber';
import { createSignupTermsSignature } from '../../../common/utils/signatureUtils';
import { getAuthClientInfoApi } from '../../../api/login/SignUp';
import { useFindTerm } from '../sign_up/hooks/useFindTerm';

interface FranchiseListForm {
  label: string;
  value: string;
}

const MemberSignUp = () => {
  const { goToNavigation } = useGoToNavigation();
  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    formState: { errors },
  } = useForm<SignUpApiForm>({
    defaultValues: {
      ...defaultSignUpApiForm,
    },
    mode: 'onSubmit',
  });

  const { data } = useGetFranchise();
  const { mutate: checkIdMutate } = useCheckId();
  const { mutate: sendAuthCodeSendJoin } = useAuthCodeSendJoin();
  const { mutate: verifyAuthCode } = useAuthCodeVerify();
  const { mutate: signUp } = useSignUp();

  const { handleModal } = useModal();

  const [franchiseList, setFranchiseList] = useState<FranchiseListForm[]>([]);

  // 약관 관련 상태
  const {
    data: termsData,
    isLoading: termsLoading,
    isError: termsError,
  } = useFindTerm();
  const [termsAgreement, setTermsAgreement] = useState<
    Record<number, 'agree' | 'disagree'>
  >({});
  const [allAgree, setAllAgree] = useState(false);

  useEffect(() => {
    // 만들어야 할 hook

    const formattedFranchiseList = data
      ? data?.map((center: any) => ({
          label: center.centerName,
          value: center.franchiseId,
        }))
      : [];

    setFranchiseList(formattedFranchiseList);

    // 센터 리스트가 비어있지 않으면 기본값 설정
    if (formattedFranchiseList.length > 0) {
      setValue('franchiseList', formattedFranchiseList[0].value);
    }
  }, [data, setValue]);

  // 약관 데이터 로드 후 초기화
  useEffect(() => {
    if (termsData && termsData.length > 0) {
      const initialAgreement: Record<number, 'agree' | 'disagree'> = {};
      termsData.forEach((term) => {
        initialAgreement[term.termsId] = 'disagree';
      });
      setTermsAgreement(initialAgreement);
      setAllAgree(false);
    }
  }, [termsData]);

  const handleCheckId = () => {
    const loginId = getValues('loginId'); // useForm에서 현재 아이디 값 가져오기

    if (loginId.trim() === '') {
      handleModal({
        isOpen: true,
        title: '아이디 확인',
        contents: '아이디를 입력해주세요.',
        type: 'error',
      });
      return;
    } else if (loginId.trim().length > 20 || loginId.trim().length < 5) {
      handleModal({
        isOpen: true,
        title: '아이디 확인',
        contents: '아이디는 5~20자이여야 합니다.',
        type: 'error',
      });
      return;
    }

    checkIdMutate(loginId, {
      onSuccess: (res) => {
        if (res?.data?.result) {
          console.log('?');
          handleModal({
            isOpen: true,
            contents: '사용할 수 있는 아이디입니다.',
            type: 'confirm',
            title: '사용자 조회',
            modalSize: 'xl',
          });
          setValue('checkId', true);
        } else {
          handleModal({
            isOpen: true,
            contents: '중복된 아이디 입니다.',
            type: 'error',
          });
          setValue('checkId', false);
        }
      },
      onError: (err: any) => {
        if (err?.response?.data?.message) {
          handleModal({
            isOpen: true,
            title: '아이디 확인',
            contents: err.response.data.message,
            type: 'error',
          });
          setValue('checkId', false);
        }
      },
    });
  };

  const handleAuthCodeSend = () => {
    const email = getValues('email'); // useForm에서 현재 이메일 값 가져오기

    if (!email) {
      handleModal({
        isOpen: true,
        contents: '이메일을 입력해주세요.',
        type: 'error',
      });
      return;
    }

    sendAuthCodeSendJoin(email, {
      onSuccess: (res) => {
        if (res?.data?.code === '0000') {
          handleModal({
            isOpen: true,
            title: '인증코드 확인',
            contents: '인증 코드를 전송하였습니다.',
            type: 'next',
          });
        } else {
          handleModal({
            isOpen: true,
            title: '인증코드 확인',
            contents: res?.data?.message,
            type: 'error',
          });
        }
      },
      onError: (err: any) => {
        handleModal({
          isOpen: true,
          title: '오류',
          contents:
            err?.response?.data?.message || '인증코드 전송에 실패하였습니다.',
          type: 'error',
        });
      },
    });
  };

  const handleAuthCodeVerify = () => {
    const email = getValues('email');
    const authCode = getValues('authCode'); // useForm에서 현재 아이디 값 가져오기

    verifyAuthCode(
      { email, authCode },
      {
        onSuccess: (res) => {
          if (res?.data?.code === '0000') {
            console.log('dd : ', authCode);
            handleModal({
              isOpen: true,
              title: '인증코드 확인',
              contents: '인증코드가 일치합니다.',
              type: 'confirm',
            });
            setValue('key', res?.data?.result);
          } else {
            handleModal({
              isOpen: true,
              title: '인증코드 확인',
              contents: '인증코드가 일치하지 않습니다.',
              type: 'error',
            });
            setValue('key', null);
          }
        },
        onError: (err: any) => {
          if (err?.response?.data?.message) {
            handleModal({
              isOpen: true,
              contents: err.response.data.message,
              type: 'error',
            });
            setValue('key', null);
          }
        },
      },
    );
  };

  const onSubmit = async (data: SignUpApiForm) => {
    // 유효성 검사
    if (data?.checkId === false) {
      handleModal({
        isOpen: true,
        title: '회원가입 확인',
        contents: '아이디 중복 확인을 진행해주세요.',
        type: 'error',
      });
      return;
    } else if (data?.password.trim() !== data?.passwordConfirm.trim()) {
      handleModal({
        isOpen: true,
        title: '회원가입 확인',
        contents: '비밀번호가 동일하지 않습니다.',
        type: 'error',
      });
      return;
    } else if (!validatePassword(data?.password ?? '')) {
      handleModal({
        isOpen: true,
        title: '회원가입 확인',
        contents: '비밀번호 형식이 일치하지 않습니다.',
        type: 'error',
      });
      return;
    } else if (data?.key === null) {
      handleModal({
        isOpen: true,
        title: '회원가입 확인',
        contents: '인증코드 확인을 진행해주세요.',
        type: 'error',
      });
      return;
    }

    // 약관 동의 검증
    if (!termsData || termsData.length === 0) {
      handleModal({
        isOpen: true,
        type: 'error',
        title: '약관 로딩',
        contents: '약관을 불러오는 중입니다. 잠시 후 다시 시도해주세요.',
      });
      return;
    }

    // 필수 약관 동의 여부 확인
    const mandatoryTerms = termsData.filter((t) => t.isMandatory);
    const allMandatoryAgreed = mandatoryTerms.every(
      (t) => termsAgreement[t.termsId] === 'agree',
    );

    if (!allMandatoryAgreed) {
      handleModal({
        isOpen: true,
        type: 'error',
        title: '약관 동의',
        contents: '필수 약관에 모두 동의하셔야 회원가입이 가능합니다.',
      });
      return;
    }

    try {
      // 1. 클라이언트 IP 조회 (비인증)
      const clientInfoRes = await getAuthClientInfoApi();
      const clientIp =
        (clientInfoRes?.data as any)?.result?.ip ||
        (clientInfoRes?.data as any)?.ip;

      if (!clientIp) {
        throw new Error('클라이언트 IP 조회 실패');
      }

      // 2. 동의한 약관 목록 생성 (location.state 대신 로컬 termsData 사용)
      const agreedTermsList = termsData.filter(
        (t) => termsAgreement[t.termsId] === 'agree',
      );

      // 3. 각 약관에 대해 전자서명 생성
      const agreedTermsWithSignature = [];

      for (const term of agreedTermsList) {
        const agreedAt = new Date().toISOString().slice(0, 19);

        const signResult = await createSignupTermsSignature({
          termsInfo: {
            title: term.title,
            content: term.content,
            version: term.version,
          },
          userInfo: {
            loginId: data.loginId,
            email: data.email,
            userName: data.name,
          },
          ip: clientIp,
          agreedAt,
        });

        if (!signResult.success) {
          throw new Error('서명 생성 실패');
        }

        agreedTermsWithSignature.push({
          termsId: term.termsId,
          signature: signResult.signature!,
          publicKey: signResult.publicKey!,
          agreementTextHash: signResult.hash!,
          agreedAt,
          userAgent: navigator.userAgent.substring(0, 500),
          ip: clientIp,
        });
      }

      // 4. 회원가입 API 호출 (전자서명 포함)
      signUp(
        {
          ...data,
          franchiseList: [Number(data?.franchiseList)],
          agreedTermsWithSignature,
        },
        {
          onSuccess: (res) => {
            if (res?.data?.code === '0000') {
              goToNavigation(
                'login',
                {
                  modal: {
                    title: '회원가입 성공',
                    contents: '회원가입을 환영합니다!',
                    type: 'confirm',
                  },
                },
                true,
              );
              return;
            }
            handleModal({
              isOpen: true,
              title: '회원가입 실패',
              contents: res?.data?.message,
              type: 'error',
            });
          },
          onError: () => {
            handleModal({
              isOpen: true,
              title: '회원가입 실패',
              contents: '회원가입에 실패했습니다.',
              type: 'error',
            });
          },
        },
      );
    } catch (error) {
      console.error('회원가입 처리 오류:', error);
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '회원가입 처리 중 오류가 발생했습니다.',
        type: 'error',
      });
    }
  };

  const validatePassword = (password: string): boolean => {
    const hasValidLength = password.length >= 8 && password.length <= 16;
    const hasLetter = /[A-Za-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>_\-\\[\]=+~`]/.test(password);

    return hasValidLength && hasLetter && hasNumber && hasSpecialChar;
  };

  const handlePhoneNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    setValue('mobilePhone', formatted);
  };

  // 약관 핸들러 함수들
  const handleSingleChange = (termsId: number, value: 'agree' | 'disagree') => {
    const newAgreement = { ...termsAgreement, [termsId]: value };
    setTermsAgreement(newAgreement);

    // 전체 동의 상태 다시 계산
    const isAllAgreed = Object.values(newAgreement).every((v) => v === 'agree');
    setAllAgree(isAllAgreed);
  };

  const handleAllAgreeToggle = () => {
    const newValue = !allAgree;
    const newAgreement: Record<number, 'agree' | 'disagree'> = {};

    termsData?.forEach((term) => {
      newAgreement[term.termsId] = newValue ? 'agree' : 'disagree';
    });

    setTermsAgreement(newAgreement);
    setAllAgree(newValue);
  };

  const termsLink = (e: React.MouseEvent, id: number) => {
    e.preventDefault();

    const contextPath = process.env.REACT_APP_URL_PATH ?? '';
    const url = `${contextPath}/member_term/${id}`;

    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <div className="membership_container">
        <div className="card card_box">
          <div className="card-body">
            <div
              className="login_logo pointer"
              onClick={() => goToNavigation('login', {}, false)}
            ></div>
            <div className="logo_subheading">회원 가입 등록</div>
            <div className="logo_caption">회원 가입 정보를 입력 해주세요​.</div>

            <div className="divider divider_membership_reg"></div>

            <div className="member_signup_outer">
              <div className="msu_row">
                <div className="msu_left">
                  <div className="h-98px">
                    <label htmlFor="" className="form-label">
                      아이디
                    </label>
                    <div className="d-flex">
                      <div className="input-group my_inputgroup mb-3px">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="아이디를 입력해주세요."
                          {...register('loginId', {
                            required: '아이디를 입력해주세요.',
                          })}
                        />
                        <div className="input-group-append">
                          <span className="input-group-text">
                            <img
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/ico_id.svg'
                              }
                              alt=""
                            />
                          </span>
                        </div>
                      </div>
                      <button
                        className="btn btn-primary w-115px wm-80px btn_lg ms-5px"
                        onClick={handleCheckId}
                      >
                        중복확인
                      </button>
                    </div>
                    <div className="invalid-feedback d-block">
                      {errors.loginId ? errors.loginId.message : '\u00A0'}
                    </div>
                  </div>
                </div>
                <div className="msu_right">
                  <div className="h-98px">
                    <label htmlFor="" className="form-label">
                      이름
                    </label>
                    <div className="d-flex">
                      <div className="input-group my_inputgroup mb-3px">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="이름을 입력해주세요."
                          {...register('name', {
                            required: '이름을 입력해주세요.',
                          })}
                        />
                        <div className="input-group-append">
                          <span className="input-group-text">
                            <img
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/ico_id.svg'
                              }
                              alt=""
                            />
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="invalid-feedback d-block">
                      {errors.name ? errors.name.message : '\u00A0'}
                    </div>
                  </div>
                </div>
              </div>
              <div className="msu_row">
                <div className="msu_left">
                  <div className="mt-25px h-98px">
                    <label htmlFor="" className="form-label">
                      비밀번호
                    </label>
                    <div className="input-group my_inputgroup mb-3px">
                      <input
                        type="password"
                        className="form-control placeholder_sm"
                        placeholder="8~16자의 영문, 숫자, 특수문자를 조합하여 사용하세요​."
                        {...register('password', {
                          required:
                            '8~16자의 영문, 숫자, 특수문자를 조합하여 사용하세요​.',
                        })}
                      />
                      <div className="input-group-append">
                        <span className="input-group-text">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/ico_pw.svg'
                            }
                            alt=""
                          />
                        </span>
                      </div>
                    </div>
                    <div className="invalid-feedback d-block">
                      {errors.password ? errors.password.message : '\u00A0'}
                    </div>
                  </div>
                </div>
                <div className="msu_right">
                  <div className="mt-25px h-98px">
                    <label htmlFor="" className="form-label">
                      비밀번호 확인
                    </label>
                    <div className="input-group my_inputgroup mb-3px">
                      <input
                        type="password"
                        className="form-control placeholder_sm"
                        placeholder="8~16자의 영문, 숫자, 특수문자를 조합하여 사용하세요.​"
                        {...register('passwordConfirm', {
                          required:
                            '8~16자의 영문, 숫자, 특수문자를 조합하여 사용하세요​.',
                        })}
                      />
                      <div className="input-group-append">
                        <span className="input-group-text">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/ico_pw.svg'
                            }
                            alt=""
                          />
                        </span>
                      </div>
                    </div>
                    <div className="invalid-feedback d-block">
                      {errors.passwordConfirm
                        ? errors.passwordConfirm.message
                        : '\u00A0'}
                    </div>
                  </div>
                </div>
              </div>
              <div className="msu_row">
                <div className="msu_left">
                  <div className="mt-25px h-98px">
                    <label htmlFor="" className="form-label">
                      휴대폰 번호
                    </label>
                    <div className="input-group my_inputgroup mb-3px">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="ex) 01012345678​"
                        {...register('mobilePhone', {
                          required: '휴대폰 번호를 입력해주세요.',
                          onChange: handlePhoneNumberChange, // 여기 연결
                        })}
                      />
                      <div className="input-group-append">
                        <span className="input-group-text">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/ico_phone.svg'
                            }
                            alt=""
                          />
                        </span>
                      </div>
                    </div>
                    <div className="invalid-feedback d-block">
                      {errors.mobilePhone
                        ? errors.mobilePhone.message
                        : '\u00A0'}
                    </div>
                  </div>
                </div>
                <div className="msu_right">
                  <div className="mt-25px h-98px">
                    <label htmlFor="" className="form-label">
                      이메일
                    </label>
                    <div className="d-flex">
                      <div className="input-group my_inputgroup mb-3px">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="이메일을 입력해주세요."
                          {...register('email', {
                            required: '이메일을 입력해주세요.',
                          })}
                        />
                        <div className="input-group-append">
                          <span className="input-group-text">
                            <img
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/icon_email.svg'
                              }
                              alt=""
                            />
                          </span>
                        </div>
                      </div>
                      <button
                        className="btn btn-primary w-115px wm-80px btn_lg ms-5px"
                        onClick={handleAuthCodeSend}
                      >
                        인증코드<span className="pc_view"> 전송</span>
                      </button>
                    </div>
                    <div className="invalid-feedback d-block">
                      {errors.email ? errors.email.message : '\u00A0'}
                    </div>
                  </div>
                </div>
              </div>
              <div className="msu_row">
                <div className="msu_left">
                  <div className="mt-25px h-98px">
                    <label htmlFor="" className="form-label">
                      인증코드
                    </label>
                    <div className="d-flex">
                      <div className="input-group my_inputgroup mb-3px">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="인증코드를 입력해주세요."
                          {...register('authCode', {
                            required: '인증코드를 입력해주세요.',
                          })}
                        />
                        <div className="input-group-append">
                          <span className="input-group-text">
                            <img
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/ico_number.svg'
                              }
                              alt=""
                            />
                          </span>
                        </div>
                      </div>
                      <button
                        className="btn btn-primary w-115px wm-80px btn_lg ms-5px"
                        onClick={handleAuthCodeVerify}
                      >
                        인증코드<span className="pc_view"> 확인</span>
                      </button>
                    </div>
                    <div className="invalid-feedback d-block">
                      {errors.authCode ? errors.authCode.message : '\u00A0'}
                    </div>
                  </div>
                </div>
                <div className="msu_right">
                  <div className="mt-25px h-98px">
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'row',
                        width: '100%',
                      }}
                    >
                      <div style={{ marginRight: '10px', width: '100%' }}>
                        <label htmlFor="" className="form-label">
                          센터명
                        </label>
                        <select
                          className="form-select mb-3px h-45px"
                          {...register('franchiseList', {
                            required: '센터명을 선택 해주세요.',
                          })}
                        >
                          {franchiseList
                            .filter((center) => String(center.value) !== '9999')
                            .map((center) => (
                              <option key={center.value} value={center.value}>
                                {center.label}
                              </option>
                            ))}
                        </select>
                      </div>
                      <div style={{ width: '100%' }}>
                        <label htmlFor="" className="form-label">
                          역할
                        </label>
                        <select
                          className="form-select mb-3px h-45px"
                          {...register('role')}
                        >
                          {['STORE(가맹점주)', 'EMPLOYEE(가맹점직원)'].map(
                            (value, index) => (
                              <option key={index} value={index + 2}>
                                {value}
                              </option>
                            ),
                          )}
                        </select>
                      </div>
                    </div>
                    <div className="invalid-feedback d-block">
                      {errors.franchiseList
                        ? errors.franchiseList.message
                        : '\u00A0'}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="divider mt-30px mb-30px"></div>

            <div className="logo_subheading after_none">회원가입 약관</div>
            {termsLoading ? (
              <div className="text-center my-3">
                약관을 불러오는 중입니다...
              </div>
            ) : termsError || !termsData || termsData.length === 0 ? (
              <div className="text-center my-3 text-danger">
                약관을 불러오는데 실패했습니다.
              </div>
            ) : (
              <>
                <div className="terms_text_outer2 overflow-hidden h-54px">
                  <div className="form-check my_privacy_check_wrap justify-content-start">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      checked={allAgree}
                      onChange={handleAllAgreeToggle}
                      id="all-agree"
                    />
                    <label className="form-check-label" htmlFor="all-agree">
                      모두 동의합니다.
                    </label>
                  </div>
                </div>
                {termsData.map((term, index) => (
                  <div key={term.termsId}>
                    <div className="form-check my_privacy_check_wrap2">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        checked={termsAgreement[term.termsId] === 'agree'}
                        onChange={() =>
                          handleSingleChange(
                            term.termsId,
                            termsAgreement[term.termsId] === 'agree'
                              ? 'disagree'
                              : 'agree',
                          )
                        }
                        id={`term${term.termsId}-agree`}
                      />
                      <label
                        className="form-check-label text_wrap"
                        htmlFor={`term${term.termsId}-agree`}
                      >
                        {term.isMandatory && '(필수)'} {term.title}
                        <img
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/ai_list_link_icon.svg'
                          }
                          alt=""
                          onClick={(e) => termsLink(e, term.termsId)}
                        />
                        에 동의합니다.
                      </label>
                    </div>
                    {index === termsData.length - 1 && (
                      <div className="divider invisible my-16px"></div>
                    )}
                    <div className="divider my-16px"></div>
                  </div>
                ))}
              </>
            )}

            <div className="flex-center-end">
              <button
                className="btn btn-primary color-3 w-90px btn_md"
                onClick={handleSubmit(onSubmit)}
              >
                회원가입
              </button>
              <button
                className="btn btn-light color-4 w-90px btn_md ms-5px"
                onClick={() => goToNavigation('login', {}, false)}
              >
                취소
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MemberSignUp;

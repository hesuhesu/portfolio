import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import useGoToNavigation from '../../../common/hooks/useGoNavigation';
import { defaultFindPasswordForm } from '../interface/find_password';
import { useAuthCodeSendMissing } from './hooks/useAuthCodeSendMissing';
import Timer, { TimerRef } from '../../../common/component/AuthTimer';
import { useModal } from '../../../common/hooks/useModal';
import { useAuthCodeVerify } from '../sign_up/hooks/useAuthCodeVerify';
import { FindPasswordForm } from '../interface/find_password';
import { useGetUserValidateUserInfo } from './hooks/useGetUserValidateUserInfo';

const FindPassword = () => {
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const {
    register,
    handleSubmit,
    getValues,
    setValue,
    formState: { errors },
  } = useForm<FindPasswordForm>({
    defaultValues: defaultFindPasswordForm,
    mode: 'onSubmit',
  });
  const [searchParams, setSearchParams] = useState<{
    loginId: string;
    email: string;
    name: string;
  }>({
    loginId: '',
    email: '',
    name: '',
  });
  const { data: getUserValidateUserInfo, refetch } =
    useGetUserValidateUserInfo(searchParams);
  const { mutate: sendAuthCodeSendMissing } = useAuthCodeSendMissing();
  const { mutate: verifyAuthCode } = useAuthCodeVerify();
  const timerRef = useRef<TimerRef>(null);

  const [auth, setAuth] = useState<boolean>(false);

  const handleAuthClick = () => {
    const email = getValues('email'); // useForm에서 현재 이메일 값 가져오기
    const loginId = getValues('id');
    const name = getValues('name');

    if (!email || !loginId || !name) {
      handleModal({
        isOpen: true,
        contents: '아이디, 이름, 이메일을 모두 입력해주세요.',
        type: 'error',
      });
      return;
    }

    // 값을 세팅하고
    setSearchParams({ email, loginId, name });

    refetch().then((res: any) => {
      if (res?.data === 'Success') {
        sendAuthCodeSendMissing(email, {
          onSuccess: (res) => {
            if (res?.data?.code === '0000') {
              handleModal({
                isOpen: true,
                title: '인증코드 확인',
                contents: '인증 코드를 전송하였습니다.',
                type: 'next',
              });
              timerRef.current?.startTimer();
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
                err?.response?.data?.message ||
                '인증코드 전송에 실패하였습니다.',
              type: 'error',
            });
          },
        });
      } else {
        handleModal({
          isOpen: true,
          title: '오류',
          contents: '입력하신 정보와 일치하는 사용자가 없습니다.',
          type: 'error',
        });
      }
    });
  };

  const handleAuthCodeVerify = () => {
    const email = getValues('email') || '';
    const authCode = getValues('authNumber') || ''; // useForm에서 현재 아이디 값 가져오기

    verifyAuthCode(
      { email, authCode: String(authCode).replace(/\s+/g, '') },
      {
        onSuccess: (res) => {
          if (res?.data?.code === '0000') {
            handleModal({
              isOpen: true,
              title: '인증코드 확인',
              contents: '인증코드가 일치합니다.',
              type: 'confirm',
            });
            setValue('authState', true);
            setValue('key', res?.data?.result);
            setAuth(true);
            return;
          }
          handleModal({
            isOpen: true,
            title: '인증코드 확인',
            contents: '인증코드가 일치하지 않습니다.',
            type: 'error',
          });
          setValue('authState', false);
        },
        onError: (err: any) => {
          if (err?.response?.data?.message) {
            handleModal({
              isOpen: true,
              contents: err.response.data.message,
              type: 'error',
            });
            setValue('authState', false);
          }
        },
      },
    );
  };

  const onSubmit = (data: FindPasswordForm) => {
    if (getValues('authState') === false) {
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '인증이 통과되지 않았습니다.',
        type: 'error',
      });
      return;
    }
    console.log('data', data);
    goToNavigation(
      'login/find_password/success',
      { loginId: data?.id, key: data?.key, email: data?.email },
      true,
    );
  };

  return (
    <>
      <div className="login_container">
        <div className="card card_box px-85px">
          <div className="card-body p-0 mb-45px">
            <div
              className="login_logo pointer"
              onClick={() => goToNavigation('login', {}, false)}
            ></div>
            <div className="logo_subheading">비밀번호 찾기</div>
          </div>
          <div className="form-group mb-25px">
            <label className="mb-10px" htmlFor="">
              아이디<span className="required">*</span>
            </label>
            <div className="input-group my_inputgroup mb-3px">
              <input
                type="text"
                className="form-control"
                placeholder="아이디를 입력해주세요."
                {...register('id', {
                  required: '아이디를 입력해주세요.',
                })}
                disabled={auth}
              />
              <div className="input-group-append">
                <span className="input-group-text">
                  <img
                    src={process.env.PUBLIC_URL + '/assets/icons/ico_id.svg'}
                    alt=""
                  />
                </span>
              </div>
            </div>
            <small id="" className="form-text text-danger f-14 f-regular">
              {errors.id ? errors.id.message : '\u00A0'}
            </small>
          </div>
          <div className="form-group mb-25px">
            <label className="mb-10px" htmlFor="">
              이름<span className="required">*</span>
            </label>
            <div className="input-group my_inputgroup mb-3px">
              <input
                type="text"
                className="form-control"
                placeholder="이름을 입력해주세요."
                {...register('name', {
                  required: '이름을 입력해주세요.',
                })}
                disabled={auth}
              />
              <div className="input-group-append">
                <span className="input-group-text">
                  <img
                    src={process.env.PUBLIC_URL + '/assets/icons/ico_id.svg'}
                    alt=""
                  />
                </span>
              </div>
            </div>
            <small id="" className="form-text text-danger f-14 f-regular">
              {errors.name ? errors.name.message : '\u00A0'}
            </small>
          </div>
          <div className="form-group mb-25px">
            <label className="mb-10px" htmlFor="">
              이메일<span className="required">*</span>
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
                  disabled={auth}
                />
                <div className="input-group-append">
                  <span className="input-group-text">
                    <img
                      src={
                        process.env.PUBLIC_URL + '/assets/icons/icon_mail.svg'
                      }
                      alt=""
                    />
                  </span>
                </div>
              </div>
              <button
                className="btn btn-primary w-80px btn_lg ms-5px"
                onClick={handleAuthClick}
              >
                인증
              </button>
            </div>
            <small id="" className="form-text text-danger f-14 f-regular">
              {errors.email ? errors.email.message : '\u00A0'}
            </small>
          </div>
          <div className="form-group my_inputgroup mb-40px">
            <label className="mb-10px" htmlFor="">
              인증번호<span className="required">*</span>
            </label>
            <div className="input-group my_inputgroup mb-3px">
              <input
                type="text"
                className="form-control"
                placeholder="인증번호를 입력해주세요."
                {...register('authNumber', {
                  required: '인증번호를 입력해주세요.',
                })}
                disabled={auth}
              />
              <div className="input-group-append">
                <span className="input-group-text">
                  <img
                    src={
                      process.env.PUBLIC_URL + '/assets/icons/ico_number.svg'
                    }
                    alt=""
                  />
                </span>
              </div>
              <button
                className="btn btn-primary w-80px btn_lg ms-5px"
                onClick={handleAuthCodeVerify}
              >
                인증
              </button>
            </div>
            <Timer ref={timerRef} errors={errors} />
          </div>

          <button
            className="btn btn-primary btn_xl w-100"
            onClick={handleSubmit(onSubmit)}
          >
            완료
          </button>
        </div>
      </div>
    </>
  );
};

export default FindPassword;

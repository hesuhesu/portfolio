import { useAuthCodeUpdate } from '../hooks/useAuthCodeUpdate';
import { useModal } from '../../../../common/hooks/useModal';
import { useForm } from 'react-hook-form';
import {
  AuthCodeUpdateForm,
  defaultAuthCodeUpdateForm,
} from '../../interface/find_password';
import { useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';

const Success = () => {
  const location = useLocation();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm<AuthCodeUpdateForm>({
    defaultValues: {
      ...defaultAuthCodeUpdateForm,
      loginId: location?.state?.loginId,
      email: location?.state?.email,
      key: location?.state?.key,
    },
  });
  const { mutate: authCodeUpdate } = useAuthCodeUpdate();

  useEffect(() => {
    if (!location?.state?.email || !location?.state?.key) {
      handleModal({
        isOpen: true,
        title: '비정상 접근',
        contents: '비정상적인 접근입니다.',
        type: 'error',
        closeAction: () => {
          goToNavigation('login', {}, true);
        },
      });
    }
  }, [location]);

  const onSubmit = (data: AuthCodeUpdateForm) => {
    if (data.password !== data.passwordConfirm) {
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '비밀번호와 비밀번호 확인이 일치하지 않습니다.',
        type: 'alert',
      });
      return;
    }

    authCodeUpdate(data);
  };

  return (
    <div className="login_container">
      <div className="card card_box px-85px">
        <div className="card-body p-0 mb-45px">
          <div
            className="login_logo pointer"
            onClick={() => goToNavigation('login', {}, false)}
          ></div>
          <div className="logo_subheading">비밀번호 초기화</div>
        </div>
        <div className="form-group mb-25px">
          <label className="mb-10px" htmlFor="">
            아이디
          </label>
          <div className="input-group my_inputgroup mb-3px">
            <input
              type="text"
              className="form-control"
              placeholder="아이디를 입력해주세요."
              {...register('loginId', {
                required: '아이디를 입력해주세요.',
              })}
              readOnly
            />
            <div className="input-group-append f5f5f5-bg">
              <span className="input-group-text f5f5f5-bg"></span>
            </div>
          </div>
          <small id="" className="form-text text-danger f-14 f-regular">
            {errors.loginId ? errors.loginId.message : '\u00A0'}
          </small>
        </div>
        <div className="form-group mb-25px">
          <label className="mb-10px" htmlFor="">
            비밀번호<span className="required">*</span>
          </label>
          <div className="input-group my_inputgroup mb-3px">
            <input
              type="password"
              className="form-control"
              placeholder="비밀번호를 입력해주세요."
              {...register('password', {
                required: '비밀번호를 입력해주세요.',
              })}
            />
            <div className="input-group-append">
              <span className="input-group-text">
                <img
                  src={process.env.PUBLIC_URL + '/assets/icons/ico_pw.svg'}
                  alt=""
                />
              </span>
            </div>
          </div>
          <small id="" className="form-text text-danger f-14 f-regular">
            {errors.password ? errors.password.message : '\u00A0'}
          </small>
        </div>
        <div className="form-group mb-25px">
          <label className="mb-10px" htmlFor="">
            비밀번호 확인<span className="required">*</span>
          </label>
          <div className="input-group my_inputgroup mb-3px">
            <input
              type="password"
              className="form-control"
              placeholder="비밀번호 확인 입력"
              {...register('passwordConfirm', {
                required: '비밀번호 확인을 입력해주세요.',
              })}
            />
            <div className="input-group-append">
              <span className="input-group-text">
                <img
                  src={process.env.PUBLIC_URL + '/assets/icons/ico_pw.svg'}
                  alt=""
                />
              </span>
            </div>
          </div>
          <small id="" className="form-text text-danger f-14 f-regular">
            {errors.passwordConfirm ? errors.passwordConfirm.message : '\u00A0'}
          </small>
        </div>
        <button
          className="btn btn-primary btn_xl w-100"
          onClick={handleSubmit(onSubmit)}
        >
          완료
        </button>
      </div>
    </div>
  );
};

export default Success;

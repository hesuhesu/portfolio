import { useEffect } from 'react';
import type { KeyboardEvent } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useLocation } from 'react-router-dom';
import { useModal } from '../../../common/hooks/useModal';
import { useResetData } from '../../../common/hooks/useResetData';
import { clearOrderDraft } from '../../order/utils/orderDraftStorage';
import { DefaultLoginForm, LoginForm } from '../interface/login';
import { usePostAuthLogin } from './hooks/usePostAuthLogin';

const Login = () => {
  const URL = process.env.REACT_APP_URL_PATH ?? '';
  const { state } = useLocation();
  const { handleModal } = useModal();
  const loginMutate = usePostAuthLogin();
  const { resetData } = useResetData();
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginForm>({
    defaultValues: DefaultLoginForm,
  });

  useEffect(() => {
    resetData();
    clearOrderDraft(); // 주문관리 임시저장 데이터 삭제
  }, []);

  useEffect(() => {
    const savedId = localStorage.getItem('hanahearing_rememberId');
    if (savedId) {
      setValue('loginId', savedId);
      setValue('rememberId', true);
    }
  }, [setValue]);

  useEffect(() => {
    if (state?.modal) {
      handleModal({
        isOpen: true,
        title: state.modal.title,
        contents: state.modal.contents,
        type: state.modal.type,
      });
    }
  }, [state]);

  const onSubmit = (data: LoginForm) => {
    if (data.rememberId) {
      localStorage.setItem('hanahearing_rememberId', data.loginId);
    }

    loginMutate.mutate({
      ...data,
      loginId: data?.loginId?.trim(),
    });
  };

  // 로그인 입력창에서 Enter 입력 시 즉시 로그인 제출
  const handleEnterSubmit = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSubmit(onSubmit)();
    }
  };

  return (
    <div className="login_container">
      <div className="card card_box">
        <div className="card-body">
          <div className="login_logo"></div>

          <div className="form-group mb-25px">
            <label className="mb-10px">아이디</label>
            <div className="input-group my_inputgroup mb-3px">
              <input
                type="text"
                className="form-control"
                placeholder="아이디를 입력해주세요."
                {...register('loginId', { required: '아이디를 입력해주세요.' })}
                onKeyDown={handleEnterSubmit}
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
            <small className="form-text text-danger f-14 f-regular">
              {errors.loginId ? errors.loginId.message : '\u00A0'}
            </small>
          </div>

          <div className="form-group my_inputgroup mb-15px">
            <label className="mb-10px">비밀번호</label>
            <div className="input-group my_inputgroup mb-3px">
              <input
                type="password"
                className="form-control"
                placeholder="비밀번호를 입력해주세요."
                {...register('password', {
                  required: '비밀번호를 입력해주세요.',
                })}
                onKeyDown={handleEnterSubmit}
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
            <small className="form-text text-danger f-14 f-regular">
              {errors.password ? errors.password.message : '\u00A0'}
            </small>
          </div>

          <div className="form-check mb-25px">
            <input
              className="form-check-input"
              type="checkbox"
              id="flexCheckDefault1"
              {...register('rememberId')}
            />
            <label className="form-check-label" htmlFor="flexCheckDefault1">
              아이디 저장
            </label>
          </div>

          <button
            type="submit"
            className="btn btn-primary btn_xl w-100 mb-12px"
            onClick={handleSubmit(onSubmit)}
          >
            로그인
          </button>

          <div className="btn_links">
            <Link to={`${URL}/login/find_id`}>아이디 찾기</Link>
            <Link to={`${URL}/login/find_password`}>비밀번호 찾기</Link>
            <Link to={`${URL}/login/member_sign_up`}>회원가입하기</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;

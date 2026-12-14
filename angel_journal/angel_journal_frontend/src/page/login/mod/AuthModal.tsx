import { useForm } from 'react-hook-form';
import PwInputGroup from '../../../common/components/basic/PwInputGroup';
import TextInputGroup from '../../../common/components/basic/TextInputGroup';
import TotalBtn from '../../../common/components/basic/TotalBtn';
import { usePostAuthSignUp } from '../../../hooks/auth/usePostAuthSignUp';
import {
  PostAuthOriginCheckApiForm,
  PostAuthSignUpApiForm,
} from '../../../interface/auth';
import { usePostAuthOriginCheck } from '../../../hooks/auth/usePostAuthOriginCheck';

const AuthModal = ({ data }: { data: PostAuthSignUpApiForm }) => {
  const { mutate: postAuthSignUp } = usePostAuthSignUp();
  const { control, handleSubmit, register } =
    useForm<PostAuthOriginCheckApiForm>();

  const { mutate: postAuthOriginCheck } = usePostAuthOriginCheck();

  const onSubmit = (formData: PostAuthOriginCheckApiForm) => {
    postAuthOriginCheck(
      {
        id: formData.id,
        password: formData.password,
        schoolOid: data?.schoolOid,
      },
      {
        onSuccess: (res) => {
          if (String(res?.data?.code) === '0000' && res?.status === 200) {
            postAuthSignUp({
              ...data,
            });
          }
        },
      },
    );
  };

  return (
    <>
      <div className='modal_body'>
        <div className='intro_contents_wrap'>
          <div className='input_group mt-20px w-400px'>
            <span>
              아이디{' '}
              <span className='bold' style={{ color: '#18AFBA' }}>
                (구버전 천사일지 아이디)
              </span>
            </span>
            <input
              type='text'
              className='my_input'
              placeholder={'아이디를 입력해주세요.'}
              {...register('id')}
            />
          </div>
          <PwInputGroup
            control={control}
            className='mb-30px w-400px'
            name='password'
            pwLabelText='비밀번호'
            placeholder='비밀번호를 입력해주세요.'
          />
          <p className='bold'>* 구버전 천사일지 아이디를 모를 경우 문의처</p>
          <p className='bold mb-20px'>070-7225-1007, 010-5562-9844</p>
          <TotalBtn
            btnText='인증'
            type='submit'
            onClick={handleSubmit(onSubmit)}
          />
          {/* <div className='checkbox_group mt-25px mb-25px'>
            <input
              type='checkbox'
              className='my_checkbox'
              id='autologin'
              checked={autoLogin}
              onChange={() => setAutoLogin(!autoLogin)}
            />
            <label htmlFor='autologin' className='login_label'>
              자동로그인
            </label>
          </div>
          <div className='find_wrap'>
            <button type='button' onClick={handleFindId}>
              아이디 찾기
            </button>
            <button type='button' onClick={handleFindPw}>
              비밀번호 찾기
            </button>
          </div> */}
        </div>
      </div>
    </>
  );
};

export default AuthModal;

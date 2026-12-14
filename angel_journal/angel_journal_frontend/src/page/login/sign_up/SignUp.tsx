import { useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import PwInputGroup from '../../../common/components/basic/PwInputGroup';
import TextInputGroup from '../../../common/components/basic/TextInputGroup';
import TotalBtn from '../../../common/components/basic/TotalBtn';
import useGoToNavigation from '../../../common/hooks/useGoToNavigation';
import { useModal } from '../../../common/hooks/useModal';
import { usePostAuth1004bangCheck } from '../../../hooks/auth/usePostAuth1004bangCheck';
import { usePostAuthSignUp } from '../../../hooks/auth/usePostAuthSignUp';
import {
  defaultPostAuthSignUpApiForm,
  PostAuthSignUpApiForm,
} from '../../../interface/auth';
import AuthModal from '../mod/AuthModal';
import AuthComponent from './features/AuthComponent';

const SignUp = () => {
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const [auth, setAuth] = useState<boolean>(false);
  const [bang1004MemberOid, setBang1004MemberOid] = useState<number | null>(
    null,
  );
  const [flag, setFlag] = useState<string>('');

  const { mutate: postAuth1004bangCheck } = usePostAuth1004bangCheck();
  const { mutate: postAuthSignUp } = usePostAuthSignUp();

  const idPwForm = useForm<{ id: string; password: string }>({
    defaultValues: { id: '', password: '' },
  });
  const form = useForm<PostAuthSignUpApiForm>({
    defaultValues: defaultPostAuthSignUpApiForm,
  });

  const handleAuth = () => {
    if (
      idPwForm.getValues('id')?.trim() === '' ||
      idPwForm.getValues('password')?.trim() === ''
    ) {
      handleModal({
        isOpen: true,
        contents: '아이디와 비밀번호를 모두 입력하세요.',
        type: 'alert',
      });
      return;
    }
    postAuth1004bangCheck(
      {
        id: idPwForm.getValues('id'),
        password: idPwForm.getValues('password'),
      },
      {
        onSuccess: (res) => {
          if (String(res?.data?.code) === '0000' && res?.status === 200) {
            setAuth(true);
            setBang1004MemberOid(res?.data?.result?.bang1004MemberOid || null);
            handleModal({
              isOpen: true,
              contents: '계정 인증 되었습니다.',
              type: 'alert',
            });
            return;
          }
        },
      },
    );

    /*
    handleModal({
      isOpen: true,
      contents: '계정 인증 실패했습니다.',
      type: 'alert',
    });

    handleModal({
      isOpen: true,
      contents: '천사방 계정이 없습니다.',
      type: 'alert',
    });
    * */
  };

  const onSubmit = (data: PostAuthSignUpApiForm) => {
    if (data?.privacyAgreeYn !== 'Y') {
      handleModal({
        isOpen: true,
        title: '확인',
        contents: '개인정보 수집 및 이용에 동의해주세요.',
        type: 'alert',
      });
      return;
    }

    if (flag === '') {
      handleModal({
        isOpen: true,
        title: '확인',
        contents: '선택할 수 있는 학교를 지정해주세요.',
        type: 'alert',
      });
      return;
    } else if (flag === 'false') {
      handleModal({
        isOpen: true,
        title: '확인',
        contents: '해당 학교 정보로 가입하시겠습니까?',
        type: 'select',
        callback: () => {
          postAuthSignUp({
            ...data,
            bang1004MemberOid: bang1004MemberOid,
            bang1004Id: idPwForm.getValues('id'),
            bang1004Pw: idPwForm.getValues('password'),
          });
        },
      });
    } else if (flag === 'true') {
      handleModal({
        isOpen: true,
        title: '계정 확인',
        width: '500px',
        contents: (
          <AuthModal
            data={{
              ...data,
              bang1004Id: idPwForm.getValues('id'),
              bang1004Pw: idPwForm.getValues('password'),
              bang1004MemberOid: Number(bang1004MemberOid),
            }}
          />
        ),
        type: '',
      });
    }
  };

  return (
    <FormProvider {...form}>
      <div className='intro_contents_wrap2'>
        <h2>천사일지 사용자 등록하기</h2>
        <div className='guide_text_wrap mb-28px'>
          <div className='guide_icon'></div>
          <p>
            천사일지 사용자등록을 위해서는 천사방 아이디가 필요합니다.
            <br />
            아이디가 없으시면{' '}
            <a href='https://www.1004bang.net/bbs/register.php' target='_blank'>
              천사방
            </a>{' '}
            회원가입을 해주세요.
          </p>
        </div>

        {!auth ? (
          <form onSubmit={idPwForm.handleSubmit(() => {})}>
            <div className='sec_1004bang_info'>
              <h3 className='title underline mb-20px'>
                <span className='red-font bold mr-5px'>천사방</span> 아이디와
                비번을 입력해주세요.
              </h3>
              <TextInputGroup
                control={idPwForm.control}
                name='id'
                labeltext='아이디'
                Placeholder='천사방 아이디를 입력해주세요.'
                disabled={auth}
              />
              <PwInputGroup
                control={idPwForm.control}
                name='password'
                pwLabelText='비밀번호'
                placeholder='천사방 비밀번호를 입력해주세요.'
                disabled={auth}
              />
              <TotalBtn
                className='color1'
                btnText='천사방 계정 인증'
                type='submit'
                onClick={handleAuth}
                disabled={auth}
              />
            </div>
            <a
              href='https://www.1004bang.net/bbs/password_lost.php'
              target='_blank'
              className='link_1004bang'
            >
              <span>천사방 ID/PW 찾기</span>
            </a>
          </form>
        ) : (
          <div className='sec_1004bang_account'>
            <span>선생님의 천사방 계정이 확인되었습니다.</span>
            <h5>
              ID<b>{idPwForm.getValues('id')}</b>
            </h5>
          </div>
        )}
        {auth && (
          <AuthComponent
            onSubmit={onSubmit}
            id={idPwForm.getValues('id')}
            password={idPwForm.getValues('password')}
            flag={flag}
            setFlag={setFlag}
          />
        )}
      </div>
    </FormProvider>
  );
};

export default SignUp;

import { useState } from 'react';
import { Tab, Tabs } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import InputBtnGroup from '../../../common/components/basic/InputBtnGroup';
import TextInputGroup from '../../../common/components/basic/TextInputGroup';
import TotalBtn from '../../../common/components/basic/TotalBtn';
import useGoToNavigation from '../../../common/hooks/useGoToNavigation';
import { useModal } from '../../../common/hooks/useModal';
import { defaultFindPwApiForm, FindPwApiForm } from '../../../interface/login';
import { usePostAuthFindPwPhone } from '../../../hooks/auth/usePostAuthFindPwPhone';
import { usePostAuthFindPwEmail } from '../../../hooks/auth/usePostAuthFindPwEmail';
import { usePostEmailVerificationCode } from '../../../hooks/email_verification/usePostEmailVerificationCode';
import { usePostSmsVerificationCode } from '../../../hooks/sms-verification/usePostSmsVerificationCode';
import { useGetAuthAuthWay } from '../../../hooks/auth/useGetAuthAuthWay';

const FindPw = () => {
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  const [tabState, setTabState] = useState<string>('1');

  const { watch, getValues, control } = useForm<FindPwApiForm>({
    defaultValues: defaultFindPwApiForm,
  });

  const { mutate: postEmailVerificationCode } = usePostEmailVerificationCode();
  const { mutate: postSmsVerificationCode } = usePostSmsVerificationCode();
  const { mutate: postAuthFindPwPhone } = usePostAuthFindPwPhone();
  const { mutate: postAuthFindPwEmail } = usePostAuthFindPwEmail();

  const { data: getAuthWay } = useGetAuthAuthWay();

  // 인증번호가 잘못되었습니다.\n다시 인증하시기 바랍니다.

  const handleBack = () => goToNavigation('login', {}, false);
  const handleFindPw = () => {
    if (
      (tabState === '1' &&
        (watch('id')?.trim() === '' ||
          watch('name')?.trim() === '' ||
          watch('phoneCode')?.trim() === '' ||
          watch('phoneNumber')?.trim() === '')) ||
      (tabState === '2' &&
        (watch('id')?.trim() === '' ||
          watch('name')?.trim() === '' ||
          watch('emailCode')?.trim() === '' ||
          watch('email')?.trim() === ''))
    ) {
      handleModal({
        isOpen: true,
        contents:
          '아이디, 이름, 휴대전화번호, 인증번호를\n모두 입력 후 비밀번호 찾기 버튼을 누르세요.',
        type: 'alert',
      });
      return;
    }
    if (tabState === '1') {
      postAuthFindPwPhone(getValues(), {
        onSuccess: (res) => {
          if (String(res?.data?.code) === '0000') {
            goToNavigation(
              'login/find_pw/result',
              { token: res?.data?.result?.token, id: watch('id') },
              false,
            );
          }
        },
      });
    } else if (tabState === '2') {
      postAuthFindPwEmail(getValues(), {
        onSuccess: (res) => {
          if (String(res?.data?.code) === '0000') {
            goToNavigation(
              'login/find_pw/result',
              { token: res?.data?.result?.token, id: watch('id') },
              false,
            );
          }
        },
      });
    }
  };

  const handleAuthPhone = () => {
    if (watch('phoneNumber')?.trim() === '') {
      handleModal({
        isOpen: true,
        contents: '휴대전화번호 입력 후\n인증번호 받기 버튼을 누르세요.',
        type: 'alert',
      });
      return;
    }
    postSmsVerificationCode(watch('phoneNumber'));
  };

  const handleAuthEmail = () => {
    if (watch('email')?.trim() === '') {
      handleModal({
        isOpen: true,
        contents: '이메일을 입력 후\n인증번호 받기 버튼을 누르세요.',
        type: 'alert',
      });
      return;
    }
    postEmailVerificationCode(watch('email'));
  };

  return (
    <>
      <div className='intro_contents_wrap2'>
        <h2>비밀번호 찾기</h2>
        <Tabs
          defaultActiveKey='1'
          className='my_intro_tabs'
          onSelect={(tabKey) => setTabState(tabKey ? tabKey : '1')}
        >
          {getAuthWay?.authWay?.includes('SMS') && (
            <Tab eventKey='1' title='휴대폰 번호로 찾기'>
              <div className='tab-content'>
                <TextInputGroup
                  control={control}
                  name='id'
                  labeltext='아이디'
                  Placeholder='아이디를 입력해주세요.'
                />
                <TextInputGroup
                  control={control}
                  name='name'
                  labeltext='이름'
                  Placeholder='이름을 입력해주세요.'
                />
                <InputBtnGroup
                  control={control}
                  name='phoneNumber'
                  labeltext='휴대전화'
                  Placeholder='- 없이 입력'
                  btnClass='color2'
                  btnText='인증번호 받기'
                  onClick={handleAuthPhone}
                />
                <TextInputGroup
                  control={control}
                  name='phoneCode'
                  labeltext='인증번호'
                  Placeholder='6자리를 입력해주세요.'
                />
                <div className='bottom_btns_wrap'>
                  <TotalBtn
                    className='line'
                    btnText='돌아가기'
                    onClick={handleBack}
                  />
                  <TotalBtn
                    className='color1'
                    btnText='비밀번호 찾기'
                    onClick={handleFindPw}
                  />
                </div>
              </div>
            </Tab>
          )}
          {getAuthWay?.authWay?.includes('EMAIL') && (
            <Tab
              eventKey={getAuthWay?.authWay?.includes('SMS') ? '2' : '1'}
              title='이메일 주소로 찾기'
            >
              <div className='tab-content'>
                <TextInputGroup
                  control={control}
                  name='id'
                  labeltext='아이디'
                  Placeholder='아이디를 입력해주세요.'
                />
                <TextInputGroup
                  control={control}
                  name='name'
                  labeltext='이름'
                  Placeholder='이름을 입력해주세요.'
                />
                <InputBtnGroup
                  control={control}
                  name='email'
                  labeltext='이메일'
                  Placeholder='email@email.com'
                  btnClass='color2'
                  btnText='인증번호 받기'
                  onClick={handleAuthEmail}
                />
                <TextInputGroup
                  control={control}
                  name='emailCode'
                  labeltext='인증번호'
                  Placeholder='6자리를 입력해주세요.'
                />
                <div className='bottom_btns_wrap'>
                  <TotalBtn
                    className='line'
                    btnText='돌아가기'
                    onClick={handleBack}
                  />
                  <TotalBtn
                    className='color1'
                    btnText='비밀번호 찾기'
                    onClick={handleFindPw}
                  />
                </div>
              </div>
            </Tab>
          )}
        </Tabs>
      </div>
    </>
  );
};

export default FindPw;

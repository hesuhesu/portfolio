import { Tab, Tabs } from 'react-bootstrap';
import InputBtnGroup from '../../../common/components/basic/InputBtnGroup';
import TextInputGroup from '../../../common/components/basic/TextInputGroup';
import TotalBtn from '../../../common/components/basic/TotalBtn';
import useGoToNavigation from '../../../common/hooks/useGoToNavigation';
import { useForm } from 'react-hook-form';
import { defaultFindIdApiForm, FindIdApiForm } from '../../../interface/login';
import { useModal } from '../../../common/hooks/useModal';
import { useState } from 'react';
import { usePostEmailVerificationCode } from '../../../hooks/email_verification/usePostEmailVerificationCode';
import { usePostSmsVerificationCode } from '../../../hooks/sms-verification/usePostSmsVerificationCode';
import { usePostAuthFindIdPhone } from '../../../hooks/auth/usePostAuthFindIdPhone';
import { usePostAuthFindIdEmail } from '../../../hooks/auth/usePostAuthFindIdEmail';
import { useGetAuthAuthWay } from '../../../hooks/auth/useGetAuthAuthWay';

const FindId = () => {
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const [tabState, setTabState] = useState<string>('1');

  // 인증번호가 잘못되었습니다.\n다시 인증하시기 바랍니다.

  const { getValues, watch, control } = useForm<FindIdApiForm>({
    defaultValues: defaultFindIdApiForm,
  });
  const { mutate: postEmailVerificationCode } = usePostEmailVerificationCode();
  const { mutate: postSmsVerificationCode } = usePostSmsVerificationCode();
  const { mutate: postAuthFindIdPhone } = usePostAuthFindIdPhone();
  const { mutate: postAuthFindIdEmail } = usePostAuthFindIdEmail();

  const { data: getAuthWay } = useGetAuthAuthWay();

  const handleBack = () => goToNavigation('login', {}, false);
  const handleFindId = () => {
    if (
      (tabState === '1' &&
        (watch('name')?.trim() === '' ||
          watch('phoneCode')?.trim() === '' ||
          watch('phoneNumber')?.trim() === '')) ||
      (tabState === '2' &&
        (watch('name')?.trim() === '' ||
          watch('emailCode')?.trim() === '' ||
          watch('email')?.trim() === ''))
    ) {
      handleModal({
        isOpen: true,
        contents:
          '이름, 휴대전화번호, 인증번호를\n모두 입력 후 아이디 찾기 버튼을 누르세요.',
        type: 'alert',
      });
      return;
    }

    if (tabState === '1') {
      postAuthFindIdPhone(getValues(), {
        onSuccess: (res) => {
          if (String(res?.data?.code) === '0000') {
            goToNavigation(
              'login/find_id/result',
              { id: res?.data?.result?.id },
              false,
            );
          }
        },
      });
    } else if (tabState === '2') {
      postAuthFindIdEmail(getValues(), {
        onSuccess: (res) => {
          if (String(res?.data?.code) === '0000') {
            goToNavigation(
              'login/find_id/result',
              { id: res?.data?.result?.id },
              false,
            );
          }
        },
      });
    }
    // api 구현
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
        <h2>아이디 찾기</h2>
        <Tabs
          defaultActiveKey={tabState}
          className='my_intro_tabs'
          onSelect={(k) => setTabState(k || '1')}
        >
          {getAuthWay?.authWay?.includes('SMS') && (
            <Tab eventKey='1' title='휴대폰 번호로 찾기'>
              <div className='tab-content'>
                <TextInputGroup
                  control={control}
                  name='name'
                  className=''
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
                    btnText='아이디 찾기'
                    onClick={handleFindId}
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
                    btnText='아이디 찾기'
                    onClick={handleFindId}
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

export default FindId;

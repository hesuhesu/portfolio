import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useLocation } from 'react-router-dom';
import PwInputGroup from '../../../common/components/basic/PwInputGroup';
import TotalBtn from '../../../common/components/basic/TotalBtn';
import useGoToNavigation from '../../../common/hooks/useGoToNavigation';
import { useModal } from '../../../common/hooks/useModal';
import {
  defaultResetPwApiForm,
  ResetPwApiForm,
} from '../../../interface/login';
import { usePutAuthPw } from '../../../hooks/auth/usePutAuthPw';

const FindPwResult = () => {
  const state = useLocation();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  const { control, watch } = useForm<ResetPwApiForm>({
    defaultValues: defaultResetPwApiForm,
  });

  const { mutate: putAuthPw } = usePutAuthPw();

  useEffect(() => {
    if (state) {
      if (!state?.state?.token) {
        handleModal({
          isOpen: true,
          title: '잘못된 접근입니다.',
          contents: '비밀번호 찾기 페이지로 이동합니다.',
          type: 'alert',
          closeAction: () => goToNavigation('login', {}, false),
        });
        return;
      }
    }
  }, [state, handleModal, goToNavigation]);

  const handleBack = () => goToNavigation('login', {}, false);
  const handleResetPw = () => {
    // 값이 없을 때
    if (
      watch('newPassword')?.trim() === '' ||
      watch('confirmPassword')?.trim() === ''
    ) {
      handleModal({
        isOpen: true,
        contents: '입력값이 없습니다. \n다시 입력해주세요.',
        type: 'alert',
      });
      return;
    }

    // 일치하지 않을 때
    if (watch('newPassword')?.trim() !== watch('confirmPassword')?.trim()) {
      handleModal({
        isOpen: true,
        contents: '신규 비밀번호가 일치 하지 않습니다.\n다시 입력해주세요.',
        type: 'alert',
      });
      return;
    }
    putAuthPw({
      token: state?.state?.token,
      password: watch('confirmPassword')?.trim(),
      password2: watch('newPassword')?.trim(),
    });
  };

  return (
    <>
      <div className='intro_contents_wrap2'>
        <h2>비밀번호 찾기</h2>
        <p className='find_success_text'>
          해당 아이디 <b>{state?.state?.id}</b>의 비밀번호를 재설정 해주세요.
        </p>
        <PwInputGroup
          control={control}
          name='newPassword'
          pwLabelText='신규 비밀번호'
          placeholder='신규 비밀번호를 입력해주세요.'
        />
        <PwInputGroup
          control={control}
          name='confirmPassword'
          pwLabelText='비밀번호 확인'
          placeholder='신규 비밀번호를 다시 입력해주세요.'
        />
        <div className='bottom_btns_wrap'>
          <TotalBtn className='line' btnText='돌아가기' onClick={handleBack} />
          <TotalBtn
            className='color1'
            btnText='비밀번호 재설정'
            onClick={handleResetPw}
          />
        </div>
      </div>
    </>
  );
};
export default FindPwResult;

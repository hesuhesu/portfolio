import { useForm } from 'react-hook-form';
import ModalBtn from '../../../../common/components/basic/ModalBtn';
import useGoToNavigation from '../../../../common/hooks/useGoToNavigation';
import { useModal } from '../../../../common/hooks/useModal';
import { usePostSignUpWithKakao } from '../../../../hooks/kakao/usePostSignUpWithKakao';

const SignUpModal = ({ token }: { token: string }) => {
  const { handleModal } = useModal();
  const { mutate: postSignUpWithKakao } = usePostSignUpWithKakao();
  const { goToNavigation } = useGoToNavigation();

  const { register, handleSubmit } = useForm<{ uname: string; uphone: string }>(
    {
      defaultValues: { uname: '', uphone: '' },
    },
  );

  const onSubmit = (data: { uname: string; uphone: string }) => {
    if (!data.uname || !data.uphone) {
      handleModal({
        isOpen: true,
        contents: '모든 항목을 입력해주세요.',
        type: 'alert',
        depth: 3,
      });
      return;
    }
    postSignUpWithKakao(
      {
        uname: data.uname,
        uphone: data.uphone,
        token: token,
      },
      {
        onSuccess: (res) => {
          if (String(res?.data?.code) === '0000' && res?.status === 200) {
            handleModal({
              isOpen: true,
              depth: 3,
              contents: '회원가입이 완료되었습니다.\n 현장 선택을 진행합니다.',
              type: 'alert',
              closeAction: () => {
                localStorage.setItem(
                  'material_accessToken',
                  res?.data?.result?.accessToken,
                );
                goToNavigation('login/selected_company', {}, false);
              },
            });
            return;
          }
        },
      },
    );
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <section className='modal_body'>
        {/* <input
          type='email'
          className='my_input mb-12px'
          placeholder='이메일을 확인해주세요.'
        /> */}
        <input
          type='text'
          className='my_input mb-12px'
          placeholder='이름을 확인해주세요.'
          {...register('uname')}
        />
        <input
          type='text'
          className='my_input'
          placeholder='휴대폰 번호를 입력해주세요.'
          maxLength={11}
          inputMode='numeric'
          {...register('uphone', {
            required: true,
            pattern: /^[0-9]{1,11}$/,
          })}
          onInput={(e) => {
            const target = e.currentTarget;
            target.value = target.value.replace(/\D/g, '').slice(0, 11);
          }}
        />
      </section>
      <footer className='modal_footer'>
        <ModalBtn
          btnText='확인'
          className='color1'
          type='submit'
          onClick={handleSubmit(onSubmit)}
        />
      </footer>
    </form>
  );
};

export default SignUpModal;

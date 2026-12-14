import { useModal } from '../../../../common/hooks/useModal';

const ResetPasswordModal = ({ depth }: { depth: number }) => {
  const { closeModal } = useModal();

  return (
    <>
      <section className='modal_body'></section>
      <footer className='modal_footer'></footer>
    </>
  );
};

export default ResetPasswordModal;

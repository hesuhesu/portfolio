import { useState } from 'react';
import { useModal } from '../hooks/useModal';

const RegisterJobModal = ({ type }: { type: string }) => {
  const { handleModal } = useModal();

  const [text, setText] = useState<string>('');

  return (
    <>
      <input
        type='text'
        className='my_input'
        placeholder='직무를 입력해주세요.(최대 8글자)'
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
    </>
  );
};

export default RegisterJobModal;

import { useState } from 'react';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import { useModal } from '../../../../common/hooks/useModal';
import { usePostMemberOidQuit } from '../../../../hooks/member/usePostMemberOidQuit.tsx';

const options = [
  { id: 'op1', label: '학교변경' },
  { id: 'op2', label: '휴직' },
  { id: 'op3', label: '시스템이 불편해서' },
  { id: 'op4', label: '퇴직' },
];

const WithDrawModal = ({ oid }: { oid: number }) => {
  const { handleModal, resetModal } = useModal();
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [feedback, setFeedback] = useState<string>('');

  const { mutate: postMemberOidQuit } = usePostMemberOidQuit();

  const handleClose = () => resetModal(2);

  const handleConfirm = () => {
    if (!selectedOption) {
      handleModal({
        isOpen: true,
        contents: '탈퇴 사유를 선택해주세요.',
        type: 'alert',
        depth: 3,
      });
      return;
    }
    const payload = {
      oid,
      feedback:
        selectedOption === 'option5'
          ? feedback
          : options.find((opt) => opt.id === selectedOption)?.label || '',
    };
    postMemberOidQuit(payload);
  };

  const handleRadioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSelectedOption(value);
    if (value !== 'option5') setFeedback('');
  };

  return (
    <div className='modal_body'>
      <div className='guide_text_wrap mb-20px'>
        <div className='guide_icon'></div>
        <p>
          잠시 시간을 내어 선생님께서
          <br />
          천사일지 사용을 해제하시는 이유를 알려주시면 감사하겠습니다.
        </p>
      </div>

      <div className='radio_wrap mb-20px'>
        {options.map((opt) => (
          <label className='radio_group' key={opt.id}>
            <input
              type='radio'
              name='options'
              value={opt.id}
              checked={selectedOption === opt.id}
              onChange={handleRadioChange}
            />
            <span className='ml-5px'>{opt.label}</span>
          </label>
        ))}
      </div>

      <label className='radio_group mb-15px'>
        <input
          type='radio'
          name='options'
          value='option5'
          checked={selectedOption === 'option5'}
          onChange={handleRadioChange}
        />
        <span className='ml-5px'>기타</span>
      </label>

      <div className='textarea_wrap mb-20px'>
        <textarea
          placeholder='선생님의 소중한 의견을 적극 반영하여 더 나은 천사일지가 되도록&#10;노력하겠습니다.'
          className='my_textarea mh-123px'
          disabled={selectedOption !== 'option5'}
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
        />
      </div>

      <div className='flex_end g-10px'>
        <TotalBtn
          btnText='취소'
          className='line w-92px h-46px'
          onClick={handleClose}
        />
        <TotalBtn
          btnText='확인'
          className='color1 w-92px h-46px'
          onClick={handleConfirm}
        />
      </div>
    </div>
  );
};

export default WithDrawModal;

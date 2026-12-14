import { useState } from 'react';
import TotalBtn from '../../../common/components/basic/TotalBtn';
import ReusableModal, {
  ModalHeader,
} from '../../../common/components/modal/ReusableModal';
import { usePatchMemberPasswordReset } from '../../../hooks/member/usePatchMemberPasswordReset';
import { GetMemberOidForm } from '../../../interface/member';

const ResetPasswordModal = ({
  data,
  isOpen,
  onClose,
}: {
  data: GetMemberOidForm | null;
  isOpen: boolean;
  onClose: () => void;
}) => {
  const [text, setText] = useState<string>('');
  const { mutate: patchMemberPasswordReset } = usePatchMemberPasswordReset();

  const handleResetPassword = () => {
    patchMemberPasswordReset(
      {
        memberOid: Number(data?.oid),
        newPassword: text,
      },
      {
        onSuccess: (res) => {
          if (String(res?.data?.code) === '0000') {
            onClose();
          }
        },
      },
    );
  };

  return (
    <>
      <ReusableModal isOpen={isOpen} onClose={onClose} width='340px'>
        <ModalHeader title='비밀번호 초기화' onClose={onClose} />

        <div className='modal_body'>
          <p className='mini_title mb-10px'>변경할 비밀번호</p>
          <input
            type='text'
            className='my_input h-38px mb-20px'
            placeholder='변경할 비밀번호를 입력하세요.'
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <div className='flex_end'>
            <TotalBtn
              btnText='변경'
              className='color1 color1_2 w-92px h-46px'
              onClick={handleResetPassword}
            />
          </div>
        </div>
      </ReusableModal>
    </>
  );
};

export default ResetPasswordModal;

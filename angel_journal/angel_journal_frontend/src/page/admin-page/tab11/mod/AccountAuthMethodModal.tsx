import { useEffect, useState } from 'react';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import ReusableModal, {
  ModalHeader,
} from '../../../../common/components/modal/ReusableModal';
import { useGetOwnerAdminSettingsUserConfigAuthWay } from '../../../../hooks/owner-admin-settings/useGetOwnerAdminSettingsUserConfigAuthWay';
import { usePutOwnerAdminSettingsUserConfigAuthWay } from '../../../../hooks/owner-admin-settings/usePutOwnerAdminSettingsUserConfigAuthWay';
import { useModal } from '../../../../common/hooks/useModal';

const AccuontAuthMethodModal = ({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) => {
  const { handleModal, resetModal } = useModal();
  const { data: getOwnerAdminSettingsUserConfigAuthWay } =
    useGetOwnerAdminSettingsUserConfigAuthWay();
  const { mutate: putOwnerAdminSettingsUserConfigAuthWay } =
    usePutOwnerAdminSettingsUserConfigAuthWay();

  const [email, setEmail] = useState<boolean>(false);
  const [sms, setSms] = useState<boolean>(false);

  useEffect(() => {
    if (!getOwnerAdminSettingsUserConfigAuthWay) return;

    if (getOwnerAdminSettingsUserConfigAuthWay?.authWay === 'EMAIL_SMS') {
      setEmail(true);
      setSms(true);
    } else if (getOwnerAdminSettingsUserConfigAuthWay?.authWay === 'EMAIL') {
      setEmail(true);
      setSms(false);
    } else if (getOwnerAdminSettingsUserConfigAuthWay?.authWay === 'SMS') {
      setEmail(false);
      setSms(true);
    }
  }, [getOwnerAdminSettingsUserConfigAuthWay]);

  const handleSave = () => {
    if (!email && !sms) {
      handleModal({
        isOpen: true,
        title: '계정인증방법 설정',
        contents: '하나 이상의 인증방법을 선택해 주세요.',
        type: 'alert',
      });
      return;
    }
    putOwnerAdminSettingsUserConfigAuthWay(
      email && sms ? 'EMAIL|SMS' : email ? 'EMAIL' : sms ? 'SMS' : '',
      {
        onSuccess: (res) => {
          if (String(res?.data?.code) === '0000' && res?.status === 200) {
            onClose();
            return;
          }
        },
      },
    );
  };

  return (
    <>
      <ReusableModal isOpen={isOpen} onClose={onClose} width='520px'>
        <ModalHeader
          title='계정인증방법 설정'
          onClose={onClose}
          className='t-center'
        />

        <div className='modal_body'>
          <div className='input_group flex_col_center mb-25px'>
            <span className='mb-0px t-center m-auto'>대상</span>
            <div className='checkbox_wrap flex_center mt-20px'>
              <div className='checkbox_group'>
                <input
                  type='checkbox'
                  className='my_checkbox'
                  id='op1'
                  checked={sms}
                  onChange={() => setSms(!sms)}
                />
                <label htmlFor='op1' className='login_label'>
                  SMS 찾기
                </label>
              </div>
              <div className='checkbox_group'>
                <input
                  type='checkbox'
                  className='my_checkbox'
                  id='op2'
                  checked={email}
                  onChange={() => setEmail(!email)}
                />
                <label htmlFor='op2' className='login_label'>
                  이메일 찾기
                </label>
              </div>
            </div>
          </div>
          <div className='flex_row_between'>
            <div className='guide_text_wrap'>
              <div className='guide_icon' />
              <p>계정찾기에 사용할 방법을 선택 할 수 있습니다.</p>
            </div>

            <TotalBtn
              btnText='저장'
              className='color1 color1_2 w-92px h-46px'
              onClick={handleSave}
            />
          </div>
        </div>
      </ReusableModal>
    </>
  );
};

export default AccuontAuthMethodModal;

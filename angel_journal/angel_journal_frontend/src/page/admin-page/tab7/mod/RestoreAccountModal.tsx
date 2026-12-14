import dayjs from 'dayjs';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import ReusableModal, {
  ModalHeader,
} from '../../../../common/components/modal/ReusableModal';
import { GetOwnerAdminSettingsUserSearchFormData } from '../../../../interface/owner-admin-settings';
import { useModal } from '../../../../common/hooks/useModal';
import { usePatchOwnerAdminSettingsUserMembersMemberOidRestore } from '../../../../hooks/owner-admin-settings/usePatchOwnerAdminSettingsUserMembersMemberOidRestore';

const RestoreAccountModal = ({
  data,
  isOpen,
  onClose,
}: {
  data: GetOwnerAdminSettingsUserSearchFormData;
  isOpen: boolean;
  onClose: () => void;
}) => {
  const { handleModal } = useModal();

  const { mutate: patchOwnerAdminSettingsUserMembersMemberOidRestore } =
    usePatchOwnerAdminSettingsUserMembersMemberOidRestore();

  const handleRestore = () => {
    handleModal({
      isOpen: true,
      type: 'alert',
      title: '알림',
      contents: '계정을 복구하시겠습니까?',
      callback: () => {
        patchOwnerAdminSettingsUserMembersMemberOidRestore(data?.memberOid, {
          onSuccess: (res) => {
            if (String(res?.data?.code) === '0000' && res?.status === 200) {
              onClose();
            }
          },
        });
      },
    });
  };

  return (
    <>
      <ReusableModal isOpen={isOpen} onClose={onClose} width='520px'>
        <ModalHeader title='천사일지 사용 해지 회원' onClose={onClose} />

        <div className='modal_body'>
          <div className='my_table_wrap mb-20px'>
            <table className='my_table basic_table col_table'>
              <colgroup>
                <col style={{ width: '140px' }} />
              </colgroup>
              <tbody>
                <tr>
                  <th>아이디</th>
                  <td>{data?.memberId ? data.memberId : '-'}</td>
                </tr>
                <tr>
                  <th>학교명</th>
                  <td>{data?.schoolName ? data.schoolName : '-'}</td>
                </tr>
                <tr>
                  <th>가입일자</th>
                  <td>
                    {data?.registDt
                      ? dayjs(data?.registDt).format('YYYY.MM.DD')
                      : '-'}
                  </td>
                </tr>
                <tr>
                  <th>해지신청일시</th>
                  <td>
                    <b>2025.07.29</b> 10:11
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className='flex_end'>
            <TotalBtn
              btnText='복구'
              className='color1 w-92px h-46px'
              onClick={handleRestore}
            />
          </div>
        </div>
      </ReusableModal>
    </>
  );
};

export default RestoreAccountModal;

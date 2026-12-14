import dayjs from 'dayjs';
import ReusableModal, {
  ModalHeader,
} from '../../../../common/components/modal/ReusableModal';
import { useGetOwnerAdminSettingsUserMembersMemberOidLoginHistory } from '../../../../hooks/owner-admin-settings/useGetOwnerAdminSettingsUserMembersMemberOidLoginHistory';
import {
  GetOwnerAdminSettingsUserMembersMemberOidLoginHistoryForm,
  GetOwnerAdminSettingsUserSearchFormData,
} from '../../../../interface/owner-admin-settings';

const ConnectLogModal = ({
  data,
  isOpen,
  onClose,
}: {
  data: GetOwnerAdminSettingsUserSearchFormData;
  isOpen: boolean;
  onClose: () => void;
}) => {
  const { data: getOwnerAdminSettingsUserMembersMemberOidLoginHistory } =
    useGetOwnerAdminSettingsUserMembersMemberOidLoginHistory(data?.memberOid);
  return (
    <>
      <ReusableModal isOpen={isOpen} onClose={onClose} width='435px'>
        <ModalHeader title='접속 일시' onClose={onClose} />

        <div className='modal_body'>
          <div className='modal_card_contents_wrap2 pd_14_15 mb-12px'>
            <span className='card_title'>아이디</span>
            <span className='point'>{data?.memberId}</span>
          </div>
          <div className='flex_end mb-12px'>* 지난 1년 기준</div>
          <div className='my_table_wrap mb-20px admin_table_wrap2'>
            <table className='my_table basic_table'>
              <colgroup>
                <col style={{ width: '140px' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>접속일시</th>
                </tr>
              </thead>
              <tbody>
                {getOwnerAdminSettingsUserMembersMemberOidLoginHistory?.map(
                  (
                    item: GetOwnerAdminSettingsUserMembersMemberOidLoginHistoryForm,
                  ) => (
                    <tr>
                      <td>
                        <b>
                          {item.loginDt
                            ? dayjs(item.loginDt).format('YYYY.MM.DD')
                            : ''}
                        </b>{' '}
                        {item.loginDt
                          ? dayjs(item.loginDt).format('HH:mm')
                          : ''}
                      </td>
                    </tr>
                  ),
                )}
              </tbody>
            </table>
          </div>
        </div>
      </ReusableModal>
    </>
  );
};

export default ConnectLogModal;

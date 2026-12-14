import { useEffect, useState } from 'react';
import TotalBtn from '../../../common/components/basic/TotalBtn';
import ReusableModal, {
  ModalHeader,
} from '../../../common/components/modal/ReusableModal';
import { useGetMemberOid } from '../../../hooks/member/useGetMemberOid';
import { usePatchMemberOidAdminMemo } from '../../../hooks/member/usePatchMemberOidAdminMemo';
import { GetMemberOidFormSchoolList } from '../../../interface/member';
import ResetPasswordModal from './ResetPasswordModal';

const WriterInformationModal = ({
  oid,
  isOpen,
  onClose,
}: {
  oid: number | null;
  isOpen: boolean;
  onClose: () => void;
}) => {
  const { data: getMemberOid } = useGetMemberOid(oid ?? null);
  const { mutate: patchMemberOidAdminMemo } = usePatchMemberOidAdminMemo();

  const [text, setText] = useState<string>(
    getMemberOid?.author?.adminMemo ?? '',
  );

  // Sync with query data when it updates
  useEffect(() => {
    if (getMemberOid?.adminMemo !== undefined) {
      setText(getMemberOid.adminMemo);
    }
  }, [getMemberOid?.adminMemo]);

  const handleModifyMemo = () => {
    if (getMemberOid?.oid)
      patchMemberOidAdminMemo({
        oid: getMemberOid?.oid,
        adminMemo: text,
      });
  };

  const [resetPasswordModal, setResetPasswordModal] = useState<boolean>(false);

  return (
    <>
      <ReusableModal isOpen={isOpen} onClose={onClose} width='520px'>
        <ModalHeader title='작성자 정보' onClose={onClose} />

        <div className='modal_body'>
          <div className='my_table_wrap mb-20px'>
            <table className='my_table basic_table col_table'>
              <colgroup>
                <col style={{ width: '140px' }} />
              </colgroup>
              <tbody>
                <tr>
                  <th>작성자</th>
                  <td>
                    {getMemberOid?.name ? getMemberOid?.name : '-'} [
                    {getMemberOid?.memberId
                      ? getMemberOid?.memberId?.slice(4)
                      : '-'}
                    ]
                  </td>
                </tr>
                <tr>
                  <th>학교</th>
                  <td>
                    {getMemberOid?.schoolList
                      ?.map(
                        (school: GetMemberOidFormSchoolList) =>
                          `${school.name} [${school.addr1 ? school.addr1 : '-'} / ${school.addr2 ? school.addr2 : '-'}]`,
                      )
                      .join(',\n')}
                  </td>
                </tr>
                <tr>
                  <th>회원 레벨</th>
                  <td>{getMemberOid?.level ? getMemberOid?.level : '-'}</td>
                </tr>
                <tr>
                  <th>E-mail</th>
                  <td>{getMemberOid?.email ? getMemberOid?.email : '-'}</td>
                </tr>
                <tr>
                  <th>연락처</th>
                  <td>
                    {getMemberOid?.mobilePhone
                      ? getMemberOid?.mobilePhone
                      : '-'}
                  </td>
                </tr>
                <tr>
                  <th>보건실 연락처</th>
                  <td>
                    {getMemberOid?.schoolList
                      ?.map((school: GetMemberOidFormSchoolList) =>
                        school.roomTel ? school.roomTel : '-',
                      )
                      .join('\n')}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className='mini_title mb-10px'>관리자 메모</p>
          <div className='textarea_wrap mb-20px'>
            <textarea
              className='my_textarea mh-123px'
              placeholder='메모를 입력해주세요.'
              value={text}
              onChange={(e) => setText(e.target.value)}
            ></textarea>
          </div>
          <div className='flex_row_between'>
            <TotalBtn
              btnText='비밀번호 초기화'
              className='line w-140px h-46px'
              onClick={() => setResetPasswordModal(true)}
            />
            <TotalBtn
              btnText='저장'
              className='color1 color1_2 w-92px h-46px'
              onClick={handleModifyMemo}
            />
          </div>
        </div>
      </ReusableModal>
      {resetPasswordModal && (
        <ResetPasswordModal
          data={getMemberOid}
          isOpen={resetPasswordModal}
          onClose={() => setResetPasswordModal(false)}
        />
      )}
    </>
  );
};

export default WriterInformationModal;

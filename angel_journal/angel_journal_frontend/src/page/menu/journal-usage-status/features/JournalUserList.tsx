import { useAtomValue } from 'jotai';
import { useEffect, useState } from 'react';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import EmptyTr from '../../../../common/components/EmptyTr';
import { useModal } from '../../../../common/hooks/useModal';
import { useResetData } from '../../../../common/hooks/useResetData';
import { jwtInfo } from '../../../../common/state';
import { maskId } from '../../../../common/utils/maskId';
import { usePostAdminMemberSendOut } from '../../../../hooks/admin-member-using-list/usePostAdminMemberSendOut';
import { usePostAdminMemberTransferAdmin } from '../../../../hooks/admin-member-using-list/usePostAdminMemberTransferAdmin';
import {
  GetAdminMemberUsingListApiFormMemberList,
  GetAdminMemberUsingListForm,
} from '../../../../interface/admin-member-using-list';
import ResearchLogModal from '../../my-info/mod/ResearchLogModal';

const JournalUserList = ({
  getAdminMemberUsingList,
  activeTab,
}: {
  getAdminMemberUsingList: GetAdminMemberUsingListForm;
  activeTab: string;
}) => {
  const jwt = useAtomValue(jwtInfo);

  const { handleModal } = useModal();
  const { resetData } = useResetData();

  const { mutate: PostAdminMemberSendOutApiForm } = usePostAdminMemberSendOut();
  const { mutate: PostAdminMemberTransferAdminApiForm } =
    usePostAdminMemberTransferAdmin();

  // ✅ 선택된 사용자 oid 상태
  const [checkedMemberIds, setCheckedMemberIds] = useState<
    GetAdminMemberUsingListApiFormMemberList[]
  >([]);
  // ✅ 전체 선택 여부
  const [isAllChecked, setIsAllChecked] = useState(false);

  // ✅ 상위 체크박스 클릭 시 전체 선택/해제
  const handleAllCheck = () => {
    if (isAllChecked) {
      setCheckedMemberIds([]);
      setIsAllChecked(false);
    } else {
      const allIds = getAdminMemberUsingList?.memberList?.map((m) => m) ?? [];
      setCheckedMemberIds(allIds);
      setIsAllChecked(true);
    }
  };

  // ✅ 개별 체크박스 클릭 시
  const handleCheck = (member: GetAdminMemberUsingListApiFormMemberList) => {
    setCheckedMemberIds((prev) =>
      prev.includes(member)
        ? prev.filter((m) => m !== member)
        : [...prev, member],
    );
  };

  useEffect(() => {
    if (getAdminMemberUsingList) {
      setCheckedMemberIds([]);
      setIsAllChecked(false);
    }
  }, [getAdminMemberUsingList]);

  // ✅ 선택 상태가 변하면 상단 체크박스 상태도 업데이트
  useEffect(() => {
    const total = getAdminMemberUsingList?.memberList?.length ?? 0;
    const checked = checkedMemberIds.length;
    setIsAllChecked(total > 0 && checked === total);
  }, [checkedMemberIds]);

  const handleResearchLogModal = (oid: number) => {
    setateResearchLogModalOpen(true);
    setResearchLogMemberOid(oid);
  };

  // ✅ 관리자 권한 양도
  const handleTransferAdmin = () => {
    if (checkedMemberIds.length === 0) {
      handleModal({
        isOpen: true,
        title: '확인',
        contents: '권한을 양도할 사용자를 선택해주세요.',
        type: 'alert',
      });
      return;
    }
    const allowYn = jwt?.schoolList?.find(
      (s) => s.oid === getAdminMemberUsingList?.schoolOid,
    )?.adminYn;

    if (allowYn !== 'Y') {
      handleModal({
        isOpen: true,
        title: '확인',
        contents: '해당 작업을 수행할 권한이 없습니다.',
        type: 'alert',
      });
      return;
    }

    if (checkedMemberIds.length > 1) {
      handleModal({
        isOpen: true,
        title: '확인',
        contents: '관리자 권한은 한 명에게만 양도할 수 있습니다.',
        type: 'alert',
      });
      return;
    }

    if (checkedMemberIds[0]?.id === jwt?.loginId) {
      handleModal({
        isOpen: true,
        title: '확인',
        contents: '본인에게는 권한을 양도할 수 없습니다.',
        type: 'alert',
      });
      return;
    }

    handleModal({
      isOpen: true,
      title: '확인',
      contents: `ID ${maskId(checkedMemberIds[0]?.id)}(${checkedMemberIds[0]?.name}) 님에게\n 권한을 양도하시겠습니까?`,
      type: 'select',
      depth: 1,
      callback: () => {
        PostAdminMemberTransferAdminApiForm(
          {
            memberOid: Number(jwt?.['1004IlgUserOid']),
            newMemberOid: checkedMemberIds[0]?.oid,
            schoolOid: Number(activeTab) ?? null,
          },
          {
            onSuccess: (res) => {
              if (String(res?.data?.code) === '0000' && res?.status === 200) {
                handleModal({
                  isOpen: true,
                  title: '완료',
                  contents: `ID ${maskId(checkedMemberIds[0]?.id)}(${checkedMemberIds[0]?.name}) 님에게\n 권한을 양도 완료했습니다.`,
                  type: 'alert',
                  depth: 2,
                  closeAction: () => {
                    resetData();
                  },
                });
                setCheckedMemberIds([]);
              }
            },
          },
        );
      },
    });
  };

  // ✅ 사용자 내보내기
  const handleSendOut = () => {
    if (checkedMemberIds.length === 0) {
      handleModal({
        isOpen: true,
        title: '확인',
        contents: '내보낼 사용자를 선택해주세요.',
        type: 'alert',
      });
      return;
    }
    PostAdminMemberSendOutApiForm({
      memberOidList: checkedMemberIds.map((m) => m.oid),
      schoolOid: Number(activeTab) ?? null,
    });
  };

  const [isResearchLogModalOpen, setateResearchLogModalOpen] = useState(false);
  const [researchLogMemberOid, setResearchLogMemberOid] = useState<
    number | null
  >(null);

  return (
    <>
      {isResearchLogModalOpen && (
        <ResearchLogModal
          oid={Number(researchLogMemberOid)}
          isOpen={isResearchLogModalOpen}
          onClose={() => setateResearchLogModalOpen(false)}
        />
      )}
      <h3 className='title underline mt-30px mb-25px'>
        일지 사용자 목록
        <div className='result_count'>
          <span className='point'>
            {getAdminMemberUsingList?.memberList?.length ?? 0}
          </span>
          건
        </div>
      </h3>

      <div className='my_table_wrap popup_table mb-20px'>
        <table className='my_table basic_table'>
          <colgroup>
            {jwt?.schoolList?.find(
              (s) => s.oid === getAdminMemberUsingList?.schoolOid,
            )?.adminYn === 'Y' && <col style={{ width: '60px' }} />}
            <col style={{ width: '60px' }} />
            <col style={{ width: '120px' }} />
            <col />
            <col style={{ width: '100px' }} />
            <col style={{ width: '160px' }} />
            {jwt?.schoolList?.find(
              (s) => s.oid === getAdminMemberUsingList?.schoolOid,
            )?.adminYn === 'Y' && <col style={{ width: '160px' }} />}
          </colgroup>
          <thead>
            <tr>
              {jwt?.schoolList?.find(
                (s) => s.oid === getAdminMemberUsingList?.schoolOid,
              )?.adminYn === 'Y' && (
                <th>
                  <input
                    type='checkbox'
                    className='my_checkbox'
                    checked={isAllChecked}
                    onChange={handleAllCheck}
                  />
                </th>
              )}
              <th>No.</th>
              <th>권한</th>
              <th>ID</th>
              <th>이름</th>
              <th>보건실 연락처</th>
              {jwt?.schoolList?.find(
                (s) => s.oid === getAdminMemberUsingList?.schoolOid,
              )?.adminYn === 'Y' && <th>접속 기록</th>}
            </tr>
          </thead>
          <tbody>
            {getAdminMemberUsingList?.memberList?.length > 0 ? (
              getAdminMemberUsingList?.memberList?.map((item, index) => (
                <tr key={item.oid}>
                  {jwt?.schoolList?.find(
                    (s) => s.oid === getAdminMemberUsingList?.schoolOid,
                  )?.adminYn === 'Y' && (
                    <td>
                      <input
                        type='checkbox'
                        className='my_checkbox'
                        checked={checkedMemberIds.includes(item)}
                        onChange={() => handleCheck(item)}
                      />
                    </td>
                  )}
                  <td>{index + 1}</td>
                  <td>
                    <div className='flex_row_center_center'>
                      <span
                        className={item.adminYn === 'Y' ? 'mark4' : 'mark5'}
                      />
                      선생님
                    </div>
                  </td>
                  <td>
                    {item.id && item.id !== jwt?.loginId
                      ? maskId(item.id)
                      : item.id}
                  </td>
                  <td>{item.name}</td>
                  <td>{item.roomTel}</td>
                  {jwt?.schoolList?.find(
                    (s) => s.oid === getAdminMemberUsingList?.schoolOid,
                  )?.adminYn === 'Y' && (
                    <td className='pd-0px'>
                      <TotalBtn
                        btnText='접속 기록 확인'
                        className='color3 mini_table_btn h-32px w-106px'
                        onClick={() => handleResearchLogModal(item.oid)}
                      />
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <EmptyTr colSpan={7} />
            )}
          </tbody>
        </table>
      </div>

      <div className='flex_end g-8px mb-25px'>
        {jwt?.schoolList?.find(
          (s) => s.oid === getAdminMemberUsingList?.schoolOid,
        )?.adminYn === 'Y' && (
          <TotalBtn
            btnText='내보내기'
            className='line w-92px h-46px'
            onClick={handleSendOut}
          />
        )}
        {jwt?.schoolList?.find(
          (s) => s.oid === getAdminMemberUsingList?.schoolOid,
        )?.adminYn === 'Y' && (
          <TotalBtn
            btnText='권한 양도'
            className='color1 w-92px h-46px'
            onClick={handleTransferAdmin}
          />
        )}
      </div>
    </>
  );
};

export default JournalUserList;

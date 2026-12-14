import { useEffect, useState } from 'react';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import EmptyTr from '../../../../common/components/EmptyTr';
import { usePostAdminMemberAllowDeny } from '../../../../hooks/admin-member-using-list/usePostAdminMemberAllowDeny';
import { GetAdminMemberUsingListForm } from '../../../../interface/admin-member-using-list';
import { maskId } from '../../../../common/utils/maskId';
import { jwtInfo } from '../../../../common/state';
import { useAtomValue } from 'jotai';
import { useModal } from '../../../../common/hooks/useModal';

const JournalWaitingList = ({
  getAdminMemberUsingList,
}: {
  getAdminMemberUsingList: GetAdminMemberUsingListForm;
}) => {
  const jwt = useAtomValue(jwtInfo);
  const { handleModal } = useModal();
  // 선택한 ‘홍길동1, 홍길동2’ 선생님을\n 반려 하시겠습니까?
  // 선택한 ‘홍길동1, 홍길동2’ 선생님을\n 승인 하시겠습니까?

  const { mutate: postAdminMemberAllowDeny } = usePostAdminMemberAllowDeny();

  // ✅ 선택된 사용자 oid 상태
  const [checkedMemberIds, setCheckedMemberIds] = useState<number[]>([]);
  // ✅ 전체 선택 여부
  const [isAllChecked, setIsAllChecked] = useState(false);

  // ✅ 상위 체크박스 클릭 시 전체 선택/해제
  const handleAllCheck = () => {
    if (isAllChecked) {
      setCheckedMemberIds([]);
      setIsAllChecked(false);
    } else {
      const allIds =
        getAdminMemberUsingList?.waitingList?.map((m) => m.oid) ?? [];
      setCheckedMemberIds(allIds);
      setIsAllChecked(true);
    }
  };

  // ✅ 개별 체크박스 클릭 시
  const handleCheck = (oid: number) => {
    setCheckedMemberIds((prev) =>
      prev.includes(oid) ? prev.filter((id) => id !== oid) : [...prev, oid],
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
    const total = getAdminMemberUsingList?.waitingList?.length ?? 0;
    const checked = checkedMemberIds.length;
    setIsAllChecked(total > 0 && checked === total);
  }, [checkedMemberIds]);

  // const handleAllowDeny = (status: 'Y' | 'N') => {
  //   handleModal({
  //     isOpen: true,
  //     title: '확인',
  //     contents: `해당 사용자들을 ${status === 'Y' ? '승인' : '반려'} 하시겠습니까?`,
  //     depth: 1,
  //     type: 'select',
  //     callback: () => {
  //       postAdminMemberAllowDeny(
  //         {
  //           memberOidList: checkedMemberIds,
  //           schoolOid: getAdminMemberUsingList?.schoolOid ?? 0,
  //           type: status,
  //         },
  //         {
  //           onSuccess: (res) => {
  //             if (String(res?.data?.code) === '0000' && res?.status === 200)
  //               setCheckedMemberIds([]);
  //           },
  //         },
  //       );
  //     },
  //   });
  // };

  const handleAllowDeny = (status: 'Y' | 'N') => {
    const allIds =
      getAdminMemberUsingList?.waitingList?.map((m) => m.oid) ?? [];

    // 승인(Y) + 선택 없음 → 전체 승인
    const targetIds =
      status === 'Y' && checkedMemberIds.length === 0
        ? allIds
        : checkedMemberIds;

    // 반려(N)인데 선택 없음이면 막아도 됨 (선택 사항)
    if (status === 'N' && targetIds.length === 0) {
      handleModal({
        isOpen: true,
        title: '안내',
        contents: '반려할 사용자를 선택해주세요.',
        type: 'alert',
      });
      return;
    }

    handleModal({
      isOpen: true,
      title: '확인',
      contents:
        status === 'Y'
          ? targetIds.length === allIds.length
            ? '전체 사용자를 승인하시겠습니까?'
            : '선택한 사용자를 승인하시겠습니까?'
          : '선택한 사용자를 반려하시겠습니까?',
      depth: 1,
      type: 'select',
      callback: () => {
        postAdminMemberAllowDeny(
          {
            memberOidList: targetIds,
            schoolOid: getAdminMemberUsingList?.schoolOid ?? 0,
            type: status,
          },
          {
            onSuccess: (res) => {
              if (String(res?.data?.code) === '0000' && res?.status === 200) {
                setCheckedMemberIds([]);
                setIsAllChecked(false);
              }
            },
          },
        );
      },
    });
  };

  return (
    <>
      <h3 className='title underline mt-30px mb-25px'>
        보건일지 사용 대기자 목록
        <div className='result_count'>
          <span className='point'>
            {getAdminMemberUsingList?.waitingList?.length ?? 0}
          </span>
          건
        </div>
      </h3>
      <div className='my_table_wrap popup_table mb-20px'>
        <table className='my_table basic_table'>
          <colgroup>
            <col style={{ width: '60px' }} />
            <col style={{ width: '70px' }} />
            <col />
            <col style={{ width: '276px' }} />
          </colgroup>
          <thead>
            <tr>
              <th>
                <input
                  type='checkbox'
                  className='my_checkbox'
                  checked={isAllChecked}
                  onChange={handleAllCheck}
                />
              </th>
              <th>No.</th>
              <th>ID</th>
              <th>이름</th>
            </tr>
          </thead>
          <tbody>
            {getAdminMemberUsingList?.waitingList?.length > 0 ? (
              getAdminMemberUsingList?.waitingList?.map((item, index) => (
                <tr>
                  <td>
                    <input
                      type='checkbox'
                      className='my_checkbox'
                      checked={checkedMemberIds.includes(item.oid)}
                      onChange={() => handleCheck(item.oid)}
                    />
                  </td>
                  <td>{index + 1}</td>
                  <td>
                    {item.id && item.id !== jwt?.loginId
                      ? maskId(item.id)
                      : item.id}
                  </td>
                  <td>{item.name}</td>
                </tr>
              ))
            ) : (
              <EmptyTr colSpan={4} />
            )}
          </tbody>
        </table>
      </div>
      <div className='flex_end g-8px'>
        <TotalBtn
          btnText='반려'
          className='line w-92px h-46px'
          onClick={() => handleAllowDeny('N')}
          disabled={getAdminMemberUsingList?.waitingList?.length === 0}
        />
        <TotalBtn
          btnText='승인'
          className='color1 w-92px h-46px'
          onClick={() => handleAllowDeny('Y')}
          disabled={getAdminMemberUsingList?.waitingList?.length === 0}
        />
      </div>
    </>
  );
};

export default JournalWaitingList;

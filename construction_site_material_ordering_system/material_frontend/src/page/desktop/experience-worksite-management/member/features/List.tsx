import { useAtomValue } from 'jotai';
import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import TotalBtn from '../../../../../common/components/button/TotalBtn';
import EmptyTr from '../../../../../common/components/EmptyTr';
import { useModal } from '../../../../../common/hooks/useModal';
import { useRole } from '../../../../../common/hooks/useRole';
import BulkMemberExposureModal from '../../../../../common/mod/BulkMemberExposureModal';
import ExperienceSearchTeamModal from '../mod/ExperienceSearchTeamModal';
import { jwtInfo } from '../../../../../common/state';
import { formatPhoneNumber } from '../../../../../common/utils/formatPhoneNumber';
import {
  useExperienceDeleteMemberId,
  useExperiencePutBulkMemberExposure,
} from '../../_local/worksiteLocalHooks';
import {
  GetMemberApiForm,
  GetMemberForm,
  GetMemberFormList,
} from '../../../../../interface/member';
import MemberModifyModal from '../mod/MemberModifyModal';
import { formatNumberComma } from '../../../../../common/utils/formatNumberComma';
import { getMemberViewPriceAccessLabel } from '../../../../../common/utils/formatMemberViewPriceAccess';
import { filterMemberList } from '../../../../../common/utils/filterMemberList';
import '../../../worksite-management/member/features/worksite-management-member-features-list.scss';

const List = ({
  getMember,
  searchParams,
}: {
  getMember: GetMemberForm;
  searchParams: GetMemberApiForm;
}) => {
  const { id } = useParams<{ id: string }>();

  const jwt = useAtomValue(jwtInfo);
  const { role } = useRole();

  const { handleModal } = useModal();

  const { mutateAsync: deleteMemberId } = useExperienceDeleteMemberId();
  const { mutate: putBulkMemberExposure } = useExperiencePutBulkMemberExposure(
    2,
    jwt?.uid,
  );

  // 선택된 memberId 목록
  const [selectedIds, setSelectedIds] = useState<GetMemberFormList[]>([]);

  useEffect(() => {
    if (!getMember) return;
    setSelectedIds([]);
  }, [getMember, searchParams.teamId, searchParams.viewPriceFilter]);

  const memberList = useMemo(
    () => filterMemberList(getMember?.list, searchParams),
    [getMember?.list, searchParams.teamId, searchParams.viewPriceFilter],
  );

  const selectableMembers = useMemo(() => {
    return memberList.filter((item) => Number(role) < Number(item.role));
  }, [memberList, role]);

  const allChecked = useMemo(() => {
    return (
      selectableMembers.length > 0 &&
      selectedIds.length === selectableMembers.length
    );
  }, [selectedIds, selectableMembers]);

  // 개별 체크 처리
  const handleCheck = (item: GetMemberFormList) => {
    setSelectedIds((prev) =>
      prev.includes(item)
        ? prev.filter((member) => member !== item)
        : [...prev, item],
    );
  };
  // 전체 체크 처리
  const handleCheckAll = () => {
    if (allChecked) {
      // 전체 해제
      setSelectedIds([]);
    } else {
      // ✅ 권한상 선택 가능한 멤버만 전체 선택
      const selectableMembers = memberList.filter(
        (item) => Number(role) < Number(item.role),
      );

      setSelectedIds(selectableMembers);
    }
  };

  const handleTeamSearchModal = () => {
    handleModal({
      isOpen: true,
      className: 'm_sm',
      title: '팀 검색',
      contents: <ExperienceSearchTeamModal siteId={Number(id)} />,
      type: '',
      depth: 1,
    });
  };

  const handleBulkExposureModal = () => {
    handleModal({
      isOpen: true,
      className: 'm_md',
      title: '단가 권한 일괄처리',
      contents: (
        <BulkMemberExposureModal
          siteId={Number(id)}
          members={getMember?.list ?? []}
          excludeUid={jwt?.uid}
          onApply={(form) => putBulkMemberExposure(form)}
        />
      ),
      type: '',
      depth: 1,
    });
  };

  const handleReject = () => {
    if (selectedIds.length === 0) {
      handleModal({
        isOpen: true,
        contents: '거절할 멤버를 선택해주세요.',
        type: 'alert',
      });
      return;
    }

    handleModal({
      isOpen: true,
      contents: '해당 멤버들을 거절하시겠습니까?',
      type: 'select',
      callback: async () => {
        try {
          await Promise.all(
            selectedIds.map((member) =>
              deleteMemberId({
                id: Number(member.uid),
                status: '3',
                siteId: Number(id),
                teamId: Number(member.teamId),
              }),
            ),
          );

          // ✅ 모든 API 완료 후
          setSelectedIds([]);
        } catch (e) {
          console.error(e);
        }
      },
    });
  };

  const handleAccept = () => {
    if (selectedIds.length === 0) {
      handleModal({
        isOpen: true,
        contents: '수락할 멤버를 선택해주세요.',
        type: 'alert',
      });
      return;
    }

    handleModal({
      isOpen: true,
      contents: '해당 멤버들을 수락하시겠습니까?',
      type: 'select',
      callback: async () => {
        try {
          await Promise.all(
            selectedIds.map((member) =>
              deleteMemberId({
                id: Number(member.uid),
                status: '2',
                siteId: Number(id),
                teamId: Number(member.teamId),
              }),
            ),
          );

          // ✅ 모든 API 완료 후
          setSelectedIds([]);
        } catch (e) {
          console.error(e);
        }
      },
    });
  };

  const handleMemberModify = (data: GetMemberFormList) => {
    if (data?.status === '1') {
      handleModal({
        isOpen: true,
        contents: '승인 대기중인 멤버는 수정할 수 없습니다.',
        type: 'alert',
      });
      return;
    }
    if (role && role > Number(data?.role)) {
      handleModal({
        isOpen: true,
        contents: '본인보다 높은 권한의 멤버는 수정할 수 없습니다.',
        type: 'alert',
      });
      return;
    }
    handleModal({
      isOpen: true,
      title: '멤버 권한 수정',
      className: 'm_md',
      contents: <MemberModifyModal data={data} />,
      type: '',
    });
  };

  const memberTableColSpan = role === 2 || role === 3 || role === 4 ? 11 : 10;

  const handleRequestPermissionClick = (
    e: React.MouseEvent,
    item: GetMemberFormList,
  ) => {
    e.stopPropagation();
    if (role === 5) return;
    if (item.uid === jwt?.uid) {
      handleModal({
        isOpen: true,
        contents: '본인은 수정할 수 없습니다.',
        type: 'alert',
      });
      return;
    }
    handleMemberModify(item);
  };

  return (
    <>
      <section className='main_contents worksite-member-list'>
        <div className='flex_row_between_center mb-14px'>
          <h3 className='title'>
            멤버 목록
            <span className='point'>
              {formatNumberComma(memberList.length)}
            </span>
            건
          </h3>
          <div className='flex_row g-8px'>
            {(role === 2 || role === 3 || role === 4) && (
              <>
                <TotalBtn
                  btnText='거절'
                  className='red'
                  onClick={handleReject}
                  disabled
                />
                <TotalBtn
                  btnText='수락'
                  className='color1'
                  onClick={handleAccept}
                  disabled
                />
                <TotalBtn
                  btnText='팀 관리'
                  className='color3'
                  onClick={handleTeamSearchModal}
                />
              </>
            )}
            {(role === 2 || role === 3) && (
              <TotalBtn
                btnText='단가 권한 일괄처리'
                className='worksite-member-list__bulk-exposure-btn'
                onClick={handleBulkExposureModal}
              />
            )}
          </div>
        </div>
        <div className='table_wrap mb-16px'>
          <table className='my_table web_table'>
            {/* <table className='my_table web_table' style={{ minWidth: '1690px' }}>*/}
            <colgroup>
              {(role === 2 || role === 3 || role === 4) && (
                <col style={{ width: '70px' }} />
              )}
              <col style={{ width: '70px' }} />
              <col style={{ width: '200px' }} />
              <col style={{ width: '220px' }} />
              <col style={{ width: '220px' }} />
              <col className='t_auto' />
              <col style={{ width: '240px' }} />
              <col style={{ width: '90px' }} />
              <col style={{ width: '90px' }} />
              <col style={{ width: '200px' }} />
              <col style={{ width: '130px' }} />
            </colgroup>
            <thead>
              <tr>
                {(role === 2 || role === 3 || role === 4) && (
                  <th className='pointer' onClick={handleCheckAll}>
                    <input
                      type='checkbox'
                      className='my_checkbox'
                      checked={allChecked}
                    />
                  </th>
                )}
                <th>No.</th>
                <th>이름</th>
                <th>권한</th>
                <th>직무</th>
                <th>소속</th>
                <th>연락처</th>
                <th>상태</th>
                <th>단가</th>
                <th>승인자</th>
                <th>권한 관리</th>
              </tr>
            </thead>
            <tbody>
              {memberList.length > 0 ? (
                memberList.map((item, index) => (
                  <tr
                    className='pointer'
                    onClick={() => {
                      if (
                        (role === 2 || role === 3 || role === 4) &&
                        role < Number(item?.role) &&
                        item.uid !== jwt?.uid
                      )
                        handleCheck(item);
                    }}
                  >
                    {(role === 2 || role === 3 || role === 4) && (
                      <td>
                        {role < Number(item?.role) && (
                          <input
                            type='checkbox'
                            className='my_checkbox'
                            checked={selectedIds.includes(item)}
                            disabled={role >= Number(item?.role)}
                          />
                        )}
                      </td>
                    )}
                    <td>
                      {(Number(searchParams?.pageNo) - 1) *
                        Number(searchParams?.limit) +
                        index +
                        1}
                    </td>
                    <td>{item.uname ? item.uname : '-'}</td>
                    <td>
                      {item.role === '2'
                        ? '회사대표'
                        : item.role === '3'
                          ? '책임 관리자'
                          : item.role === '4'
                            ? '일반 관리자'
                            : item.role === '5'
                              ? '팀원'
                              : '-'}
                    </td>
                    <td>{item.job ? item.job : '-'}</td>
                    <td>
                      {Number(item.role) === 3 || Number(item.role) === 4
                        ? '관리자'
                        : item.teamName
                          ? item.teamName
                          : '-'}
                    </td>
                    <td>
                      {item.uphone ? formatPhoneNumber(item.uphone) : '-'}
                    </td>
                    <td>
                      {item.status === '1' ? (
                        <span className='status b'>대기</span>
                      ) : item.status === '2' ? (
                        <span className='status a'>승인</span>
                      ) : (
                        <span className='status c'>거절</span>
                      )}
                    </td>
                    <td>
                      {(() => {
                        const viewPriceLabel =
                          getMemberViewPriceAccessLabel(item);
                        return (
                          <span
                            className={`status ${viewPriceLabel === '공개' ? 'a' : 'c'}`}
                          >
                            {viewPriceLabel}
                          </span>
                        );
                      })()}
                    </td>
                    <td>{item.acceptedName ? item.acceptedName : '-'}</td>
                    <td className='worksite-member-list__permission-cell'>
                      {role !== 5 && (
                        <TotalBtn
                          btnText='권한 수정'
                          className='line'
                          onClick={(e) => handleRequestPermissionClick(e, item)}
                        />
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <EmptyTr colSpan={memberTableColSpan} />
              )}
            </tbody>
          </table>
        </div>
        {/* <PaginationMain totalCount={getMember?.totalCount ?? 0} /> */}
      </section>
    </>
  );
};

export default List;

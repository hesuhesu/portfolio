import { useAtomValue } from 'jotai';
import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import TotalBtn from '../../../../../common/components/button/TotalBtn';
import { useModal } from '../../../../../common/hooks/useModal';
import { useRole } from '../../../../../common/hooks/useRole';
import BulkMemberExposureModal from '../../../../../common/mod/BulkMemberExposureModal';
import ExperienceSearchTeamModal from '../../../../desktop/experience-worksite-management/member/mod/ExperienceSearchTeamModal';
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
import '../../../../desktop/worksite-management/member/features/worksite-management-member-features-list.scss';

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
      className: 'm_sm',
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
      <p className='divider mb-14px' />
      <section className='main_contents_sec worksite-member-list'>
        <div className='worksite-member-list__actions mb-14px'>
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
              btnText='단가 권한'
              className='worksite-member-list__bulk-exposure-btn'
              onClick={handleBulkExposureModal}
            />
          )}
        </div>

        <h3 className='title'>
          멤버 목록
          <span className='point'>{formatNumberComma(memberList.length)}</span>
          건
        </h3>

        <ul className='my_list_wrap uld mb-14px'>
          {memberList.length > 0 ? (
            memberList.map((item, index) => {
              const isSelectable =
                (role === 2 || role === 3 || role === 4) &&
                role < Number(item?.role) &&
                item.uid !== jwt?.uid;
              const isSelected = selectedIds.includes(item);

              return (
              <li
                key={`${item.uid}-${item.teamId}-${index}`}
                className={isSelectable ? 'pointer' : undefined}
                onClick={() => {
                  if (isSelectable) handleCheck(item);
                }}
              >
                <div className='li_top_contents mb-5px'>
                  <p className='flex_row_center worksite-member-list__row-meta'>
                    {(role === 2 || role === 3 || role === 4) && (
                      <span className='worksite-member-list__meta-check'>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          checked={isSelected}
                          disabled={!isSelectable}
                          readOnly
                        />
                      </span>
                    )}
                    <span className='worksite-member-list__meta-index'>
                      {(Number(searchParams?.pageNo) - 1) *
                        Number(searchParams?.limit) +
                        index +
                        1}
                    </span>
                    <span className='worksite-member-list__meta-name'>
                      {item.uname ? item.uname : '-'}
                    </span>
                    <span className='worksite-member-list__meta-role'>
                      {item.role === '2'
                        ? '회사대표'
                        : item.role === '3'
                          ? '책임 관리자'
                          : item.role === '4'
                            ? '일반 관리자'
                            : item.role === '5'
                              ? '팀원'
                              : '-'}
                    </span>
                    <span className='worksite-member-list__meta-badges'>
                      <span
                        className={`status ${item.status === '1' ? 'b' : item.status === '2' ? 'a' : 'c'}`}
                      >
                        {item.status === '1'
                          ? '대기'
                          : item.status === '2'
                            ? '승인'
                            : '거절'}
                      </span>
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
                    </span>
                  </p>
                </div>
                <div className='li_bottom_contents  mb-5px'>
                  <p className='flex_row_center_wrap g-10px'>
                    <span>{item.job ? item.job : '-'}</span>
                    <span>
                      {Number(item.role) === 3 || Number(item.role) === 4
                        ? '관리자'
                        : item.teamName
                          ? item.teamName
                          : '-'}
                    </span>
                    <span>
                      {item.uphone ? formatPhoneNumber(item.uphone) : '-'}
                    </span>
                  </p>
                </div>
                <div className='li_bottom_contents flex_row_between_center'>
                  <span>
                    승인자 : {item.acceptedName ? item.acceptedName : '-'}
                  </span>
                  {role !== 5 && (
                    <TotalBtn
                      btnText='권한 수정'
                      className='line'
                      onClick={(e) => handleRequestPermissionClick(e, item)}
                    />
                  )}
                </div>
              </li>
              );
            })
          ) : (
            <li className='flex_center_center'>
              <p>조회된 데이터가 없습니다.</p>
            </li>
          )}
        </ul>
        {/* <PaginationMain totalCount={getMember?.totalCount ?? 0} /> */}
      </section>
    </>
  );
};

export default List;

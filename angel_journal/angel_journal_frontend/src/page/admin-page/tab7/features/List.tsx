import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Tooltip } from 'react-tooltip';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import UserModifyModal from '../mod/UserModifyModal';
import RestoreAccountModal from '../mod/RestoreAccountModal';
import ConnectLogModal from '../mod/ConnectLogModal';
import AccuontAuthMethodModal from '../mod/AccountAuthMethodModal';
import {
  GetOwnerAdminSettingsUserSearchApiForm,
  GetOwnerAdminSettingsUserSearchForm,
  GetOwnerAdminSettingsUserSearchFormData,
  GetOwnerAdminSettingsUserSearchFormDataSchoolList,
} from '../../../../interface/owner-admin-settings';
import dayjs from 'dayjs';
import EmptyTr from '../../../../common/components/EmptyTr';
import { useDeleteOwnerAdminSettingsUserMembers } from '../../../../hooks/owner-admin-settings/useDeleteOwnerAdminSettingsUserMembers';
import { useModal } from '../../../../common/hooks/useModal';
import { usePrint } from '../../../../common/hooks/usePrint';
import { useExcelDownload } from '../../../../common/hooks/useExcelDownload';
import { useGetOwnerAdminSettingsUserRealCount } from '../../../../hooks/owner-admin-settings/useGetOwnerAdminSettingsUserRealCount';
import { usePostOwnerAdminSettingsUserApprove } from '../../../../hooks/owner-admin-settings/usePostOwnerAdminSettingsUserApprove';

const QUIT_TOOLTIP_EMPTY = '등록된 해지사유가 없습니다.';

const quitFeedbackTooltipPayload = (
  item: GetOwnerAdminSettingsUserSearchFormData,
) =>
  JSON.stringify({
    dt: item.quitFeedbackRegistDt?.trim() ?? '',
    fb: item.quitFeedback?.trim() ?? '',
  });

const parseQuitTooltipPayload = (raw: string | null) => {
  try {
    const o = JSON.parse(raw || '{}');
    return {
      dt: typeof o.dt === 'string' ? o.dt.trim() : '',
      fb: typeof o.fb === 'string' ? o.fb.trim() : '',
    };
  } catch {
    return { dt: '', fb: '' };
  }
};

/** 자동 기록된 사용해지(...) 한 줄 — 표시 시 제거 후 API 해지 정보로 다시 붙임 */
const AUTO_QUIT_MEMO_LINE = /^사용해지\(.+\)\s*$/;

const stripAutoQuitMemoLines = (text: string) =>
  text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((line) => line && !AUTO_QUIT_MEMO_LINE.test(line))
    .join('\n')
    .trim();

const QUIT_MEMO_LINE_COLOR = '#b91c1c';
const MAX_VISIBLE_PAGE_BUTTONS = 7;

/** 사용해지 회원: 메모 / 해지날짜 / 해지사유 (해지날짜·해지사유는 빨간색) */
const renderAdminMemoCell = (
  item: GetOwnerAdminSettingsUserSearchFormData,
): ReactNode => {
  if (item.dbsts !== 'D') {
    const memo = (item.adminMemo ?? '').trim();
    return memo || '-';
  }
  const dt = item.quitFeedbackRegistDt?.trim() ?? '';
  const fb = item.quitFeedback?.trim() ?? '';
  const base = stripAutoQuitMemoLines((item.adminMemo ?? '').trim());
  return (
    <>
      <span style={{ display: 'block', color: '#444' }}>
        메모 : {base || '—'}
      </span>
      <span style={{ display: 'block', color: QUIT_MEMO_LINE_COLOR }}>
        해지날짜 : {dt || '—'}
      </span>
      <span style={{ display: 'block', color: QUIT_MEMO_LINE_COLOR }}>
        해지사유 : {fb || '—'}
      </span>
    </>
  );
};

const List = ({
  getOwnerAdminSettingsUserSearchForm,
  searchParamsNavigation,
  searchParams,
  realCount,
  todayVisitors,
}: {
  getOwnerAdminSettingsUserSearchForm: GetOwnerAdminSettingsUserSearchForm;
  searchParamsNavigation: (
    path: string,
    data: GetOwnerAdminSettingsUserSearchApiForm,
    replace?: boolean,
  ) => void;
  searchParams: any;
  realCount: number;
  todayVisitors: number;
}) => {
  const { handleModal } = useModal();
  const { printRef, handlePrint } = usePrint();
  const tableScrollRef = useRef<HTMLDivElement | null>(null);

  // 페이지 단위 데이터
  const [list, setList] = useState<GetOwnerAdminSettingsUserSearchFormData[]>(
    [],
  );
  const [selected, setSelected] = useState<number[]>([]);

  const { mutate: deleteOwnerAdminSettingsUserMembers } =
    useDeleteOwnerAdminSettingsUserMembers();

  const currentPage = Math.max(1, Number(searchParams?.pageNo ?? 1));
  const pageSize = Math.max(1, Number(searchParams?.limit ?? 500));
  const filteredCount = Math.max(
    0,
    Number(getOwnerAdminSettingsUserSearchForm?.filteredCount ?? 0),
  );
  const pageStartNo = Math.max(0, filteredCount - (currentPage - 1) * pageSize);
  // 검색 결과가 0건이어도 페이지 버튼 UI가 사라지지 않도록 최소 1페이지로 보정
  const totalPages = Math.max(
    1,
    Number(getOwnerAdminSettingsUserSearchForm?.totalPages ?? 1),
  );

  // 페이지 응답 데이터 반영
  useEffect(() => {
    setList(getOwnerAdminSettingsUserSearchForm?.data ?? []);
    setSelected([]);
  }, [getOwnerAdminSettingsUserSearchForm]);

  const movePage = (page: number) => {
    if (page < 1 || page > totalPages || page === currentPage) return;
    searchParamsNavigation(
      'admin-page/tab-7',
      { ...searchParams, pageNo: page },
      true,
    );
  };

  // 페이지가 변경되면 페이지 전체가 아닌 테이블 스크롤만 상단으로 이동시킨다.
  useEffect(() => {
    tableScrollRef.current?.scrollTo({ top: 0, behavior: 'auto' });
  }, [currentPage]);

  const pageNumbers = useMemo(() => {
    const start =
      Math.floor((currentPage - 1) / MAX_VISIBLE_PAGE_BUTTONS) *
        MAX_VISIBLE_PAGE_BUTTONS +
      1;
    const end = Math.min(totalPages, start + MAX_VISIBLE_PAGE_BUTTONS - 1);
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  }, [currentPage, totalPages]);
  const firstVisiblePage = pageNumbers[0] ?? 1;
  const lastVisiblePage = pageNumbers[pageNumbers.length - 1] ?? totalPages;
  const canMovePrevGroup = firstVisiblePage > 1;
  const canMoveNextGroup = lastVisiblePage < totalPages;

  const allChecked = list?.length > 0 && selected?.length === list?.length;

  const toggleAll = () => {
    if (allChecked) setSelected([]);
    else setSelected(list?.map((i) => i.memberOid));
  };
  const toggleOne = (oid: number) => {
    setSelected((prev) =>
      prev.includes(oid) ? prev.filter((id) => id !== oid) : [...prev, oid],
    );
  };

  type SortColumn = 'sort1' | 'sort3' | 'sort4' | 'sort5' | 'sort6';

  const getCurrentSortState = (column: string) => {
    if (searchParams?.sortColumn !== column) return null;
    return searchParams?.sortDirection === 'up' ||
      searchParams?.sortDirection === 'down'
      ? searchParams.sortDirection
      : null;
  };

  const toggleSort = (column: SortColumn) => {
    const current = getCurrentSortState(column);
    // 서버 재조회 정렬 토글: 오름차순(up) -> 내림차순(down) -> 해제(null)
    const next = current === null ? 'up' : current === 'up' ? 'down' : null;

    searchParamsNavigation(
      'admin-page/tab-7',
      {
        ...searchParams,
        sortColumn: next ? column : null,
        sortDirection: next,
      },
      true,
    );
  };

  const getSortClass = (column: string) => {
    const state = getCurrentSortState(column);
    return state ? `sort sort_${state}_red` : 'sort sort_down';
  };

  const handleDelete = () => {
    if (selected.length === 0) {
      handleModal({
        isOpen: true,
        title: '알림',
        contents: '삭제할 회원을 선택해 주세요.',
        type: 'alert',
      });
      return;
    }

    handleModal({
      isOpen: true,
      title: '알림',
      contents: '선택한 회원을 삭제하시겠습니까?',
      type: 'select',
      callback: () => {
        deleteOwnerAdminSettingsUserMembers(selected);
      },
    });
  };

  const { mutate: excelDownload, isPending: isExcelDownloading } =
    useExcelDownload({
      apiName: 'getOwnerAdminSettingsUserExcelDownloadApi',
      depth: 2,
      name: '회원_목록',
      format: 'xlsx',
    });

  const { mutate: postUserApprove } = usePostOwnerAdminSettingsUserApprove();

  // '승인 대기' 클릭 이벤트
  const handleApproveWaiting = (
    school: GetOwnerAdminSettingsUserSearchFormDataSchoolList,
    memberOid: number,
    memberName: string,
  ) => {
    handleModal({
      isOpen: true,
      title: '학교 승인',
      contents: (
        <div>
          <br />
          <strong>{memberName}</strong> 선생님의{' '}
          <strong>{school.schoolName}</strong>
          <br />
          <br />
          승인 처리를 진행하시겠습니까?
          <br />
          <br />
        </div>
      ),
      type: 'select',
      btnText: '확인',
      btnText2: '취소',
      callback: () => postUserApprove({ memberOid, schoolOid: school.oid }),
      depth: 1,
    });
  };

  const handleExcelDownload = () => {
    const downloadTargetCount = Math.max(
      1,
      Number(getOwnerAdminSettingsUserSearchForm?.filteredCount ?? 0),
    );

    // 🚀 대용량 데이터 다운로드 안내
    if (downloadTargetCount > 5000) {
      if (
        !confirm(
          `현재 ${downloadTargetCount.toLocaleString()}명의 데이터가 있습니다.\n엑셀 다운로드는 전체 검색 결과 기준으로 진행되며, 대용량 데이터의 경우 1-2분 정도 소요될 수 있습니다.\n계속하시겠습니까?`,
        )
      ) {
        return;
      }
    } else if (downloadTargetCount > 2000) {
      if (
        !confirm(
          `현재 ${downloadTargetCount.toLocaleString()}명의 데이터가 있습니다.\n엑셀 다운로드는 전체 검색 결과 기준으로 진행되며, 시간이 다소 걸릴 수 있습니다.\n계속하시겠습니까?`,
        )
      ) {
        return;
      }
    }

    excelDownload({
      ...searchParams,
      keyword: searchParams.keyword?.trim() ? searchParams.keyword : null,
      dbsts: searchParams.dbsts?.trim() ? searchParams.dbsts : null,
      // 페이지 단위가 아니라 전체 검색 결과를 내려받기 위해 limit를 총 건수로 맞춘다.
      pageNo: 1,
      limit: downloadTargetCount,
    });
  };

  const [userModifyModal, setUserModifyModal] =
    useState<GetOwnerAdminSettingsUserSearchFormData | null>(null);
  const [restoreAccountModal, setRestoreAccountModal] =
    useState<GetOwnerAdminSettingsUserSearchFormData | null>(null);
  const [connectLogModal, setConnectLogModal] =
    useState<GetOwnerAdminSettingsUserSearchFormData | null>(null);
  const [accuontAuthMethodModal, setAccuontAuthMethodModal] =
    useState<boolean>(false);

  return (
    <>
      <Tooltip
        id='admin-tab7-quit-feedback'
        place='top'
        opacity={1}
        noArrow={true}
        offset={10}
        delayShow={120}
        delayHide={80}
        className='admin-quit-feedback-tooltip'
        render={({ content }) => {
          const { dt, fb } = parseQuitTooltipPayload(content ?? null);
          const missingAll = !dt && !fb;
          return (
            <div className='admin-quit-feedback-tooltip__inner'>
              <div className='admin-quit-feedback-tooltip__title'>
                해지 정보
              </div>
              {missingAll ? (
                <p className='admin-quit-feedback-tooltip__empty'>
                  {QUIT_TOOLTIP_EMPTY}
                </p>
              ) : (
                <div className='admin-quit-feedback-tooltip__stack'>
                  <span className='admin-quit-feedback-tooltip__field-label'>
                    해지일자
                  </span>
                  <span className='admin-quit-feedback-tooltip__field-value'>
                    {dt || '—'}
                  </span>
                  <span className='admin-quit-feedback-tooltip__field-label'>
                    해지사유
                  </span>
                  <p className='admin-quit-feedback-tooltip__field-reason'>
                    {fb || '—'}
                  </p>
                </div>
              )}
            </div>
          );
        }}
      />
      {userModifyModal && (
        <UserModifyModal
          data={userModifyModal}
          isOpen={true}
          onClose={() => setUserModifyModal(null)}
        />
      )}
      {restoreAccountModal && (
        <RestoreAccountModal
          data={restoreAccountModal}
          isOpen={true}
          onClose={() => setRestoreAccountModal(null)}
        />
      )}
      {connectLogModal && (
        <ConnectLogModal
          data={connectLogModal}
          isOpen={true}
          onClose={() => setConnectLogModal(null)}
        />
      )}
      {accuontAuthMethodModal && (
        <AccuontAuthMethodModal
          isOpen={true}
          onClose={() => setAccuontAuthMethodModal(false)}
        />
      )}

      <section className='page_contents_wrap'>
        <div
          className='mb-10px'
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <h3 className='title' style={{ margin: 0, flex: '0 0 auto' }}>
            회원정보 관리 목록
          </h3>
          <div style={{ fontSize: '14px', display: 'flex', gap: '8px' }}>
            <span
              style={{
                padding: '4px 10px',
                backgroundColor: '#f8f9fa',
                borderRadius: '4px',
                border: '1px solid #e9ecef',
              }}
            >
              전체 사용자:{' '}
              <span className='point' style={{ fontWeight: 'bold' }}>
                {getOwnerAdminSettingsUserSearchForm?.totalCount ?? 0}
              </span>{' '}
              명
            </span>
            <span
              style={{
                padding: '4px 10px',
                backgroundColor: '#fff4e6',
                borderRadius: '4px',
                border: '1px solid #ffd699',
              }}
            >
              금일 접속자:{' '}
              <span
                className='point'
                style={{ fontWeight: 'bold', color: '#cc6600' }}
              >
                {todayVisitors}
              </span>{' '}
              명
            </span>
            <span
              style={{
                padding: '4px 10px',
                backgroundColor: '#e7f3ff',
                borderRadius: '4px',
                border: '1px solid #b3d9ff',
              }}
            >
              현재 접속중:{' '}
              <span
                className='point'
                style={{ fontWeight: 'bold', color: '#0066cc' }}
              >
                {realCount}
              </span>{' '}
              명
            </span>
          </div>
        </div>
        <div
          className='my_table_wrap drug_table2 mb-25px'
          ref={tableScrollRef}
          style={{ width: '100%' }}
        >
          <div className='print-area' ref={printRef}>
            <table
              className='my_table basic_table pd-0'
              style={{
                tableLayout: 'fixed',
                width: '100%',
                minWidth: '1200px',
              }}
            >
              <colgroup>
                <col style={{ width: '3%' }} />
                <col style={{ width: '4%' }} />
                <col style={{ width: '10%' }} />
                <col style={{ width: '5%' }} />
                <col style={{ width: '15%' }} />
                {/* <col style={{ width: '90px' }} /> */}
                <col style={{ width: '6%' }} />
                <col style={{ width: '4%' }} />
                <col style={{ width: '10%' }} />
                <col style={{ width: '6%' }} />
                <col style={{ width: '6%' }} />
                <col style={{ width: '6%' }} />
                <col style={{ width: '6%' }} />
                <col style={{ width: '8%' }} />
                {/* <col style={{ width: '6%' }} /> */}
                <col style={{ width: '14%' }} />
                <col style={{ width: '6%' }} />
              </colgroup>
              <thead>
                <tr>
                  <th
                    style={{
                      borderRight: '1px solid #c4c4c4',
                      borderBottom: '1px solid #c4c4c4',
                    }}
                  >
                    <input
                      type='checkbox'
                      className='my_checkbox'
                      checked={allChecked}
                      onChange={toggleAll}
                    />
                  </th>
                  <th
                    style={{
                      borderRight: '1px solid #c4c4c4',
                      borderBottom: '1px solid #c4c4c4',
                    }}
                  >
                    No.
                  </th>
                  <th
                    style={{
                      borderRight: '1px solid #c4c4c4',
                      borderBottom: '1px solid #c4c4c4',
                    }}
                  >
                    아이디
                  </th>
                  <th
                    style={{
                      borderRight: '1px solid #c4c4c4',
                      borderBottom: '1px solid #c4c4c4',
                    }}
                  >
                    이름
                  </th>
                  <th
                    className={getSortClass('sort1')}
                    onClick={() => toggleSort('sort1')}
                    style={{
                      borderRight: '1px solid #c4c4c4',
                      borderBottom: '1px solid #c4c4c4',
                    }}
                  >
                    <span>학교명</span>
                  </th>
                  {/* <th
                    className={getSortClass('sort2')}
                    onClick={() => toggleSort('sort2')}
                  >
                    <span>사업자번호</span>
                  </th> */}
                  <th
                    style={{
                      borderRight: '1px solid #c4c4c4',
                      borderBottom: '1px solid #c4c4c4',
                    }}
                  >
                    지역
                  </th>
                  <th
                    className={getSortClass('sort3')}
                    onClick={() => toggleSort('sort3')}
                    style={{
                      borderRight: '1px solid #c4c4c4',
                      borderBottom: '1px solid #c4c4c4',
                    }}
                  >
                    <span>레벨</span>
                  </th>
                  <th
                    style={{
                      borderRight: '1px solid #c4c4c4',
                      borderBottom: '1px solid #c4c4c4',
                    }}
                  >
                    핸드폰번호
                  </th>
                  <th
                    className={getSortClass('sort4')}
                    onClick={() => toggleSort('sort4')}
                    style={{
                      borderRight: '1px solid #c4c4c4',
                      borderBottom: '1px solid #c4c4c4',
                    }}
                  >
                    <span>로그인</span>
                  </th>
                  <th
                    className={getSortClass('sort5')}
                    onClick={() => toggleSort('sort5')}
                    style={{
                      borderRight: '1px solid #c4c4c4',
                      borderBottom: '1px solid #c4c4c4',
                    }}
                  >
                    <span>등록일</span>
                  </th>
                  <th
                    style={{
                      borderRight: '1px solid #c4c4c4',
                      borderBottom: '1px solid #c4c4c4',
                    }}
                  >
                    <span>최종접속일</span>
                  </th>
                  <th
                    className={getSortClass('sort6')}
                    onClick={() => toggleSort('sort6')}
                    style={{
                      borderRight: '1px solid #c4c4c4',
                      borderBottom: '1px solid #c4c4c4',
                    }}
                  >
                    <span>접속상태</span>
                  </th>
                  <th
                    style={{
                      borderRight: '1px solid #c4c4c4',
                      borderBottom: '1px solid #c4c4c4',
                    }}
                  >
                    이용중인 메뉴
                  </th>
                  {/* <th
                    style={{
                      borderRight: '1px solid #c4c4c4',
                      borderBottom: '1px solid #c4c4c4',
                    }}
                  >
                    사용여부
                  </th> */}
                  <th
                    style={{
                      borderRight: '1px solid #c4c4c4',
                      borderBottom: '1px solid #c4c4c4',
                    }}
                  >
                    관리자 메모
                  </th>
                  <th style={{ borderBottom: '1px solid #c4c4c4' }}>관리</th>
                </tr>
              </thead>
              <tbody>
                {list?.length > 0 ? (
                  list?.flatMap?.(
                    (
                      item: GetOwnerAdminSettingsUserSearchFormData,
                      index: number,
                    ) => {
                      const schoolCount = item.schoolList?.length || 1;
                      const schools =
                        item.schoolList?.length > 0
                          ? [...item.schoolList]
                          : [null];

                      return schools.map((school, schoolIndex) => (
                        <tr key={`${item.memberOid}-${schoolIndex}`}>
                          {schoolIndex === 0 && (
                            <td
                              rowSpan={schoolCount}
                              style={{ borderRight: '1px solid #c4c4c4' }}
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleOne(item.memberOid);
                              }}
                            >
                              <input
                                type='checkbox'
                                className='my_checkbox'
                                checked={selected.includes(item.memberOid)}
                              />
                            </td>
                          )}
                          {schoolIndex === 0 && (
                            <td
                              rowSpan={schoolCount}
                              style={{ borderRight: '1px solid #c4c4c4' }}
                            >
                              {Math.max(0, pageStartNo - index)}
                            </td>
                          )}
                          {schoolIndex === 0 && (
                            <td
                              rowSpan={schoolCount}
                              style={{ borderRight: '1px solid #c4c4c4' }}
                            >
                              <span
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '6px',
                                }}
                              >
                                {item.dbsts === 'D' ? (
                                  <span
                                    data-tooltip-id='admin-tab7-quit-feedback'
                                    data-tooltip-content={quitFeedbackTooltipPayload(
                                      item,
                                    )}
                                    style={{
                                      flexShrink: 0,
                                      padding: '3px 8px',
                                      borderRadius: '6px',
                                      fontSize: '11px',
                                      fontWeight: 700,
                                      letterSpacing: '-0.02em',
                                      background:
                                        'linear-gradient(180deg, #fff5f5 0%, #ffe4e6 100%)',
                                      color: '#b91c1c',
                                      border:
                                        '1px solid rgba(220, 38, 38, 0.38)',
                                      boxShadow:
                                        '0 1px 2px rgba(185, 28, 28, 0.12)',
                                      cursor: 'help',
                                    }}
                                  >
                                    해지
                                  </span>
                                ) : null}
                                {item.memberId ? item.memberId : '-'}
                              </span>
                            </td>
                          )}
                          {schoolIndex === 0 && (
                            <td
                              rowSpan={schoolCount}
                              style={{ borderRight: '1px solid #c4c4c4' }}
                            >
                              {item.memberName ? item.memberName : '-'}
                            </td>
                          )}
                          <td style={{ borderRight: '1px solid #c4c4c4' }}>
                            {school ? (
                              <>
                                {school.schoolName || '-'}
                                {school.adminWaitingYn === 'Y' ? (
                                  <span
                                    style={{
                                      color: '#ff6b6b',
                                      fontSize: '12px',
                                    }}
                                  >
                                    {' '}
                                    (관리자 승인 대기)
                                  </span>
                                ) : school.approvedYn === 'N' ? (
                                  <>
                                    {' '}
                                    <span
                                      className={'approve-waiting'}
                                      onClick={() =>
                                        handleApproveWaiting(
                                          school,
                                          item?.memberOid,
                                          item?.memberName,
                                        )
                                      }
                                    >
                                      (승인 대기)
                                    </span>
                                  </>
                                ) : school.adminYn === 'Y' ? (
                                  <span
                                    style={{
                                      color: '#18afba',
                                      fontSize: '12px',
                                    }}
                                  >
                                    {' '}
                                    (정)
                                  </span>
                                ) : (
                                  <span
                                    style={{ color: '#666', fontSize: '12px' }}
                                  >
                                    {' '}
                                    (부)
                                  </span>
                                )}
                              </>
                            ) : (
                              '-'
                            )}
                          </td>
                          <td style={{ borderRight: '1px solid #c4c4c4' }}>
                            {school?.region01 || '-'}
                          </td>
                          {schoolIndex === 0 && (
                            <td
                              rowSpan={schoolCount}
                              style={{ borderRight: '1px solid #c4c4c4' }}
                            >
                              {item.level ? item.level : '-'}
                            </td>
                          )}
                          {schoolIndex === 0 && (
                            <td
                              rowSpan={schoolCount}
                              style={{ borderRight: '1px solid #c4c4c4' }}
                            >
                              {item.tel ? item.tel : '-'}
                            </td>
                          )}
                          {schoolIndex === 0 && (
                            <td
                              rowSpan={schoolCount}
                              style={{ borderRight: '1px solid #c4c4c4' }}
                            >
                              {item.loginCnt ? item.loginCnt : '-'}
                            </td>
                          )}
                          {schoolIndex === 0 && (
                            <td
                              rowSpan={schoolCount}
                              style={{ borderRight: '1px solid #c4c4c4' }}
                            >
                              {item.registDt
                                ? dayjs(item.registDt).format('YY.MM.DD')
                                : '-'}
                            </td>
                          )}
                          {schoolIndex === 0 && (
                            <td
                              rowSpan={schoolCount}
                              style={{ borderRight: '1px solid #c4c4c4' }}
                            >
                              {(() => {
                                // 🔍 DEBUG: loginDt 값 확인
                                // console.log(
                                //   '🔍 loginDt value:',
                                //   item.loginDt,
                                //   'type:',
                                //   typeof item.loginDt,
                                // );

                                if (!item.loginDt || item.loginDt === '')
                                  return '-';

                                // yyyymmdd 형식인지 확인 (8자리 숫자)
                                if (/^\d{8}$/.test(item.loginDt)) {
                                  const year = item.loginDt.slice(2, 4); // yy
                                  const month = item.loginDt.slice(4, 6); // mm
                                  const day = item.loginDt.slice(6, 8); // dd
                                  return `${year}.${month}.${day}`;
                                }

                                return item.loginDt;
                              })()}
                            </td>
                          )}
                          {schoolIndex === 0 && (
                            <td
                              rowSpan={schoolCount}
                              style={{ borderRight: '1px solid #c4c4c4' }}
                              className={`pointer ${
                                item.loginStatus === '접속중' ? 't-blue2' : ''
                              }`}
                              onClick={() => setConnectLogModal(item)}
                            >
                              {(() => {
                                if (item.loginStatus === '접속중') {
                                  return item.loginStatus;
                                }

                                return '미접속';
                                // yyyymmdd 형식인지 확인 (8자리 숫자)
                                // if (/^\d{8}$/.test(item.loginStatus)) {
                                //   const year = item.loginStatus.slice(2, 4); // yy
                                //   const month = item.loginStatus.slice(4, 6); // mm
                                //   const day = item.loginStatus.slice(6, 8); // dd
                                //   return `${year}.${month}.${day}`;
                                // }

                                // return item.loginStatus;
                              })()}
                            </td>
                          )}
                          {schoolIndex === 0 && (
                            <td
                              rowSpan={schoolCount}
                              style={{ borderRight: '1px solid #c4c4c4' }}
                            >
                              {'-'}
                              {/*{(item?.loginStatus !== '접속중'*/}
                              {/*  ? '-'*/}
                              {/*  : item?.menuInfo?.lowerMenu) ?? '-'}*/}
                            </td>
                          )}
                          {/* {schoolIndex === 0 && (
                            <td
                              rowSpan={schoolCount}
                              style={{ borderRight: '1px solid #c4c4c4' }}
                              className={`pointer ${item.dbsts === 'A' ? 't-green' : ''}`}
                              onClick={() => {
                                if (item.dbsts === 'D') {
                                  setRestoreAccountModal(item);
                                }
                              }}
                            >
                              {item.dbsts === 'A'
                                ? '사용중'
                                : item.dbsts === 'D'
                                  ? '사용해지'
                                  : '-'}
                            </td>
                          )} */}
                          {schoolIndex === 0 && (
                            <td
                              rowSpan={schoolCount}
                              style={{
                                borderRight: '1px solid #c4c4c4',
                                whiteSpace: 'pre-line',
                                fontSize: '12px',
                                lineHeight: 1.45,
                                color: '#444',
                                textAlign: 'left',
                                verticalAlign: 'top',
                              }}
                            >
                              {renderAdminMemoCell(item)}
                            </td>
                          )}
                          {schoolIndex === 0 && (
                            <td rowSpan={schoolCount}>
                              <TotalBtn
                                btnText='수정'
                                className='color3 mini_table_btn h-30px w-60px'
                                onClick={() => setUserModifyModal(item)}
                              />
                            </td>
                          )}
                        </tr>
                      ));
                    },
                  )
                ) : (
                  <EmptyTr colSpan={16} />
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '6px',
            flexWrap: 'wrap',
            marginBottom: '18px',
          }}
        >
          <TotalBtn
            btnText='◀◀'
            className='line w-70px h-34px'
            onClick={() => movePage(1)}
            disabled={currentPage <= 1}
          />
          <TotalBtn
            btnText='◀'
            className='line w-70px h-34px'
            onClick={() =>
              movePage(Math.max(1, firstVisiblePage - MAX_VISIBLE_PAGE_BUTTONS))
            }
            disabled={!canMovePrevGroup}
          />
          {pageNumbers.map((page) => (
            <button
              key={page}
              type='button'
              onClick={() => movePage(page)}
              style={{
                minWidth: '34px',
                height: '34px',
                padding: '0 8px',
                borderRadius: '6px',
                border:
                  page === currentPage
                    ? '1px solid #18afba'
                    : '1px solid #d9d9d9',
                background: page === currentPage ? '#e9fbfd' : '#fff',
                color: page === currentPage ? '#0f7e86' : '#333',
                fontWeight: page === currentPage ? 700 : 400,
                cursor: 'pointer',
              }}
            >
              {page}
            </button>
          ))}
          <TotalBtn
            btnText='▶'
            className='line w-70px h-34px'
            onClick={() =>
              movePage(
                Math.min(
                  totalPages,
                  firstVisiblePage + MAX_VISIBLE_PAGE_BUTTONS,
                ),
              )
            }
            disabled={!canMoveNextGroup}
          />
          <TotalBtn
            btnText='▶▶'
            className='line w-70px h-34px'
            onClick={() => movePage(totalPages)}
            disabled={currentPage >= totalPages}
          />
        </div>

        <div className='flex_row_between'>
          <div className='flex_row g-20px'>
            <TotalBtn
              btnText='선택 삭제'
              className='line w-95px h-46px'
              onClick={handleDelete}
            />
            <div className='guide_text_wrap'>
              <div className='guide_icon' />
              <p>안내문구</p>
            </div>
          </div>

          <div className='flex_row g-10px'>
            <TotalBtn
              btnText='계정인증방법 설정'
              className='account w-150px h-46px'
              onClick={() => setAccuontAuthMethodModal(true)}
            />
            <TotalBtn
              btnText={isExcelDownloading ? '다운로드 중...' : '엑셀 다운로드'}
              className={`excel w-123px h-46px ${isExcelDownloading ? 'loading' : ''}`}
              onClick={handleExcelDownload}
              disabled={isExcelDownloading}
            />
            <TotalBtn
              btnText='인쇄'
              className='line w-92px h-46px'
              onClick={handlePrint}
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default List;

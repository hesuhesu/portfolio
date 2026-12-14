import dayjs from 'dayjs';
import { useAtomValue } from 'jotai';
import { useEffect, useMemo, useRef, useState } from 'react';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import EmptyTr from '../../../../common/components/EmptyTr';
import useGoToNavigation from '../../../../common/hooks/useGoToNavigation';
import { useModal } from '../../../../common/hooks/useModal';
import { jwtInfo } from '../../../../common/state';
import { useDeleteOwnerCommunityNotice } from '../../../../hooks/owner-community/useDeleteOwnerCommunityNotice';
import { usePatchOwnerCommunityNoticeOidFlag } from '../../../../hooks/owner-community/usePatchOwnerCommunityNoticeOidFlag';
import {
  GetCommunityNoticeListApiForm,
  GetCommunityNoticeListForm,
} from '../../../../interface/community';
import { useQueryClient } from '@tanstack/react-query';
import { useLocation } from 'react-router-dom';

const MAX_VISIBLE_PAGE_BUTTONS = 7;

const List = ({
  getCommunityNoticeListForm,
  searchParamsNavigation,
  searchParams,
}: {
  getCommunityNoticeListForm?: GetCommunityNoticeListForm;
  searchParamsNavigation: (
    path: string,
    data: GetCommunityNoticeListApiForm,
    replace?: boolean,
  ) => void;
  searchParams: GetCommunityNoticeListApiForm;
}) => {
  const jwt = useAtomValue(jwtInfo);
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  const location = useLocation();
  const focusOid = location.state?.focusOid as number | undefined;

  const rowRefs = useRef<Record<number, HTMLTableRowElement | null>>({});
  const isRestoredRef = useRef(false); // 중복 스크롤 방지
  const tableScrollRef = useRef<HTMLDivElement | null>(null);

  const [selected, setSelected] = useState<number[]>([]);

  // 상태 수정
  const { mutate: patchOwnerCommunityNoticeOidFlag } =
    usePatchOwnerCommunityNoticeOidFlag();
  // 공지사항 다중 삭제
  const { mutate: deleteOwnerCommunityNotice } =
    useDeleteOwnerCommunityNotice();

  // 페이지 단위 데이터
  const list = getCommunityNoticeListForm?.data ?? [];
  const currentPage = Math.max(1, Number(searchParams?.pageNo ?? 1));
  const totalPages = Math.max(
    1,
    Number(getCommunityNoticeListForm?.totalPages ?? 1),
  );
  const totalCount = Math.max(
    0,
    Number(getCommunityNoticeListForm?.totalCount ?? 0),
  );
  const pageSize = Math.max(1, Number(searchParams?.limit ?? 20));
  const pageStartNo = Math.max(0, totalCount - (currentPage - 1) * pageSize);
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

  const movePage = (page: number) => {
    if (page < 1 || page > totalPages || page === currentPage) return;
    searchParamsNavigation('community/tab-1', { ...searchParams, pageNo: page }, true);
  };

  // 페이지가 바뀌면 페이지 전체가 아닌 테이블 스크롤만 상단으로 이동시킨다.
  useEffect(() => {
    tableScrollRef.current?.scrollTo({ top: 0, behavior: 'auto' });
  }, [currentPage]);

  useEffect(() => {
    if (!focusOid) return;
    if (isRestoredRef.current) return;

    // 이미 로딩된 데이터에 있는지 확인
    const exists = list.some((item) => item.oid === focusOid);

    if (exists) {
      const el = rowRefs.current[focusOid];
      if (!el) return;

      requestAnimationFrame(() => {
        el.scrollIntoView({
          behavior: 'auto',
          block: 'center',
        });
      });

      isRestoredRef.current = true;
      return;
    }

  }, [focusOid, list]);

  const allChecked = list?.length > 0 && selected?.length === list?.length;

  const toggleAll = () => {
    if (allChecked) setSelected([]);
    else setSelected(list?.map((i) => i.oid));
  };
  const toggleOne = (oid: number) => {
    setSelected((prev) =>
      prev.includes(oid) ? prev.filter((id) => id !== oid) : [...prev, oid],
    );
  };

  const handleDetail = (oid: number) =>
    goToNavigation(
      `community/tab-1/detail/${oid}`,
      { focusOid: oid, pageNo: currentPage },
      false,
    );

  const handleDelete = () => {
    if (selected.length === 0) {
      handleModal({
        isOpen: true,
        type: 'alert',
        title: '공지사항 삭제',
        contents: '삭제할 공지사항을 선택해주세요.',
      });
      return;
    }
    handleModal({
      isOpen: true,
      type: 'select',
      title: '공지사항 삭제',
      contents: '선택한 공지사항을 삭제하시겠습니까?',
      callback: () => {
        deleteOwnerCommunityNotice(selected, {
          onSuccess: (res) => {
            if (String(res?.data?.code) === '0000' && res?.status === 200) {
              // 삭제 후 목록에서 제거
              qc.invalidateQueries({
                queryKey: ['getCommunityNoticeList'],
              });
              setSelected([]);
            }
          },
        });
      },
    });
  };

  const handleRegister = () =>
    goToNavigation('community/tab-1/register', {}, false);

  const handleFlagChange = async (oid: number, newFlag: '1' | '2') => {
    const target = list.find((i) => i.oid === oid);
    if (!target) return;

    // 동일한 값이면 아무것도 하지 않음
    if (target.flag === newFlag) return;

    try {
      await patchOwnerCommunityNoticeOidFlag({ oid, flag: Number(newFlag) });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <section className='page_contents_wrap'>
        <h3 className='title mb-25px'>
          공지사항 목록
          <div className='result_count'>
            <span className='point'>{totalCount}</span>건
          </div>
        </h3>
        <div className='my_table_wrap drug_table2' ref={tableScrollRef}>
          <table className='my_table basic_table pd-0'>
            <colgroup>
              {/* <col style={{ width: '6.08%' }} />
                <col />
                <col style={{ width: '11.88%' }} />
                <col style={{ width: '11.88%' }} />
                <col style={{ width: '11.88%' }} /> */}
              {jwt?.role?.toUpperCase() === 'OWNER' && (
                <col style={{ width: '60px' }} />
              )}
              <col style={{ width: '100px' }} />
              <col style={{ width: 'auto' }} />
              <col style={{ width: '80px' }} />
              <col style={{ width: '100px' }} />
              <col style={{ width: '100px' }} />
              {jwt?.role?.toUpperCase() === 'OWNER' && (
                <col style={{ width: '180px' }} />
              )}
            </colgroup>
            <thead>
              <tr>
                {jwt?.role?.toUpperCase() === 'OWNER' && (
                  <th>
                    <input
                      type='checkbox'
                      className='my_checkbox'
                      checked={allChecked}
                      onChange={toggleAll}
                    />
                  </th>
                )}
                <th>No.</th>
                <th>제목</th>
                <th>첨부파일</th>
                <th>작성자</th>
                <th>작성일</th>
                {jwt?.role?.toUpperCase() === 'OWNER' && <th>관리</th>}
              </tr>
            </thead>
            <tbody>
              {list?.length > 0 ? (
                list?.map((item, index) => (
                  <tr
                    ref={(el) => {
                      rowRefs.current[item.oid] = el;
                    }}
                    className='pointer'
                    onClick={() => handleDetail(item.oid)}
                  >
                    {jwt?.role?.toUpperCase() === 'OWNER' && (
                      <td
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleOne(item.oid);
                        }}
                      >
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          checked={selected.includes(item.oid)}
                        />
                      </td>
                    )}
                    <td>{Math.max(0, pageStartNo - index)}</td>
                    <td className='t-left'>
                      <div className='flex_row_center'>
                        {item.isNew === true && <span className='new'>N</span>}
                        {item.title}
                        {item.replyCount > 0 && (
                          <span className='comment_count'>
                            [{item.replyCount}]
                          </span>
                        )}
                      </div>
                    </td>
                    <td>
                      <img
                        alt='icon'
                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/photo-icon-${item.fileCount > 0 ? 'active' : 'default'}.svg`}
                      />
                    </td>
                    <td>{item.name}</td>
                    <td>
                      {item.registDt
                        ? dayjs(item.registDt).format('YYYY.MM.DD')
                        : '-'}
                    </td>
                    {jwt?.role?.toUpperCase() === 'OWNER' && (
                      <td>
                        <div className='radio_wrap flex_center'>
                          <div className='radio_group'>
                            <input
                              type='radio'
                              id={`open-${item.oid}`}
                              name={`flag-${item.oid}`}
                              checked={item.flag === '1'}
                              onChange={(e) => {
                                e.stopPropagation(); // ← ★ 클릭 이벤트 전파 중단
                                handleFlagChange(item.oid, '1');
                              }}
                              onClick={(e) => e.stopPropagation()}
                            />
                            <label
                              htmlFor={`open-${item.oid}`}
                              onClick={(e) => e.stopPropagation()}
                            >
                              공개
                            </label>
                          </div>

                          <div className='radio_group'>
                            <input
                              type='radio'
                              id={`close-${item.oid}`}
                              name={`flag-${item.oid}`}
                              checked={item.flag === '2'}
                              onChange={(e) => {
                                e.stopPropagation();
                                handleFlagChange(item.oid, '2');
                              }}
                              onClick={(e) => e.stopPropagation()}
                            />
                            <label
                              htmlFor={`close-${item.oid}`}
                              onClick={(e) => e.stopPropagation()}
                            >
                              비공개
                            </label>
                          </div>
                        </div>
                      </td>
                    )}
                  </tr>
                ))
              ) : (
                <EmptyTr
                  colSpan={jwt?.role?.toUpperCase() === 'OWNER' ? 7 : 5}
                />
              )}
            </tbody>
          </table>
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '6px',
            flexWrap: 'wrap',
            margin: '18px 0',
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
              movePage(Math.min(totalPages, firstVisiblePage + MAX_VISIBLE_PAGE_BUTTONS))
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
        {jwt?.role?.toUpperCase() === 'OWNER' && (
          <div className='flex_row_between mt-25px'>
            <TotalBtn
              btnText='선택 삭제'
              className='line w-95px h-46px'
              onClick={handleDelete}
            />
            <TotalBtn
              btnText='작성하기'
              className='color1 color1_2 w-92px h-46px'
              onClick={handleRegister}
            />
          </div>
        )}
      </section>
    </>
  );
};

export default List;

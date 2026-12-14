import { useQueryClient } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { useAtomValue } from 'jotai';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { getExperienceMaterialRegisterTab1Path } from '../../../../../common/experience/experienceMaterialRegisterPath';
import { purchaseLineTotal } from '../../../../../common/experience/experienceRequestAmount';
import {
  getExperienceRequestSortTimeMs,
  sortExperienceRequestListItems,
} from '../../../../../common/experience/experienceRequestListSort';
import {
  buildParsedProductPipeFromCategories,
  resolveExperienceRequestGatingIds,
} from '../../../experience-material-register/_local/materialRegisterExperienceStore';
import { getExperiencePurchaseDetailIdApi } from '../../_local/purchaseExperienceHooks';
import TotalBtn from '../../../../../common/components/button/TotalBtn';
import EmptyTr from '../../../../../common/components/EmptyTr';
import DisplayNumber from '../../../../../common/components/fields/number/DisplayNumber';
import ExposureDisplayNumber from '../../../../../common/components/fields/number/ExposureDisplayNumber';
import TableFilter from '../../../../../common/components/tablefilter/TableFilter';
import useGoToNavigation from '../../../../../common/hooks/useGoToNavigation';
import { useModal } from '../../../../../common/hooks/useModal';
import { useRole } from '../../../../../common/hooks/useRole';
import { siteInfo } from '../../../../../common/state';
import {
  PURCHASE_REQUEST_COLUMNS,
  PURCHASE_REQUEST_EXCEL_COLUMNS,
} from '../../../../../common/types';
import { downloadExcel } from '../../../../../common/utils/downloadExcel';
import { maskText } from '../../../../../common/utils/maskText';
import { renderWithSeparator } from '../../../../../common/utils/renderWithSeparator';
import { useExperienceGetPurchase } from '../../_local/purchaseExperienceHooks';
import {
  GetPurchaseApiForm,
  GetPurchaseDetailIdForm,
  GetPurchaseResForm,
} from '../../../../../interface/purchase';
import MaterialRequestModal from '../mod/MaterialRequestModal';
import RequestDetailModal from '../mod/RequestDetailModal';
import { formatNumberComma } from '../../../../../common/utils/formatNumberComma';
import { formatRequestTeamDisplay } from '../../../../../common/utils/resolveRequestTeamLabel';
import { resolveRequestListTotalCount } from '../../../../../common/utils/requestListInfinite';
import TableComfortScroll from '../../../../../common/components/table/TableComfortScroll';

type FilterValue = string | number | typeof EMPTY_VALUE;
const EMPTY_VALUE = '__EMPTY__' as const;

const List = ({
  setTotalAmount,
  searchParams,
  getPurchase,
}: {
  setTotalAmount: React.Dispatch<React.SetStateAction<number>>;
  searchParams: GetPurchaseApiForm;
  getPurchase: ReturnType<typeof useExperienceGetPurchase>;
}) => {
  const location = useLocation();
  const qc = useQueryClient();

  const { role } = useRole();
  const site = useAtomValue(siteInfo);

  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  const [filterPosition, setFilterPosition] = useState({ top: 0, left: 0 });

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = getPurchase;

  const list = useMemo(() => {
    const raw =
      (data?.pages.flatMap(
        (page) => page?.data?.result?.res ?? [],
      ) as GetPurchaseResForm[]) ?? [];

    return sortExperienceRequestListItems(raw);
  }, [data]);

  const totalCount = useMemo(
    () => resolveRequestListTotalCount(data),
    [data],
  );

  const observerRef = useRef<IntersectionObserver | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const tableScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!bottomRef.current) return;

    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    observerRef.current = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      {
        root: tableScrollRef.current,
        threshold: 0,
        rootMargin: '120px 0px',
      },
    );

    observerRef.current.observe(bottomRef.current);

    return () => observerRef.current?.disconnect();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const [sort, setSort] = useState<{
    key: keyof GetPurchaseResForm | null;
    direction: 'asc' | 'desc' | null;
  }>({
    key: null,
    direction: 'desc',
  });
  const handleSort = (key?: keyof GetPurchaseResForm) => {
    if (!key) return;

    setSort((prev) => {
      if (prev.key !== key) {
        return { key, direction: 'asc' };
      }
      if (prev.direction === 'asc') {
        return { key, direction: 'desc' };
      }
      return { key: null, direction: null };
    });
  };

  useEffect(() => {
    if (!location.state?.id) return;
    if (localStorage.getItem('modalOpen') === 'true') {
      handleRequestDetailModal(location.state?.id);
      localStorage.removeItem('modalOpen');
    }
  }, [location]);

  const isIsoDateString = (value: unknown): value is string => {
    return (
      typeof value === 'string' &&
      /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/.test(value)
    );
  };

  const getItemCategoryLabel = (item: GetPurchaseResForm) =>
    buildParsedProductPipeFromCategories(
      item.category1,
      item.category2,
      item.category3,
    ) || item.product;
  const getSortComparableValue = (
    item: GetPurchaseResForm,
    column: keyof GetPurchaseResForm,
  ): string | number | null => {
    if (column === 'product') {
      return getItemCategoryLabel(item); // category 합친 문자열
    }

    const value = item[column];
    if (value == null || value === '') return null;
    return value;
  };

  // const sortedList = useMemo(() => {
  //   if (!sort.key || !sort.direction) return list;

  //   return [...list]
  //     .map((item, index) => ({ item, index }))
  //     .sort((a, b) => {
  //       const aValue = getSortComparableValue(a.item, sort.key!);
  //       const bValue = getSortComparableValue(b.item, sort.key!);

  //       const aEmpty = aValue == null;
  //       const bEmpty = bValue == null;

  //       if (aEmpty && bEmpty) return a.index - b.index;
  //       if (aEmpty) return 1;
  //       if (bEmpty) return -1;

  //       let diff = 0;

  //       if (isIsoDateString(aValue) && isIsoDateString(bValue)) {
  //         diff = new Date(aValue).getTime() - new Date(bValue).getTime();
  //       } else if (typeof aValue === 'number' && typeof bValue === 'number') {
  //         diff = aValue - bValue;
  //       } else if (typeof aValue === 'string' && typeof bValue === 'string') {
  //         diff = aValue.localeCompare(bValue, 'ko');
  //       }

  //       if (diff !== 0) {
  //         return sort.direction === 'asc' ? diff : -diff;
  //       }

  //       // 🔥 여기 중요
  //       return a.index - b.index;
  //     })
  //     .map(({ item }) => item);
  // }, [list, sort]);
  const normalizeNumberValue = (value: unknown): number => {
    const str = String(value ?? '').trim();

    // 신규는 0보다 작은 값
    if (str === '신규') return -1;

    if (!str || str === '-') return 0;

    const num = Number(str.replace(/,/g, ''));

    return isNaN(num) ? 0 : num;
  };

  const sortedList = useMemo(() => {
    // 시드 직후만 요청·반려가 위에 보이도록 updatedAt을 맞춰 둠.
    // 이후 상태 변경(updatedAt=now) 시 해당 건이 맨 위로 올라감.
    const getUpdatedTime = (item: GetPurchaseResForm) =>
      getExperienceRequestSortTimeMs(item);

    if (!sort.key || !sort.direction) {
      return [...list]
        .map((item, index) => ({ item, index }))
        .sort((a, b) => {
          const timeA = getUpdatedTime(a.item);
          const timeB = getUpdatedTime(b.item);
          if (timeA !== timeB) return timeB - timeA;
          return a.index - b.index;
        })
        .map(({ item }) => item);
    }

    return [...list]
      .map((item, index) => ({ item, index }))
      .sort((a, b) => {
        const aValue = getSortComparableValue(a.item, sort.key!);
        const bValue = getSortComparableValue(b.item, sort.key!);

        const aEmpty = aValue == null;
        const bEmpty = bValue == null;

        if (aEmpty && bEmpty) return a.index - b.index;
        if (aEmpty) return 1;
        if (bEmpty) return -1;

        let diff = 0;

        const currentColumn = PURCHASE_REQUEST_COLUMNS.find(
          (col) => col.key === sort.key,
        );

        if (isIsoDateString(aValue) && isIsoDateString(bValue)) {
          diff = new Date(aValue).getTime() - new Date(bValue).getTime();
        } else if (currentColumn?.number) {
          diff = normalizeNumberValue(aValue) - normalizeNumberValue(bValue);
        } else {
          diff = String(aValue).localeCompare(String(bValue), 'ko');
        }

        if (diff !== 0) {
          return sort.direction === 'asc' ? diff : -diff;
        }

        const timeA = getUpdatedTime(a.item);
        const timeB = getUpdatedTime(b.item);
        if (timeA !== timeB) return timeB - timeA;

        return a.index - b.index;
      })
      .map(({ item }) => item);
  }, [list, sort]);

  // 필터링 관련
  const [filters, setFilters] = useState<
    Partial<Record<keyof GetPurchaseResForm, FilterValue[]>>
  >({});
  const [openFilterColumn, setOpenFilterColumn] = useState<
    keyof GetPurchaseResForm | null
  >(null);

  const normalizeFilterValue = (value: unknown): FilterValue => {
    if (value == null || value === '' || value === '-') return EMPTY_VALUE;

    if (typeof value === 'number') return value;

    const str = String(value).trim();

    if (!str || str === '-') return EMPTY_VALUE;

    const num = Number(str);
    if (!isNaN(num) && str !== '') return num;

    return str;
  };
  const getFilterComparableValue = (
    item: GetPurchaseResForm,
    column: keyof GetPurchaseResForm,
  ): FilterValue => {
    return normalizeFilterValue(item[column]);
  };

  const filteredListExceptCurrent = useMemo(() => {
    if (!openFilterColumn) return sortedList;

    const entries = Object.entries(filters).filter(
      ([column]) => column !== openFilterColumn,
    );

    if (!entries.length) return sortedList;

    return sortedList.filter((item) =>
      entries.every(([column, values]) => {
        if (!values || values.length === 0) return true;

        const v = getFilterComparableValue(
          item,
          column as keyof GetPurchaseResForm,
        );

        return values.includes(v);
      }),
    );
  }, [sortedList, filters, openFilterColumn]);

  const filterValues = useMemo<FilterValue[]>(() => {
    if (!openFilterColumn) return [];

    const base = filteredListExceptCurrent.map((item) =>
      normalizeFilterValue(item[openFilterColumn]),
    );

    return Array.from(new Set(base)).sort((a, b) => {
      if (a === EMPTY_VALUE) return 1;
      if (b === EMPTY_VALUE) return -1;

      if (typeof a === 'number' && typeof b === 'number') return a - b;

      return String(a).localeCompare(String(b), 'ko');
    });
  }, [filteredListExceptCurrent, openFilterColumn]);

  const filteredList = useMemo(() => {
    const entries = Object.entries(filters);

    if (!entries.length) return sortedList;

    return sortedList.filter((item) =>
      entries.every(([column, values]) => {
        if (!values || values.length === 0) return true;

        const v = normalizeFilterValue(
          item[column as keyof GetPurchaseResForm],
        );

        return values.includes(v);
      }),
    );
  }, [sortedList, filters]);

  const selectedValues =
    openFilterColumn && filters[openFilterColumn]
      ? filters[openFilterColumn]!.filter((v) => filterValues.includes(v))
      : filterValues;

  const handleFilterClick = (
    columnName: keyof GetPurchaseResForm,
    e: React.MouseEvent,
  ) => {
    e.stopPropagation();

    const th = e.currentTarget.closest('th');
    if (th) {
      const rect = th.getBoundingClientRect();
      setFilterPosition({
        top: rect.bottom + window.scrollY + 5,
        left: rect.left + window.scrollX + 10,
      });
    }

    setOpenFilterColumn(columnName);
  };

  const isFilteredColumn = (column?: keyof GetPurchaseResForm) => {
    if (!column) return false;
    const values = filters[column];
    return !!values && values.length > 0;
  };

  const totalAmount = useMemo(() => {
    return filteredList.reduce((sum, item) => {
      if (
        item.status !== '요청' &&
        item.status !== '지급요청' &&
        item.status !== '구매요청'
      )
        return sum;
      return sum + purchaseLineTotal(item);
    }, 0);
  }, [filteredList]);

  useEffect(() => {
    if (!openFilterColumn) return;

    setFilters((prev) => {
      const currentSelected = prev[openFilterColumn];
      if (!currentSelected) return prev;

      const valid = currentSelected.filter((v) => filterValues.includes(v));

      if (valid.length === currentSelected.length) return prev;

      const next = { ...prev };

      if (valid.length === 0) {
        delete next[openFilterColumn];
      } else {
        next[openFilterColumn] = valid;
      }

      return next;
    });
  }, [filterValues, openFilterColumn]);

  useEffect(() => {
    setTotalAmount(totalAmount);
  }, [totalAmount]);

  // 엑셀 다운로드
  // const handleExcelDownload = () => {
  //   templateDownload({
  //     gubun: searchParams.gubun,
  //     siteIds: [Number(site?.siteId)],
  //   });
  // };
  const handleExcelDownload = () => {
    downloadExcel<GetPurchaseResForm>({
      fileName: '구매요청 목록.xlsx',
      columns: PURCHASE_REQUEST_EXCEL_COLUMNS as any,
      data: filteredList,
      supply: '구매요청',
    });
  };

  // 자재 구매 요청 모달
  const handleRegisterModal = () => {
    handleModal({
      isOpen: true,
      title: '자재 구매요청',
      className: 'm_lg',
      contents: <MaterialRequestModal />,
      type: '',
      depth: 1,
    });
  };

  // 구매 요청 상세 모달
  const handleRequestDetailModal = async (purchaseId: number) => {
    const res = await getExperiencePurchaseDetailIdApi(purchaseId);
    const data = res.data.result as GetPurchaseDetailIdForm;

    const gate = resolveExperienceRequestGatingIds(data.materialId, {
      materialTypeId: Number(data.materialTypeId),
      supplyTypeId: Number(data.supplyTypeId),
    });

    if (gate.materialTypeId === 3) {
      if (role === 3) {
        handleModal({
          isOpen: true,
          className: 'title_pr15',
          title: '❗️신규 품목을 선택하셨습니다.',
          contents:
            '지급 대상 여부를 선택해야 합니다.\n 자재 data 페이지로 이동하시겠습니까?',
          type: 'select',
          depth: 1,
          callback: () => {
            goToNavigation(
              getExperienceMaterialRegisterTab1Path(location.pathname),
              { id: data.materialId },
              false,
            );
            localStorage.setItem('modalOpen', 'true');
          },
        });
        return;
      }
      handleModal({
        isOpen: true,
        className: 'title_pr15',
        title: '❗️신규 품목을 선택하셨습니다.',
        contents: '책임 관리자가 지급대상 여부를 처리중입니다.',
        type: 'alert',
        depth: 1,
      });
      return;
    }

    if (gate.supplyTypeId === 2) {
      handleModal({
        isOpen: true,
        className: 'title_pr15',
        title: '❗️미지급 품목을 선택하셨습니다.',
        contents: '지급 대상이 아닙니다.',
        type: 'alert',
        depth: 1,
      });
      return;
    }

    handleModal({
      isOpen: true,
      title: '구매요청 상세',
      className: 'm_lg',
      contents: <RequestDetailModal id={purchaseId} />,
      type: '',
      depth: 1,
    });
  };

  const isResizingRef = useRef(false);
  const resizeMovedRef = useRef(false);

  const [columnWidths, setColumnWidths] = useState<Record<string, number>>(() =>
    Object.fromEntries(
      PURCHASE_REQUEST_COLUMNS.map((c) => [
        c.key!,
        c.width === 'auto' ? 0 : Number(c.width?.replace('px', '')) || 120,
      ]),
    ),
  );
  const startResize = (e: React.MouseEvent, key: string, index: number) => {
    e.preventDefault();
    e.stopPropagation();

    const nextCol = PURCHASE_REQUEST_COLUMNS[index + 1];
    if (!nextCol) return; // 마지막 컬럼이면 리사이즈 불가

    const startX = e.clientX;
    const startWidth = columnWidths[key];
    const nextStartWidth = columnWidths[nextCol.key!];

    isResizingRef.current = true;
    resizeMovedRef.current = false;

    const onMouseMove = (moveEvent: MouseEvent) => {
      const diff = moveEvent.clientX - startX;
      if (Math.abs(diff) > 2) resizeMovedRef.current = true;

      setColumnWidths((prev) => {
        const newCurrent = Math.max(80, startWidth + diff);
        const newNext = Math.max(80, nextStartWidth - diff);

        // 다음 컬럼이 최소 폭보다 작아지면 중단
        if (newNext < 80) return prev;

        return {
          ...prev,
          [key]: newCurrent,
          [nextCol.key!]: newNext,
        };
      });
    };

    const onMouseUp = () => {
      setTimeout(() => {
        isResizingRef.current = false;
        resizeMovedRef.current = false; // ⭐ 반드시 필요
      }, 0);

      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
  };

  return (
    <div
    // onClick={
    //   activeFilter.columnName !== null
    //     ? () => setActiveFilter({ columnName: null })
    //     : undefined
    // }
    >
      <div
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        {openFilterColumn && (
          <TableFilter
            isOpen
            position={filterPosition}
            columnKey={openFilterColumn}
            columnLabel={
              PURCHASE_REQUEST_COLUMNS.find((c) => c.key === openFilterColumn)
                ?.label ?? ''
            }
            values={filterValues}
            selectedValues={selectedValues}
            onChange={(values) => {
              if (!openFilterColumn) return;

              const totalValues = filterValues;

              const isAllSelected =
                values.length === totalValues.length &&
                values.every((v) => totalValues.includes(v));

              setFilters((prev) => {
                const next = { ...prev };

                if (isAllSelected || values.length === 0) {
                  delete next[openFilterColumn]; // ⭐ 필터 제거
                } else {
                  next[openFilterColumn] = values;
                }

                return next;
              });
            }}
            onClose={() => setOpenFilterColumn(null)}
          />
        )}
      </div>
      <section className='main_contents'>
        <div className='flex_row_between_center mb-14px'>
          <h3 className='title'>
            구매요청 목록
            <span className='point'>
              {formatNumberComma(totalCount)}
            </span>
            건
          </h3>
          <div className='flex_row_center g-10px'>
            <TotalBtn
              btnText='엑셀 다운로드'
              className='grey2 excel'
              onClick={handleExcelDownload}
            />
            <TotalBtn
              btnText='자재 구매요청'
              className='color1 plus'
              onClick={handleRegisterModal}
              disabled={role === 2 || role === 5}
            />
          </div>
        </div>

        <TableComfortScroll
          ref={tableScrollRef}
          className='mb-16px mh100-265px'
        >
          <table className='my_table web_table'>
            <colgroup>
              {PURCHASE_REQUEST_COLUMNS.map((col, idx) => (
                <col
                  key={col.key}
                  style={{
                    width:
                      columnWidths[col.key!] === 0
                        ? 'auto'
                        : `${columnWidths[col.key!]}px`,
                  }}
                />
              ))}
            </colgroup>
            <thead>
              <tr>
                {PURCHASE_REQUEST_COLUMNS.map((col, index) => {
                  const isSorted = col.key && sort.key === col.key;

                  return (
                    <th
                      // className={`${isSorted ? 'sort-animate-stop' : ''}`}
                      style={{
                        boxShadow: isFilteredColumn(col.key)
                          ? 'inset 0 3px 0 #ff6c01, inset 0 4px 6px rgba(255,108,1,0.15)'
                          : undefined,
                      }}
                      onClick={
                        col.sortable && col.key
                          ? () => {
                              if (isResizingRef.current) return;
                              if (resizeMovedRef.current) return; // ⭐ 핵심
                              handleSort(col.key);
                            }
                          : undefined
                      }
                    >
                      <div className='th_wrap'>
                        <span>{col.label}</span>

                        <div
                          className='resize-handle'
                          onMouseDown={(e) => {
                            e.stopPropagation();
                            startResize(e, col.key!, index);
                          }}
                        />
                        {col.sortable && col.key && (
                          <button
                            className={`sort ${
                              isSorted
                                ? sort.direction === 'asc'
                                  ? 'up'
                                  : 'down'
                                : 'default-sort'
                            }`}
                          />
                        )}

                        {col.filterable && (
                          <button
                            className='filter'
                            onClick={(e) => {
                              e.stopPropagation();
                              handleFilterClick(col.key!, e);
                            }}
                          />
                        )}
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {filteredList?.length > 0 ? (
                filteredList?.map((item, index) => (
                  <tr
                    className='pointer'
                    onClick={() => handleRequestDetailModal(item.purchaseId)}
                  >
                    {/** className=t-red */}
                    <td>{index + 1}</td>
                    <td>
                      {item.requestDate
                        ? dayjs(item.requestDate).format('YYYY.MM.DD')
                        : '-'}
                    </td>
                    <td>
                      {item.dueDate
                        ? dayjs(item.dueDate).format('YYYY.MM.DD')
                        : '-'}
                    </td>
                    {/** PIPE, 파이프<span className='separator'>|</span>STS, SUS, 304, */}
                    <td className='t-left'>
                      {/* {[
                        // parsingCategoryList(item.category1),
                        // parsingCategoryList(item.category2),
                        // parsingCategoryList(item.category3),
                        item.category1,
                        item.category2,
                        item.category3,
                      ]
                        .filter(Boolean)
                        .map((label, idx, arr) => (
                          <span key={idx}>
                            {label}
                            {idx < arr.length - 1 && (
                              <span className='separator'>|</span>
                            )}
                          </span>
                        ))} */}
                      {renderWithSeparator(item.product)}
                    </td>
                    <td
                      className={
                        Number(item.totalQty) > Number(item.initialQty) &&
                        (item.status === '요청' ||
                          item.status === '지급요청' ||
                          item.status === '구매요청')
                          ? 't-right t-red'
                          : 't-right'
                      }
                    >
                      {!isNaN(Number(item.quantity)) ? (
                        <DisplayNumber
                          value={item.quantity}
                          className={
                            Number(item.totalQty) > Number(item.initialQty) &&
                            (item.status === '요청' ||
                              item.status === '지급요청' ||
                              item.status === '구매요청')
                              ? 't-right t-red'
                              : 't-right'
                          }
                        />
                      ) : (
                        '-'
                      )}
                      ({maskText(item.unit ?? '-')})
                    </td>
                    <td className='t-right'>
                      <ExposureDisplayNumber value={item.amount} />
                    </td>
                    <td>{formatRequestTeamDisplay(item.requestTeam)}</td>
                    <td>{item.requester ? item.requester : '-'}</td>
                    <td>
                      {item.status === '요청' ||
                      item.status === '지급요청' ||
                      item.status === '구매요청' ? (
                        <span className='status a'>요청</span>
                      ) : item.status === '요청취소' ||
                        item.status === '취소' ? (
                        <span className='status b'>요청취소</span>
                      ) : item.status === '지급완료' ? (
                        <span className='status c'>{item.status}</span>
                      ) : item.status === '반려' ? (
                        <span className='status d'>{item.status}</span>
                      ) : (
                        <span className='status e'>{item.status}</span>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <EmptyTr colSpan={9} />
              )}
            </tbody>
          </table>
          <div ref={bottomRef} style={{ height: 1 }} />
        </TableComfortScroll>
      </section>
    </div>
  );
};

export default List;

import { useQueryClient } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { useAtomValue } from 'jotai';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { getExperienceMaterialRegisterTab1Path } from '../../../../../common/experience/experienceMaterialRegisterPath';
import { materialRequestLineTotal } from '../../../../../common/experience/experienceRequestAmount';
import {
  getExperienceRequestSortTimeMs,
  sortExperienceRequestListItems,
} from '../../../../../common/experience/experienceRequestListSort';
import {
  buildParsedProductPipeFromCategories,
  resolveExperienceRequestGatingIds,
} from '../../../../desktop/experience-material-register/_local/materialRegisterExperienceStore';
import {
  getExperienceMaterialRequestDetailIdApi,
  useExperienceGetMaterialRequest,
} from '../../../../desktop/experience-material-request/_local/materialRequestExperienceHooks';
import DisplayNumber from '../../../../../common/components/fields/number/DisplayNumber';
import ExposureDisplayNumber from '../../../../../common/components/fields/number/ExposureDisplayNumber';
import FilterSearchSlideBar from '../../../../../common/components/filterSlideBar/FilterSearchSlideBar';
import FilterSlideBar from '../../../../../common/components/filterSlideBar/FilterSlideBar';
import useGoToNavigation from '../../../../../common/hooks/useGoToNavigation';
import { useModal } from '../../../../../common/hooks/useModal';
import { useRole } from '../../../../../common/hooks/useRole';
import { siteInfo } from '../../../../../common/state';
import {
  MATERIAL_REQUEST_COLUMNS,
  MATERIAL_REQUEST_EXCEL_COLUMNS,
} from '../../../../../common/types';
import { downloadExcel } from '../../../../../common/utils/downloadExcel';
import { maskText } from '../../../../../common/utils/maskText';
import { renderWithSeparator } from '../../../../../common/utils/renderWithSeparator';
import {
  defaultGetMaterialRequestApiForm,
  GetMaterialRequestApiForm,
  GetMaterialRequestDetailIdForm,
  GetMaterialRequestFormRes,
} from '../../../../../interface/material';
import MaterialRequestModal from '../mod/MaterialRequestModal';
import RequestDetailModal from '../mod/RequestDetailModal';
import { formatNumberComma } from '../../../../../common/utils/formatNumberComma';
import { formatRequestTeamDisplay } from '../../../../../common/utils/resolveRequestTeamLabel';
import { resolveRequestListTotalCount } from '../../../../../common/utils/requestListInfinite';
import TableComfortScroll from '../../../../../common/components/table/TableComfortScroll';

type FilterValue = string | number | typeof EMPTY_VALUE;
const EMPTY_VALUE = '__EMPTY__' as const;

const List = ({
  searchParams,
  getMaterialRequest,
  searchParamsNavigation,
}: {
  searchParams: GetMaterialRequestApiForm;
  getMaterialRequest: ReturnType<typeof useExperienceGetMaterialRequest>;
  searchParamsNavigation: any;
}) => {
  const location = useLocation();
  const qc = useQueryClient();
  const { goToNavigation } = useGoToNavigation();
  const { role } = useRole();
  const site = useAtomValue(siteInfo);
  const { handleModal } = useModal();

  const [filterPosition, setFilterPosition] = useState({ top: 0, left: 0 });

  const [openFilter, setOpenFilter] = useState<boolean>(false);
  const [condition, setCondition] = useState<string[]>([]);
  const [keyword, setKeyword] = useState<string>('');

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } =
    getMaterialRequest;

  const list = useMemo(() => {
    const raw =
      (data?.pages.flatMap(
        (page) => page?.data?.result?.res ?? [],
      ) as GetMaterialRequestFormRes[]) ?? [];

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
    key: keyof GetMaterialRequestFormRes | null;
    direction: 'asc' | 'desc' | null;
  }>({
    key: null,
    direction: 'desc',
  });
  const handleSort = (key?: keyof GetMaterialRequestFormRes) => {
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
  const getItemCategoryLabel = (item: GetMaterialRequestFormRes) =>
    buildParsedProductPipeFromCategories(
      item.category1,
      item.category2,
      item.category3,
    ) || item.product;
  const getSortComparableValue = (
    item: GetMaterialRequestFormRes,
    column: keyof GetMaterialRequestFormRes,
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
    const getUpdatedTime = (item: GetMaterialRequestFormRes) =>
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

        const currentColumn = MATERIAL_REQUEST_COLUMNS.find(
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
    Partial<Record<keyof GetMaterialRequestFormRes, FilterValue[]>>
  >({});
  const [openFilterColumn, setOpenFilterColumn] = useState<
    keyof GetMaterialRequestFormRes | null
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
    item: GetMaterialRequestFormRes,
    column: keyof GetMaterialRequestFormRes,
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
          column as keyof GetMaterialRequestFormRes,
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
          item[column as keyof GetMaterialRequestFormRes],
        );

        return values.includes(v);
      }),
    );
  }, [sortedList, filters]);

  const filteredListWithCondition = useMemo(() => {
    if (!condition || condition.length === 0) return filteredList;

    const lowerKeyword = keyword.trim().toLowerCase();
    if (!lowerKeyword) return filteredList;

    return filteredList.filter((item) =>
      condition.some((key) => {
        const value = item[key as keyof GetMaterialRequestFormRes];
        return (
          value != null && String(value).toLowerCase().includes(lowerKeyword)
        );
      }),
    );
  }, [filteredList, condition, keyword]);

  const selectedValues =
    openFilterColumn && filters[openFilterColumn]
      ? filters[openFilterColumn]!.filter((v) => filterValues.includes(v))
      : filterValues;

  const handleFilterClick = (
    columnName: keyof GetMaterialRequestFormRes,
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

  const isFilteredColumn = (column?: keyof GetMaterialRequestFormRes) => {
    if (!column) return false;
    const values = filters[column];
    return !!values && values.length > 0;
  };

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

  // 엑셀 다운로드
  // const handleExcelDownload = () => {
  //   // handleModal({
  //   //   isOpen: true,
  //   //   title: '알림',
  //   //   contents: '엑셀 양식 관련 논의중 입니다.\n확정 후 개발 예정',
  //   //   type: 'alert',
  //   //   depth: 1,
  //   // });

  //   templateDownload({
  //     gubun: searchParams.gubun,
  //     siteIds: [Number(site?.siteId)],
  //   });
  // };
  const handleExcelDownload = () => {
    downloadExcel<GetMaterialRequestFormRes>({
      fileName: '자재요청.xlsx',
      columns: MATERIAL_REQUEST_EXCEL_COLUMNS as any,
      data: filteredList,
      supply: '자재요청',
    });
  };

  // 자재 지급 요청 모달
  const handleRegisterModal = () => {
    handleModal({
      isOpen: true,
      title: '자재 지급요청',
      className: 'm_lg',
      contents: <MaterialRequestModal />,
      type: '',
      depth: 1,
    });
  };

  // 지급 요청 상세 모달
  const handleRequestDetailModal = async (materialRequestId: number) => {
    const res =
      await getExperienceMaterialRequestDetailIdApi(materialRequestId);
    const data = res.data.result as GetMaterialRequestDetailIdForm;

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
            '지급 대상 여부를 선택해야 합니다.\n 해당 기능은 PC에서만 수정 가능합니다.',
          type: 'alert',
          depth: 1,
          // callback: () => {
          //   goToNavigation(
          //     'material-register/tab-1',
          //     { id: data.materialId },
          //     false,
          //   );
          //   localStorage.setItem('modalOpen', 'true');
          // },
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
      title: '지급요청 상세',
      className: 'm_lg',
      contents: <RequestDetailModal id={materialRequestId} />,
      type: '',
      depth: 1,
    });
  };

  // 7일 이내 여부
  const isWithin7Days = (date?: string) => {
    if (!date) return false;

    const target = dayjs(date).valueOf();
    const today = dayjs().endOf('day').valueOf();
    const sevenDaysAgo = dayjs().subtract(7, 'day').startOf('day').valueOf();

    return target >= sevenDaysAgo && target <= today;
  };

  const isResizingRef = useRef(false);
  const resizeMovedRef = useRef(false);

  const [columnWidths, setColumnWidths] = useState<Record<string, number>>(() =>
    Object.fromEntries(
      MATERIAL_REQUEST_COLUMNS.map((c) => [
        c.key!,
        c.width === 'auto' ? 0 : Number(c.width?.replace('px', '')) || 120,
      ]),
    ),
  );
  const startResize = (e: React.MouseEvent, key: string, index: number) => {
    e.preventDefault();
    e.stopPropagation();

    const nextCol = MATERIAL_REQUEST_COLUMNS[index + 1];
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

  const totalAmount = useMemo(() => {
    return filteredListWithCondition.reduce((sum, item) => {
      if (item.status !== '요청' && item.status !== '지급요청') return sum;

      return sum + materialRequestLineTotal(item);
    }, 0);
  }, [filteredListWithCondition]);

  const handleChangeTab = (gubun: string) => {
    searchParamsNavigation(
      'm/experience-material-request',
      {
        ...defaultGetMaterialRequestApiForm,
        gubun: gubun,
        limit: 1000,
        pageNo: 1,
      },
      false,
    );
    // 여러 관리자에 의해 데이터가 변경될 수 있으므로 탭 변경 시 합계 금액 재조회
    // refetch();
  };

  return (
    <>
      {openFilterColumn && (
        <FilterSlideBar
          isOpen
          position={filterPosition}
          columnKey={openFilterColumn}
          columnLabel={
            MATERIAL_REQUEST_COLUMNS.find((c) => c.key === openFilterColumn)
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
      {openFilter && (
        <FilterSearchSlideBar
          isOpen
          condition={condition}
          setCondition={setCondition}
          keyword={keyword}
          setKeyword={setKeyword}
          onClose={() => setOpenFilter(false)}
          type='material'
        />
      )}
      <section className='mo_filter_sec mb-14px'>
        <div className='tab_wrap mb-14px'>
          <button
            className={`tab-btn ${searchParams.gubun === '1' ? 'active' : ''}`}
            onClick={() => {
              if (searchParams.gubun === '1') return;
              handleChangeTab('1');
            }}
          >
            전체
          </button>
          <button
            className={`tab-btn ${searchParams.gubun === '2' ? 'active' : ''}`}
            onClick={() => {
              if (searchParams.gubun === '2') return;
              handleChangeTab('2');
            }}
          >
            주자재
          </button>
          <button
            className={`tab-btn ${searchParams.gubun === '3' ? 'active' : ''}`}
            onClick={() => {
              if (searchParams.gubun === '3') return;
              handleChangeTab('3');
            }}
          >
            소모자재 및 기타
          </button>
        </div>

        {/* 모바일 추가 필터 버튼 */}
        {/* 수정 필요 - 각 버튼 클릭했을 때 해당하는 필터 열리게 수정 필요 */}
        <div className='flex_row_center_wrap g-8px mb-14px'>
          {MATERIAL_REQUEST_COLUMNS.filter(
            (c) => c.key === 'requestTeam' || c.key === 'status',
          ).map((column) => (
            <button
              className={`line2 select ${isFilteredColumn(column.key) ? 'orange-border' : ''}`}
              type='button'
              onClick={(e) => handleFilterClick(column.key!, e)}
            >
              {column.label}
            </button>
          ))}
          <button
            className={`line2 filter ${keyword && condition.length > 0 ? 'orange-border' : ''}`}
            onClick={() => setOpenFilter(true)}
          >
            필터
          </button>
        </div>

        <article className='bg_grey flex_row_between_center'>
          <span className='mr-12px'>요청자재 합계 금액</span>
          <span className='t-444'>
            <span className='point f-500'>
              <DisplayNumber value={totalAmount ?? 0} className='point f-500' />
            </span>
            원
          </span>
        </article>
      </section>
      <div
      // onClick={
      //   activeFilter.columnName !== null
      //     ? () => setActiveFilter({ columnName: null })
      //     : undefined
      // }
      >
        {/* <div
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        {activeFilter.column !== null && (
          <TableFilter
            isOpen
            position={filterPosition}
            // columnKey={activeFilter.column}
            columnLabel={
              MATERIAL_REQUEST_COLUMNS.find(
                (c) => c.key === activeFilter.column,
              )?.label ?? ''
            }
            values={filterValues}
            selectedValues={selectedValues}
            onChange={(values) =>
              setActiveFilter((prev) => ({ ...prev, values }))
            }
            onClose={() => setActiveFilter({ column: null, values: null })}
          />
        )}
      </div> */}
        <p className='divider mb-14px' />
        <section className='main_contents_sec'>
          <h3 className='title'>
            지급요청 목록
            {/* 확인 필요 - 모바일에서 건수 처음부터 전체 건수로 보여주게 */}
            <span className='point'>
              {formatNumberComma(totalCount)}
            </span>
            건
          </h3>
          {/* 확인 필요 - 모바일에서는 엑셀 다운 없음? 지급요청은 하단 고정 버튼으로 > 지급요청 버튼 이벤트 일단 Main으로 옮겨둠 */}
          {/* <div className='flex_row_center g-10px'>
            <TotalBtn
              btnText='엑셀 다운로드'
              className='grey2 excel'
              onClick={handleExcelDownload}
            />
            <TotalBtn
              btnText='자재 지급요청'
              className='color1 plus'
              onClick={handleRegisterModal}
              disabled={role === 2}
            />
          </div> */}

          <TableComfortScroll
            ref={tableScrollRef}
            className='mb-16px mh100-220px'
          >
          <ul className='my_list_wrap uld'>
            {filteredListWithCondition?.length > 0 ? (
              filteredListWithCondition?.map((item, index) => (
                <li
                  className='pointer'
                  onClick={() =>
                    handleRequestDetailModal(item.materialRequestId)
                  }
                >
                  <div className='li_top_contents mb-12px g-4px'>
                    <div className='flex_row_between_center'>
                      <p className='flex_row_center'>
                        <span className='f-500'>
                          {item.requester ? item.requester : '-'}
                        </span>
                        <span className='team'>
                          {formatRequestTeamDisplay(item.requestTeam)}
                        </span>
                      </p>
                      <span
                        className={`status m-0 ${
                          item.status === '요청' || item.status === '지급요청'
                            ? 'a'
                            : item.status === '요청취소' ||
                                item.status === '취소'
                              ? 'b'
                              : item.status === '지급완료'
                                ? 'c'
                                : item.status === '반려'
                                  ? 'd'
                                  : 'e'
                        }`}
                      >
                        {item.status === '요청취소' || item.status === '취소'
                          ? '요청취소'
                          : item.status === '지급요청'
                            ? '요청'
                            : item.status}
                      </span>
                    </div>
                    <p className='long_text'>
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
                        <React.Fragment key={idx}>
                          {label}
                          {idx < arr.length - 1 && (
                            <span className='separator mo-sep'>|</span>
                          )}
                        </React.Fragment>
                      ))} */}
                      {renderWithSeparator(item.product, true)}
                    </p>
                  </div>
                  <div className='li_bottom_contents'>
                    <p className='flex_row_center_wrap g-10px'>
                      <span className='date'>
                        {item.requestDate
                          ? dayjs(item.requestDate).format('YY.MM.DD')
                          : '-'}
                      </span>
                      <span
                        className={`date ${
                          isWithin7Days(item.lastHistoryDate) ? 't-red' : ''
                        }`}
                      >
                        {item.lastHistoryDate
                          ? dayjs(item.lastHistoryDate).format('YY.MM.DD')
                          : '-'}
                      </span>
                      <span
                        className={
                          Number(item.totalQty) > Number(item.initialQty) &&
                          (item.status === '요청' || item.status === '지급요청')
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
                                item.status === '지급요청')
                                ? 't-right t-red'
                                : 't-right'
                            }
                          />
                        ) : (
                          '-'
                        )}
                        ({maskText(item.unit ?? '-')})
                      </span>
                      <span>
                        <ExposureDisplayNumber value={item.price} />
                      </span>
                    </p>
                  </div>
                </li>
              ))
            ) : (
              <li className='flex_center_center'>
                <p>조회된 데이터가 없습니다.</p>
              </li>
            )}
          </ul>
          <div ref={bottomRef} style={{ height: 1 }} />
          </TableComfortScroll>

          {/* <PaginationMain totalCount={0} /> */}
        </section>
      </div>
    </>
  );
};

export default List;

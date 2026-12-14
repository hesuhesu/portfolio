import dayjs from 'dayjs';
import { useAtomValue } from 'jotai';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import TotalBtn from '../../../../../common/components/button/TotalBtn';
import EmptyTr from '../../../../../common/components/EmptyTr';
import DisplayNumber from '../../../../../common/components/fields/number/DisplayNumber';
import TableFilter from '../../../../../common/components/tablefilter/TableFilter';
import { useFileDownload } from '../../../../../common/hooks/useFileDownload';
import { useModal } from '../../../../../common/hooks/useModal';
import { useRole } from '../../../../../common/hooks/useRole';
import { siteInfo } from '../../../../../common/state';
import { MATERIAL_REGISTER_COLUMNS } from '../../../../../common/types';
import { downloadExcel } from '../../../../../common/utils/downloadExcel';
import { maskText } from '../../../../../common/utils/maskText';
import { useGetMaterial } from '../../../../../hooks/material/useGetMaterial';
import { GetMaterialForm } from '../../../../../interface/material';
import ExcelUploadModal from '../mod/ExcelUploadModal';
import MaterialDataModal from '../mod/MaterialDataModal';
import { formatNumberComma } from '../../../../../common/utils/formatNumberComma';
import { resolveMaterialRegisterTotalCount } from '../../../../../common/utils/materialRegisterInfiniteList';
import { resolveSiteIdsParam } from '../../../../../common/utils/apiQueryGate';
import TableComfortScroll from '../../../../../common/components/table/TableComfortScroll';

type FilterValue = string | number | typeof EMPTY_VALUE;
const EMPTY_VALUE = '__EMPTY__' as const;

const List = () => {
  const { role } = useRole();
  const { handleModal } = useModal();
  const site = useAtomValue(siteInfo);

  const location = useLocation();

  const { mutate: excelDownload } = useFileDownload({
    api: 'getMaterialExcelListApi',
    name: '자재등록 목록',
    format: 'xlsx',
  });
  const { mutate: manualDownload } = useFileDownload({
    api: 'getMaterialManualApi',
    name: '자재등록 업로드 메뉴얼',
    format: 'pdf',
  });
  const { mutate: templateDownload } = useFileDownload({
    api: 'getMaterialExcelTemplateApi',
    name: '자재등록 업로드 양식',
    format: 'xlsx',
  });

  const [filterPosition, setFilterPosition] = useState({ top: 0, left: 0 });

  const materialListParams = {
    limit: 1000,
    siteIds: resolveSiteIdsParam(site?.siteId),
  };

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useGetMaterial(materialListParams);

  const list = useMemo(() => {
    return (
      (data?.pages.flatMap(
        (page) => page?.data?.result ?? [],
      ) as GetMaterialForm[]) ?? []
    );
  }, [data]);

  const totalCount = useMemo(
    () => resolveMaterialRegisterTotalCount(data),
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

  useEffect(() => {
    if (!location) return;
    if (location?.state?.id && localStorage.getItem('modalOpen') === 'true') {
      handleModal({
        isOpen: true,
        title: '자재 DATA',
        className: 'm_md',
        contents: <MaterialDataModal materialId={location.state.id} />,
        type: '',
        depth: 1,
      });
      localStorage.removeItem('modalOpen');
    }
  }, [location]);

  const [sort, setSort] = useState<{
    key: keyof GetMaterialForm | null;
    direction: 'asc' | 'desc' | null;
  }>({
    key: null,
    direction: 'desc',
  });
  const handleSort = (key?: keyof GetMaterialForm) => {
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
  const isIsoDateString = (value: unknown): value is string => {
    return (
      typeof value === 'string' &&
      /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/.test(value)
    );
  };

  const sortedList = useMemo(() => {
    if (!sort.key || !sort.direction) return list;

    const currentColumn = MATERIAL_REGISTER_COLUMNS.find(
      (col) => col.key === sort.key,
    );

    return [...list]
      .map((item, index) => ({ item, index }))
      .sort((a, b) => {
        const aValue = a.item[sort.key!];
        const bValue = b.item[sort.key!];

        const aEmpty = aValue == null || aValue === '';
        const bEmpty = bValue == null || bValue === '';

        if (aEmpty && bEmpty) return a.index - b.index;
        if (aEmpty) return 1;
        if (bEmpty) return -1;

        let diff = 0;

        // 1. number 우선
        if (currentColumn?.number) {
          diff = Number(aValue) - Number(bValue);
        }
        // 2. 날짜
        else if (isIsoDateString(aValue) && isIsoDateString(bValue)) {
          diff = new Date(aValue).getTime() - new Date(bValue).getTime();
        }
        // 3. 문자열
        else {
          diff = String(aValue).localeCompare(String(bValue), 'ko');
        }

        if (diff !== 0) {
          return sort.direction === 'asc' ? diff : -diff;
        }

        return a.index - b.index;
      })
      .map(({ item }) => item);
  }, [list, sort]);

  // 필터링 관련
  // const [activeFilter, setActiveFilter] = useState<{
  //   column: keyof GetMaterialForm | null;
  //   values: FilterValue[] | null;
  // }>({
  //   column: null,
  //   values: [],
  // });
  const [filters, setFilters] = useState<
    Partial<Record<keyof GetMaterialForm, FilterValue[]>>
  >({});
  const [openFilterColumn, setOpenFilterColumn] = useState<
    keyof GetMaterialForm | null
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
    item: GetMaterialForm,
    column: keyof GetMaterialForm,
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
          column as keyof GetMaterialForm,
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

        const v = normalizeFilterValue(item[column as keyof GetMaterialForm]);

        return values.includes(v);
      }),
    );
  }, [sortedList, filters]);

  const selectedValues =
    openFilterColumn && filters[openFilterColumn]
      ? filters[openFilterColumn]!.filter((v) => filterValues.includes(v))
      : filterValues;

  const handleFilterClick = (
    columnName: keyof GetMaterialForm,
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

  const isFilteredColumn = (column?: keyof GetMaterialForm) => {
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

  const handleMaterialDataModal = (item: GetMaterialForm) => {
    handleModal({
      isOpen: true,
      title: '자재 DATA',
      className: 'm_md',
      contents: <MaterialDataModal materialId={item.materialId} />,
      type: '',
      depth: 1,
    });
  };

  // const handleExcelDownload = () => excelDownload([Number(site?.siteId)]);
  const handleExcelDownload = () => {
    downloadExcel<GetMaterialForm>({
      fileName: '자재등록 목록.xlsx',
      columns: MATERIAL_REGISTER_COLUMNS as any,
      data: filteredList,
      supply: '자재DATA',
    });
  };

  const handleManualDownload = () => manualDownload(null);
  const handleTemplateDownload = () => templateDownload(null);

  const handleExcelUpload = () => {
    handleModal({
      isOpen: true,
      className: 'p_mg',
      title: '❗업로드 전 주의사항',
      contents: <ExcelUploadModal />,
      depth: 1,
      type: '',
    });
  };

  const isResizingRef = useRef(false);
  const resizeMovedRef = useRef(false);

  const [columnWidths, setColumnWidths] = useState<Record<string, number>>(() =>
    Object.fromEntries(
      MATERIAL_REGISTER_COLUMNS.map((c) => [
        c.key!,
        c.width === 'auto' ? 0 : Number(c.width?.replace('px', '')) || 120,
      ]),
    ),
  );
  const startResize = (e: React.MouseEvent, key: string) => {
    e.preventDefault();
    e.stopPropagation();

    const startX = e.clientX;
    const startWidth = columnWidths[key];

    isResizingRef.current = true;
    resizeMovedRef.current = false;

    const onMouseMove = (moveEvent: MouseEvent) => {
      const diff = moveEvent.clientX - startX;
      if (Math.abs(diff) > 2) resizeMovedRef.current = true;

      setColumnWidths((prev) => {
        const newWidth = Math.max(80, startWidth + diff);

        return {
          ...prev,
          [key]: newWidth,
        };
      });
    };

    const onMouseUp = () => {
      setTimeout(() => {
        isResizingRef.current = false;
        resizeMovedRef.current = false;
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
              MATERIAL_REGISTER_COLUMNS.find((c) => c.key === openFilterColumn)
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
            자재등록 목록
            <span className='point'>{formatNumberComma(totalCount)}</span>건
            <TotalBtn
              btnText='엑셀 다운로드'
              className='grey2 excel me-20px'
              onClick={handleExcelDownload}
            />
            <span
              className='ft-16px ml-10px'
              style={{ color: '#888', fontWeight: 400 }}
            >
              카테고리 1·2·3에서는 {'{대표어, 유사어1, 유사어2}'} 형식의 유사어
              처리 기능을 지원합니다.
            </span>
          </h3>
          <div className='flex_row_center g-10px'>
            <TotalBtn
              btnText='메뉴얼 다운로드'
              className='grey2 manual'
              onClick={handleManualDownload}
            />
            <TotalBtn
              btnText='업로드 양식 다운로드'
              className='grey2 excel'
              onClick={handleTemplateDownload}
            />
            {role !== 2 && (
              <TotalBtn
                btnText='엑셀 업로드'
                className='color1'
                onClick={handleExcelUpload}
                disabled={role !== 3}
              />
            )}
          </div>
        </div>
        <TableComfortScroll
          ref={tableScrollRef}
          className='mb-16px mh100-270px'
        >
          <table className='my_table web_table'>
            <colgroup>
              {MATERIAL_REGISTER_COLUMNS.map((col, idx) => (
                <col
                  key={col.key}
                  style={{
                    width:
                      columnWidths[col.key!] === 0
                        ? 'auto'
                        : `${columnWidths[col.key!]}px`,
                  }}
                />
                //         <button
                //   className={`filter ${isFiltered(col.key) ? 'active' : ''}`}
                //   onClick={(e) => {
                //     e.stopPropagation();
                //     handleFilterClick(col.key!, e);
                //   }}
                // />
              ))}
            </colgroup>
            <thead>
              <tr>
                {MATERIAL_REGISTER_COLUMNS.map((col, index) => {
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
                      <div className={`th_wrap`}>
                        <span>{col.label}</span>

                        <div
                          className='resize-handle'
                          onMouseDown={(e) => {
                            e.stopPropagation();
                            startResize(e, col.key!);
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
                    key={`${item.updatedAt}-${index}`} // 또는 고유 ID
                    className='pointer'
                    onClick={() => handleMaterialDataModal(item)}
                  >
                    {/** t-red */}
                    <td>{index + 1}</td>
                    <td>{item.typeName ? item.typeName : '-'}</td>
                    <td>{item.supplyName ? item.supplyName : '-'}​</td>
                    <td className='t-left'>
                      {/* {item.category1
                        ? parsingCategoryList(item.category1)
                        : '-'} */}
                      {item.category1 ? item.category1 : '-'}
                    </td>
                    <td className='t-left'>
                      {/* {item.category2
                        ? parsingCategoryList(item.category2)
                        : '-'} */}
                      {item.category2 ? item.category2 : '-'}
                    </td>
                    <td className='t-left'>
                      {/* {item.category3
                        ? parsingCategoryList(item.category3)
                        : '-'} */}
                      {item.category3 ? item.category3 : '-'}
                    </td>
                    <td className='t-left'>
                      {item.productName ? item.productName : '-'}
                    </td>
                    <td className='t-left'>{item.spec ? item.spec : '-'}</td>
                    <td>{item.specDetail1 ? item.specDetail1 : '-'}</td>
                    <td>{item.specDetail2 ? item.specDetail2 : '-'}</td>
                    <td>{item.specDetail3 ? item.specDetail3 : '-'}</td>
                    <td>{item.size ? item.size : '-'}</td>
                    <td>{item.unit ? maskText(item.unit) : '-'}</td>
                    <td>
                      {!isNaN(Number(item.initialQty)) &&
                      item.initialQty !== null ? (
                        <DisplayNumber value={item.initialQty} />
                      ) : (
                        '-'
                      )}
                    </td>
                    <td className='0'>
                      {!isNaN(Number(item.totalQty)) &&
                      item.totalQty !== null ? (
                        <DisplayNumber value={item.totalQty} />
                      ) : (
                        '-'
                      )}
                    </td>
                    <td className='t-right'>
                      {!isNaN(Number(item.unitPrice)) &&
                      item.unitPrice !== null ? (
                        <DisplayNumber value={item.unitPrice} />
                      ) : (
                        '-'
                      )}
                    </td>
                    <td className='t-left'>
                      {item.vendors ? item.vendors : '-'}
                    </td>
                    <td>{item.updater ? item.updater : '-'}</td>
                    <td>
                      {item.updatedAt
                        ? dayjs(item.updatedAt).format('YYYY-MM-DD HH:mm')
                        : '-'}
                    </td>
                  </tr>
                ))
              ) : (
                <EmptyTr colSpan={19} />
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

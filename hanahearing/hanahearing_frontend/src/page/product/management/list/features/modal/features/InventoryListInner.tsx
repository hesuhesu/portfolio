import {
  Dispatch,
  SetStateAction,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import Modal from 'react-bootstrap/Modal';
import { useNavigate } from 'react-router-dom';
import { useAtom, useAtomValue } from 'jotai/index';
import { InventoryHistoryInner } from './InventoryHistoryInner';
import { useModal } from '../../../../../../../common/hooks/useModal';
import { useDynamicSearchParams } from '../../../../../../../common/hooks/useDynamicSearchParams';
import PaginationSub from '../../../../../../../common/component/pagination/PaginationSub';
import {
  defaultInventoryElement,
  defaultInventoryMap,
  defaultInventoryPageSearchParam,
  defaultInventorySearchParam,
  InventoryElementType,
  InventoryPageSearchParamType,
  InventorySearchParamSchema,
  InventorySearchParamType,
  toInventoryApiSearchParam,
} from '../../../../interface/inventory';
import { SubmitHandler, useForm } from 'react-hook-form';
import useGetInventory from '../hooks/useGetInventory';
import InputSelectUc from '../../../../../../../common/component/fields/select/InputSelectUc';
import InputTextUc from '../../../../../../../common/component/fields/text/InputTextUc';
import EmptyTr from '../../../../../../../common/component/EmptyTr';
import { useGetFranchise } from '../hooks/useGetFranchise';
import { useGetProductListManufacturer } from '../../../hooks/useGetProductListManufacturer';
import ExcelButton from '../../../../../../../common/component/button/ExcelButton';
import { useAuthority } from '../../../../../../../common/hooks/useAuthority';
import ScheduleCustomerSearch from '../../../../../../schedule/mod/ScheduleCustomerSearch';
import { setInventoryRegisterIntent } from '../../../../../../../common/inventory/inventoryRegisterIntent';
import { getInventoryRegisterValidationMessage } from '../../../../../../../common/inventory/inventoryRegisterEligibility';
import { ReturnDdayBadge } from './ReturnDdayBadge';
import { franchiseIdAtom, jwtInfo } from '../../../../../../../common/state';
import { useGetFranchiseUserIdFranchise } from '../../../../../../franchise/main/hooks/useGetFranchiseUserIdFranchise';
import InventoryTransferModalInner from './InventoryTransferModalInner';
import SortableTh from '../../../../../../../common/component/table/SortableTh';
import { cycleListSortDir } from '../../../../../../../common/utils/listSort';

interface Props {
  franchiseId?: number | string | undefined | null;
  /** modal: 상품조회 등에서 모달 본문 / page: 재고관리 단독 페이지 */
  layoutMode?: 'modal' | 'page';
}

type SearchParamState = InventoryPageSearchParamType | InventorySearchParamType;

interface ViewProps extends Props {
  searchParam: SearchParamState;
  setSearchParam: Dispatch<SetStateAction<SearchParamState>>;
  searchParamsNavigation?: (
    path: string,
    queryObj: Partial<Record<string, any>>,
    replace?: boolean,
    state?: any,
  ) => any;
  /** true면 검색/페이지/사이즈를 querystring에 반영 */
  syncToQueryString: boolean;
}

/** 재고 목록 — page는 querystring, modal은 로컬 state */
export const InventoryListInner = ({
  franchiseId,
  layoutMode = 'modal',
}: Props) => {
  if (layoutMode === 'page') {
    return <InventoryListInnerWithQueryString franchiseId={franchiseId} />;
  }
  return <InventoryListInnerLocalState franchiseId={franchiseId} />;
};

/** 재고관리 페이지: 필터·페이지네이션을 URL querystring과 동기화 */
function InventoryListInnerWithQueryString({ franchiseId }: Props) {
  const { searchParams, setSearchParams, searchParamsNavigation } =
    useDynamicSearchParams<InventoryPageSearchParamType>(
      defaultInventoryPageSearchParam,
      ['oic', 'ip'], // API 고정 플래그는 URL에서 제외
      true, // size 포함
    );

  return (
    <InventoryListInnerView
      franchiseId={franchiseId}
      layoutMode="page"
      searchParam={searchParams}
      setSearchParam={
        setSearchParams as Dispatch<SetStateAction<SearchParamState>>
      }
      searchParamsNavigation={searchParamsNavigation}
      syncToQueryString
    />
  );
}

/** 상품조회 등 모달: URL을 건드리지 않고 로컬 state만 사용 */
function InventoryListInnerLocalState({ franchiseId }: Props) {
  const [searchParam, setSearchParam] = useState<InventorySearchParamType>({
    ...defaultInventorySearchParam,
    oic: true,
    ip: true,
  });

  return (
    <InventoryListInnerView
      franchiseId={franchiseId}
      layoutMode="modal"
      searchParam={searchParam}
      setSearchParam={
        setSearchParam as Dispatch<SetStateAction<SearchParamState>>
      }
      syncToQueryString={false}
    />
  );
}

function InventoryListInnerView({
  franchiseId,
  layoutMode = 'modal',
  searchParam,
  setSearchParam,
  searchParamsNavigation,
  syncToQueryString,
}: ViewProps) {
  const navigate = useNavigate();
  const { handleModal } = useModal();
  const jwt = useAtomValue(jwtInfo);
  // Header 센터 선택값 — 페이지 모드에서 헤더↔필터 동기화에 사용
  const [headerFranchiseId, setHeaderFranchiseId] = useAtom(franchiseIdAtom);
  // 헤더 셀렉트에 있는 센터 = 내 센터 (타센터 조회 판별용)
  const { data: myFranchiseList } = useGetFranchiseUserIdFranchise(
    Number(jwt?.userId),
  );
  const myCenterIds = useMemo(() => {
    const ids = new Set<number>();
    for (const item of myFranchiseList ?? []) {
      const id = Number(item.franchiseId);
      if (id && id !== 9999) ids.add(id);
    }
    return ids;
  }, [myFranchiseList]);
  // 헤더 변경 감지용 — 타센터 조회 중에도 헤더→필터만 반영하고 역방향은 막음
  const prevHeaderFranchiseIdRef = useRef<number | null | undefined>(undefined);
  // 페이지에서는 depth 1, 모달 안에서는 depth 2 (중첩 모달)
  const modalDepth = layoutMode === 'page' ? 1 : 2;
  const sortEnabled = syncToQueryString;

  const handleColumnSort = (sortKey: string) => {
    if (!sortEnabled) return;
    const next = cycleListSortDir(
      searchParam.sortBy ?? null,
      searchParam.sortDir ?? null,
      sortKey,
    );
    setSearchParam((prev) => ({
      ...prev,
      sortBy: next.sortBy,
      sortDir: next.sortDir,
      page: 1,
    }));
  };

  // rowSpan 기본 2(상단 헤더 그룹용) — T/대여 성함·기한처럼 하단 서브헤더는 1로 넘겨받음
  const inventorySortTh = (
    label: string,
    sortKey: string,
    rowSpan: number = 2,
  ) =>
    sortEnabled ? (
      <SortableTh
        label={label}
        sortKey={sortKey}
        rowSpan={rowSpan}
        activeSortBy={searchParam.sortBy}
        activeSortDir={searchParam.sortDir}
        onSort={handleColumnSort}
      />
    ) : (
      <th rowSpan={rowSpan}>{label}</th>
    );

  const [selectedInventories, setSelectedInventories] = useState<
    InventoryElementType[]
  >([]);

  const form = useForm({
    defaultValues: {
      ...searchParam,
      manufacturerId: searchParam.manufacturerId ?? '',
      inventoryType: searchParam.inventoryType ?? '',
      inventoryStatusSale: searchParam.inventoryStatusSale ?? '',
      chargingType: searchParam.chargingType ?? '',
      productName: searchParam.productName ?? '',
    },
  });

  const canExcel = useAuthority('EXCEL');

  // API용으로 정규화 (oic/ip 고정, null 필드 정리)
  const apiSearchParam = toInventoryApiSearchParam(searchParam);
  const { data: inventoryMapApiData } = useGetInventory(apiSearchParam);
  const inventoryMap = inventoryMapApiData ?? defaultInventoryMap;

  // 가맹점 목록
  const { franchiseList, franchiseOptionList } = useGetFranchise();

  // 제조사 목록
  const { manufacturerOptionList } = useGetProductListManufacturer(
    true,
    '전체',
  );

  // 선택된 재고 상세정보(내역)
  const [clickedInventory, setClickedInventory] =
    useState<InventoryElementType>(defaultInventoryElement);

  // URL/searchParam 변경 시 폼 동기화 (뒤로가기 복원)
  useEffect(() => {
    form.reset({
      ...searchParam,
      manufacturerId: searchParam.manufacturerId ?? '',
      inventoryType: searchParam.inventoryType ?? '',
      inventoryStatusSale: searchParam.inventoryStatusSale ?? '',
      chargingType: searchParam.chargingType ?? '',
      productName: searchParam.productName ?? '',
    });
  }, [searchParam, form]);

  // 목록 행 클릭 시 재고 상세정보(내역) 세팅
  const clickRow = (data: InventoryElementType) => {
    setClickedInventory(data);
    handleModal({
      isOpen: true,
      type: '',
      modalSize: 'md',
      title: '재고 상세',
      className: 'my_modal',
      contents: <InventoryHistoryInner data={data} />,
      depth: modalDepth,
      closeAction: () => setClickedInventory(defaultInventoryElement),
    });
  };

  // 필터 센터가 헤더(내 센터) 목록에 있으면 헤더 atom 동기화 — 타센터면 동기화 안 함
  const syncHeaderIfMyCenter = (selectedId: number) => {
    if (layoutMode !== 'page') return;
    if (jwt?.role === '1') return;
    if (!selectedId || !myCenterIds.has(selectedId)) return;
    if (Number(headerFranchiseId) === selectedId) return;
    setHeaderFranchiseId(selectedId);
  };

  // searchParam 갱신 헬퍼 — 페이지면 querystring도 함께 갱신
  const applySearchParam = (next: SearchParamState) => {
    const withFlags = { ...next, oic: true, ip: true };
    if (syncToQueryString && searchParamsNavigation) {
      searchParamsNavigation('inventory/management', withFlags);
    }
    setSearchParam(withFlags as SearchParamState);
  };

  // 검색 callback
  const onSubmit: SubmitHandler<Record<string, unknown>> = (submitData) => {
    // select value는 string이므로 size는 Number 변환
    const parse = InventorySearchParamSchema.safeParse({
      ...submitData,
      size: Number(submitData.size),
    });

    if (parse.success) {
      // 검색 조건이 바뀌어 재조회될 때 기존 체크 선택은 초기화
      setSelectedInventories([]);
      // 검색 시점에도 내 센터면 헤더 동기화 (셀렉트 onChange와 동일 규칙)
      syncHeaderIfMyCenter(Number(parse.data.franchiseId));
      applySearchParam({
        franchiseId: parse.data.franchiseId,
        manufacturerId: parse.data.manufacturerId ?? 0,
        inventoryType: parse.data.inventoryType ?? '',
        inventoryStatusSale: parse.data.inventoryStatusSale ?? '',
        chargingType: parse.data.chargingType ?? '',
        productName: parse.data.productName ?? '',
        page: 1,
        size: parse.data.size,
        // 검색 시에도 현재 컬럼 정렬 유지 (서버 전체 정렬)
        sortBy: searchParam.sortBy ?? null,
        sortDir: searchParam.sortDir ?? null,
        oic: true,
        ip: true,
      });
      form.setValue('page', 1);
    }
  };

  // 재고관리 페이지: 셀렉트 변경 시 검색 버튼과 동일하게 URL·목록 갱신 (모달은 수동 검색)
  const submitSearchOnSelectChange =
    layoutMode === 'page'
      ? () => {
          queueMicrotask(() => {
            void form.handleSubmit(onSubmit)();
          });
        }
      : undefined;

  // size(줄 수) 변경 시에만 1페이지로 — 상품관리와 동일
  const prevSizeRef = useRef<number | null>(null);
  useEffect(() => {
    const currentSize = Number(form.watch('size'));
    if (!Number.isFinite(currentSize)) return;

    if (prevSizeRef.current === null) {
      prevSizeRef.current = currentSize;
      return;
    }

    if (prevSizeRef.current !== currentSize) {
      prevSizeRef.current = currentSize;
      setSearchParam((prev) => ({
        ...prev,
        size: currentSize,
        page: 1,
        oic: true,
        ip: true,
      }));
      form.setValue('page', 1);
    }
  }, [form, setSearchParam, form.watch('size')]);

  // 모달: prop 고정 동기화 / 페이지: 헤더·querystring·유효 센터 보정
  useEffect(() => {
    if (!franchiseList || franchiseList.length === 0) return;

    if (layoutMode === 'modal') {
      const nextFranchiseId = franchiseId ?? franchiseList.at(0)?.franchiseId;
      if (nextFranchiseId == null || nextFranchiseId === 0) return;
      if (Number(searchParam.franchiseId) === Number(nextFranchiseId)) return;

      form.setValue('franchiseId', nextFranchiseId);
      form.setValue('page', 1);
      setSearchParam((prev) => ({
        ...prev,
        franchiseId: nextFranchiseId,
        page: 1,
        oic: true,
        ip: true,
      }));
      return;
    }

    // page: 헤더 값 우선(본부 9999·0 제외), 목록에 있는 센터만 사용
    const HQ_ID = 9999;
    const resolvedHeaderId =
      headerFranchiseId != null &&
      headerFranchiseId !== 0 &&
      headerFranchiseId !== HQ_ID
        ? headerFranchiseId
        : null;
    const fallbackId = franchiseList.at(0)?.franchiseId;
    const headerInList =
      resolvedHeaderId != null &&
      franchiseList.some(
        (f: { franchiseId?: number | string }) =>
          Number(f.franchiseId) === Number(resolvedHeaderId),
      );
    const nextFranchiseId = headerInList ? resolvedHeaderId : fallbackId;
    if (nextFranchiseId == null || Number(nextFranchiseId) === 0) return;

    const currentFranchiseId = Number(searchParam.franchiseId);
    const hasValidFranchise =
      Number.isFinite(currentFranchiseId) && currentFranchiseId > 0;
    const isFirstSync = prevHeaderFranchiseIdRef.current === undefined;
    const headerChanged =
      !isFirstSync &&
      Number(prevHeaderFranchiseIdRef.current) !== Number(resolvedHeaderId);

    // querystring 초기 franchiseId=0(또는 URL 레이스로 0 복원) → 유효 센터로 보정
    if (!hasValidFranchise) {
      // 가맹점: 헤더(내 센터) 준비 전 목록 첫 센터로 튀지 않도록 대기
      if (jwt?.role !== '1' && resolvedHeaderId == null) return;

      if (isFirstSync) {
        prevHeaderFranchiseIdRef.current = resolvedHeaderId;
      }
      form.setValue('franchiseId', nextFranchiseId);
      setSearchParam((prev) => ({
        ...prev,
        franchiseId: Number(nextFranchiseId),
        oic: true,
        ip: true,
      }));
      return;
    }

    // 역할별 옵션 축소 후 URL에 없는 센터가 남아 있으면 유효 센터로 보정
    const currentInList = franchiseList.some(
      (f: { franchiseId?: number | string }) =>
        Number(f.franchiseId) === currentFranchiseId,
    );
    if (!currentInList) {
      if (isFirstSync) {
        prevHeaderFranchiseIdRef.current = resolvedHeaderId;
      }
      form.setValue('franchiseId', nextFranchiseId);
      form.setValue('page', 1);
      setSearchParam((prev) => ({
        ...prev,
        franchiseId: Number(nextFranchiseId),
        page: 1,
        oic: true,
        ip: true,
      }));
      return;
    }

    if (isFirstSync) {
      // URL에 옵션에 있는 franchiseId → 복원 유지 (직영 타센터 조회 포함)
      prevHeaderFranchiseIdRef.current = resolvedHeaderId;
      return;
    }

    // 이후에는 헤더가 실제로 바뀐 경우에만 필터 동기화 (타센터 조회 유지)
    prevHeaderFranchiseIdRef.current = resolvedHeaderId;
    if (!headerChanged || resolvedHeaderId == null) return;
    if (currentFranchiseId === Number(resolvedHeaderId)) return;

    form.setValue('franchiseId', resolvedHeaderId);
    form.setValue('page', 1);
    setSearchParam((prev) => ({
      ...prev,
      franchiseId: resolvedHeaderId,
      page: 1,
      oic: true,
      ip: true,
    }));
  }, [
    franchiseList,
    franchiseId,
    headerFranchiseId,
    layoutMode,
    searchParam.franchiseId,
    form,
    jwt?.role,
    setSearchParam,
  ]);

  // 가맹점 변경 시 선택된 재고 초기화
  useEffect(() => {
    setSelectedInventories([]);
  }, [searchParam.franchiseId]);

  // 내 센터: 헤더 셀렉트에 포함된 센터. 본부는 타센터 조회 개념 없음 → 항상 내 센터 취급
  const isHqUser = jwt?.role === '1';
  const filterFranchiseId = Number(searchParam.franchiseId);
  const myCentersReady = myFranchiseList !== undefined;
  const isViewingMyCenter =
    isHqUser ||
    !filterFranchiseId ||
    !myCentersReady ||
    myCenterIds.has(filterFranchiseId);
  // 가맹 내센터: 판매/T체험 + 재고이동(role 1·2) / 본부: 재고이동 / 타센터: 버튼·체크 없음
  const showRegisterButtons = !isHqUser && isViewingMyCenter;
  const canTransferByRole = jwt?.role === '1' || jwt?.role === '2';
  const showTransferButton = canTransferByRole && isViewingMyCenter;
  const showRowSelection = isViewingMyCenter;

  // 목록 행 선택 시 선택된 재고 추가/제거
  const toggleRow = (row: InventoryElementType, checked: boolean) => {
    const id = row.inventoryId;
    if (id == null) return;
    setSelectedInventories((prev) => {
      if (checked) {
        if (prev.some((p) => p.inventoryId === id)) return prev;
        return [...prev, row];
      }
      return prev.filter((p) => p.inventoryId !== id);
    });
  };

  // 목록 행 선택 여부 확인
  const isRowSelected = (id: number | null | undefined) =>
    id != null && selectedInventories.some((p) => p.inventoryId === id);

  // 현재 페이지 전체 선택 여부 확인
  const pageRows = inventoryMap.data;
  const pageInventoryIds = pageRows
    .map((r) => r.inventoryId)
    .filter((id): id is number => id != null);
  const allPageSelected =
    pageInventoryIds.length > 0 &&
    pageInventoryIds.every((pid) =>
      selectedInventories.some((s) => s.inventoryId === pid),
    );

  // 현재 페이지 전체 선택 시 선택된 재고 추가/제거
  const toggleAllOnPage = (checked: boolean) => {
    if (checked) {
      setSelectedInventories((prev) => {
        const next = [...prev];
        for (const row of pageRows) {
          if (row.inventoryId == null) continue;
          if (!next.some((p) => p.inventoryId === row.inventoryId)) {
            next.push(row);
          }
        }
        return next;
      });
    } else {
      const drop = new Set(pageInventoryIds);
      setSelectedInventories((prev) =>
        prev.filter((p) => p.inventoryId == null || !drop.has(p.inventoryId)),
      );
    }
  };

  // 판매·T체험 등록 진입 전 검증 메시지 확인 후 등록 진입
  const openRegisterFlow = (mode: 'sale' | 'experience') => {
    if (selectedInventories.length === 0) {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: '재고를 선택해주세요.',
        depth: modalDepth,
      });
      return;
    }
    // 센터(가맹점) 선택 여부 확인
    if (!searchParam.franchiseId || searchParam.franchiseId === 0) {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: '센터를 선택한 뒤 다시 시도해주세요.',
        depth: modalDepth,
      });
      return;
    }

    // 검증 메시지 확인
    const validationMessage = getInventoryRegisterValidationMessage(
      selectedInventories,
      mode,
    );
    // 검증 메시지 있으면 모달 오픈
    if (validationMessage) {
      handleModal({
        isOpen: true,
        type: 'alert',
        depth: modalDepth,
        contents: validationMessage,
      });
      return;
    }

    // 판매·T체험 등록 진입 모달 오픈
    handleModal({
      isOpen: true,
      noHeader: true,
      type: '',
      className: 'my_modal',
      modalSize: 'md',
      depth: modalDepth,
      contents: (
        <ScheduleCustomerSearch
          franchiseId={searchParam.franchiseId}
          onConfirmCustomer={(c) => {
            setInventoryRegisterIntent({
              mode,
              items: selectedInventories,
            });
            const base = process.env.PUBLIC_URL ?? '';
            const btn = mode === 'sale' ? '3' : '5';
            navigate(
              `${base}/customer/management/${c.customerId}?btn=${btn}&tab=0&search=0&customerId=${String(c.customerId)}`,
            );
          }}
          modalResetDepth={modalDepth}
          footerButtonLabel="선택"
        />
      ),
    });
  };

  // 재고 이동: 선택 검증 후 목적지 센터 모달
  const openTransferFlow = () => {
    if (selectedInventories.length === 0) {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: '재고를 선택해주세요.',
        depth: modalDepth,
      });
      return;
    }
    if (!searchParam.franchiseId || searchParam.franchiseId === 0) {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: '센터를 선택한 뒤 다시 시도해주세요.',
        depth: modalDepth,
      });
      return;
    }
    const inventoryIds = selectedInventories
      .map((item) => item.inventoryId)
      .filter((id): id is number => id != null);
    if (inventoryIds.length === 0) {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: '이동할 재고를 선택해주세요.',
        depth: modalDepth,
      });
      return;
    }

    handleModal({
      isOpen: true,
      type: '',
      title: '재고 이동',
      className: 'my_modal',
      modalSize: 'md',
      depth: modalDepth,
      contents: (
        <InventoryTransferModalInner
          inventoryIds={inventoryIds}
          fromFranchiseId={Number(searchParam.franchiseId)}
          modalDepth={modalDepth}
          onTransferred={() => setSelectedInventories([])}
        />
      ),
    });
  };

  // 상품조회 Filter와 동일: frm_row 가로 배치, 2행
  const filterForm = (
    <form
      className={
        layoutMode === 'page' ? 'filter_wrap' : 'filter_wrap filter_modal'
      }
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <div className="row">
        <div className="col-12">
          <div className="frm_row">
            <label htmlFor="" className="form-label frm_label">
              센터명
            </label>
            <InputSelectUc
              control={form.control}
              name={'franchiseId'}
              className={'w-200px'}
              // 페이지: 타센터 조회 가능 / 모달: prop이 있으면 고정
              disabled={layoutMode === 'modal' && !!franchiseId}
              // 센터 변경 시 내 센터면 헤더 동기화 + 검색 버튼과 동일하게 1페이지부터 재조회
              onChange={() => {
                const selectedId = Number(form.getValues('franchiseId'));
                syncHeaderIfMyCenter(selectedId);
                queueMicrotask(() => {
                  void form.handleSubmit(onSubmit)();
                });
              }}
            >
              {franchiseOptionList.map((item: any) => item)}
            </InputSelectUc>
            <span className="form-label frm_label ms-20px mb-0 align-self-center">
              제조사
            </span>
            <InputSelectUc
              control={form.control}
              name={'manufacturerId'}
              className={'w-200px ms-5px'}
              onChange={submitSearchOnSelectChange}
            >
              {manufacturerOptionList.map((item: any) => item)}
            </InputSelectUc>
            <span className="form-label frm_label ms-20px mb-0 align-self-center">
              재고 구분
            </span>
            <InputSelectUc
              control={form.control}
              name={'inventoryType'}
              className={'w-150px ms-5px'}
              onChange={submitSearchOnSelectChange}
            >
              <option value={''}>전체</option>
              <option value={'1'}>일반</option>
              <option value={'2'}>T 전용</option>
              <option value={'3'}>상담용</option>
              <option value={'4'}>대여용</option>
            </InputSelectUc>
            <span className="form-label frm_label ms-20px mb-0 align-self-center">
              판매 상태
            </span>
            <InputSelectUc
              control={form.control}
              name={'inventoryStatusSale'}
              className={'w-150px ms-5px'}
              onChange={submitSearchOnSelectChange}
            >
              {/* ip=true 목록 whitelist(1,2,4,6,7)와 동일 */}
              <option value={''}>전체</option>
              <option value={'1'}>판매 가능</option>
              <option value={'2'}>판매 대기</option>
              <option value={'4'}>반품 대기</option>
              <option value={'6'}>체험 대기</option>
              <option value={'7'}>체험 중</option>
            </InputSelectUc>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col-md-10 col-12">
          <div className="frm_row">
            <label htmlFor="" className="form-label frm_label">
              검색어
            </label>
            <InputTextUc
              control={form.control}
              name={'productName'}
              className={'w-200px'}
              placeholder="제품명/형태/S.No"
            />
            <span className="form-label frm_label ms-20px mb-0 align-self-center">
              보청기 구분
            </span>
            <InputSelectUc
              className={'w-150px ms-5px'}
              control={form.control}
              name={'chargingType'}
              onChange={submitSearchOnSelectChange}
            >
              <option value="">전체</option>
              <option value="CH">충전형</option>
              <option value="BA">배터리형</option>
            </InputSelectUc>
          </div>
        </div>
        <div className="col-md-2 col-12">
          <div className="frm_row d-flex justify-content-end">
            <button className="btn btn-success color-2 btn_sm w-80px ms-20px">
              <img
                src={process.env.PUBLIC_URL + '/assets/icons/icon_search.svg'}
                alt=""
              />
              검색
            </button>
          </div>
        </div>
      </div>
    </form>
  );

  const listBody = (
    <>
      <div className="flex-center-between my-15px">
        <div className="table_stats m-0">
          검색 결과 <span>{inventoryMap.total}</span>건
        </div>
        {/* 페이지당 행 수 — 상품관리와 동일 옵션 */}
        <InputSelectUc className="w-100px" control={form.control} name={'size'}>
          <option value="10">10줄</option>
          <option value="30">30줄</option>
          <option value="50">50줄</option>
          <option value="100">100줄</option>
        </InputSelectUc>
      </div>

      <div className="table_scroll mb-20px">
        <table className="table table-bordered my_table">
          <colgroup>
            {showRowSelection && <col style={{ width: '48px' }} />}
            <col style={{ width: '120px' }} />
            <col style={{ width: '' }} />
            <col style={{ width: '60px' }} />
            <col style={{ width: '60px' }} />
            <col style={{ width: '80px' }} />
            <col style={{ width: '130px' }} />
            <col style={{ width: '60px' }} />
            <col style={{ width: '80px' }} />
            <col style={{ width: '90px' }} />
            <col style={{ width: '100px' }} />
            <col style={{ width: '120px' }} />
          </colgroup>
          <thead>
            <tr>
              {showRowSelection && (
                <th rowSpan={2} className="text-center align-middle p-1">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    checked={allPageSelected}
                    onChange={(e) => toggleAllOnPage(e.target.checked)}
                    title="현재 페이지 전체 선택"
                    disabled={pageInventoryIds.length === 0}
                  />
                </th>
              )}
              {inventorySortTh('제조사', 'manufacturerName')}
              {inventorySortTh('제품명', 'productName')}
              {inventorySortTh('형태', 'hearingAidTypeName')}
              {inventorySortTh('R/배터리', 'battery')}
              {inventorySortTh('색상', 'color')}
              {inventorySortTh('S.No', 'serialNumber')}
              {inventorySortTh('구분', 'inventoryType')}
              {inventorySortTh('판매 상태', 'inventoryStatusSale')}
              {inventorySortTh('반품 D-Day', 'returnDday')}
              <th colSpan={2}>T 및 대여</th>
            </tr>
            <tr>
              {inventorySortTh('성함', 'customerName', 1)}
              {inventorySortTh('기한', 'dueTo', 1)}
            </tr>
          </thead>
          <tbody>
            {inventoryMap.data.length === 0 ? (
              <EmptyTr colSpan={showRowSelection ? 12 : 11} />
            ) : (
              inventoryMap.data.map((item, idx) => (
                <tr
                  key={`${item.inventoryId ?? 'row'}-${idx}`}
                  className={`pointer ${clickedInventory.inventoryId === item.inventoryId ? 'grey' : ''}`}
                  onClick={() => clickRow(item)}
                >
                  {showRowSelection && (
                    <td
                      className="text-center"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <input
                        type="checkbox"
                        className="form-check-input"
                        checked={isRowSelected(item.inventoryId)}
                        disabled={item.inventoryId == null}
                        onChange={(e) => toggleRow(item, e.target.checked)}
                      />
                    </td>
                  )}
                  <td className="text-center">{item.manufacturerName}</td>
                  <td>{item.productName}</td>
                  <td className="text-center">{item.hearingAidTypeName}</td>
                  <td className="text-center">{item.hearingAidBattery}</td>
                  <td className="text-center">{item.color}</td>
                  <td className="text-center">{item.serialNumber}</td>
                  <td className="text-center">
                    {item.inventoryType == '1'
                      ? '일반'
                      : item.inventoryType == '2'
                        ? 'T 전용'
                        : item.inventoryType == '3'
                          ? '상담용'
                          : item.inventoryType == '4'
                            ? '대여용'
                            : ''}
                  </td>
                  <td className="text-center">
                    {item.inventoryStatusSaleName}
                  </td>
                  <td className="text-center">
                    <ReturnDdayBadge returnDday={item.returnDday} />
                  </td>
                  <td className="text-center">
                    {item.customerAlias || (item.customerName ?? '-')}
                  </td>
                  <td className="text-center">{item.dueTo ?? '-'}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="row mt-20px align-items-center">
        <div className="col-2">
          {/* 가맹 타센터 조회 시 엑셀 숨김 */}
          {isViewingMyCenter && canExcel && (
            <ExcelButton
              type="I"
              payload={apiSearchParam}
              disable={inventoryMap.data.length === 0}
            />
          )}
        </div>
        <div className="col-8">
          <PaginationSub
            totalCount={inventoryMap.total}
            currentPage={Number(searchParam.page) || 1}
            onChangeCallback={(i) => {
              setSearchParam((prev) => ({
                ...prev,
                page: i,
                oic: true,
                ip: true,
              }));
              form.setValue('page', i);
            }}
            limit={Number(searchParam.size) || 10}
          />
        </div>
        <div className="col-2 d-flex flex-nowrap justify-content-end gap-1 align-items-center">
          {showRegisterButtons && (
            <>
              <button
                type="button"
                className="btn btn-light color-3 btn_md text-nowrap"
                onClick={() => openRegisterFlow('sale')}
              >
                판매등록
              </button>
              <button
                type="button"
                className="btn btn-light color-3 btn_md text-nowrap"
                onClick={() => openRegisterFlow('experience')}
              >
                T체험등록
              </button>
            </>
          )}
          {/* role 1·2 + 내 센터일 때만 재고 이동 */}
          {showTransferButton && (
            <button
              type="button"
              className="btn btn-light color-3 btn_md text-nowrap"
              onClick={openTransferFlow}
            >
              재고 이동
            </button>
          )}
        </div>
      </div>
    </>
  );

  // 상품조회와 동일: page_title(페이지) + filter_wrap + card.mycard
  if (layoutMode === 'page') {
    return (
      <>
        {filterForm}
        <div className="card mycard">
          <div className="card-body">
            <h3 className="card_heading mb-20px">재고 목록</h3>
            {listBody}
          </div>
        </div>
      </>
    );
  }

  return (
    <Modal.Body>
      {filterForm}
      <div className="divider_modal" />
      {listBody}
    </Modal.Body>
  );
}

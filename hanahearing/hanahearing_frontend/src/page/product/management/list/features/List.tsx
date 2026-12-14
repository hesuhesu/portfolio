import { PaginationMain } from '../../../../../common/component/pagination/PaginationMain';
import PaginationSub from '../../../../../common/component/pagination/PaginationSub';
import {
  ProductManagementListElementType,
  ProductManagementListMapType,
  ProductManagementListSearchParamType,
} from '../../interface/list';
import EmptyTr from '../../../../../common/component/EmptyTr';
import useCheckboxHandler from '../../../../../common/hooks/useCheckboxHandler';
import DisplayNumber from '../../../../../common/component/fields/number/DisplayNumber';
import useGoToNavigation from '../../../../../common/hooks/useGoNavigation';
import { useModal } from '../../../../../common/hooks/useModal';
import { usePutProductListDisable } from '../hooks/usePutProductListDisable';
import { useSearchParams } from 'react-router-dom';
import { useAtomValue } from 'jotai/index';
import {
  franchiseCodeAtom,
  franchiseIdAtom,
  jwtInfo,
} from '../../../../../common/state';
import React, { Dispatch, SetStateAction } from 'react';
import SortableTh from '../../../../../common/component/table/SortableTh';
import { cycleListSortDir } from '../../../../../common/utils/listSort';
import useGetProductListExcel from '../hooks/useGetProductListExcel';
import InputSelectUc from '../../../../../common/component/fields/select/InputSelectUc';
import { useFormContext } from 'react-hook-form';
import { useAuthority } from '../../../../../common/hooks/useAuthority';
import { isWithinPromotionPeriod } from '../../utils/isWithinPromotionPeriod';
import { ProductMarginPercents } from '../../utils/productMarginDisplay';

type CatalogProductRow = NonNullable<
  ProductManagementListElementType['productData']
>;

/** 목록 API: promotion / manufacturerPromotion (Jackson is* → camelCase) */
function isFranchisePromotionOn(pd: CatalogProductRow): boolean {
  return Boolean(pd.promotion ?? (pd as { isPromotion?: boolean }).isPromotion);
}

function isManufacturerPromotionOn(pd: CatalogProductRow): boolean {
  return Boolean(
    pd.manufacturerPromotion ??
      (pd as { isManufacturerPromotion?: boolean }).isManufacturerPromotion,
  );
}

/** JSX 헤더 라벨은 switch 매칭용 columnKey 사용 */
function productListColumnKey(header: {
  label: React.ReactNode;
  columnKey?: string;
  sortKey?: string;
}): string {
  return (
    header.columnKey ?? (typeof header.label === 'string' ? header.label : '')
  );
}

/** 프로모션·제조사 프로모션 진행 상태 pill (동일 UI) */
function renderPromotionStatusCell(
  active: boolean,
  cellKey: string,
): React.ReactNode {
  return (
    <td key={cellKey} className="text-center">
      {active ? (
        <span className="pill_status color-4">진행중</span>
      ) : (
        <span className="pill_status color-2">일반</span>
      )}
    </td>
  );
}

interface Props {
  productListMap: ProductManagementListMapType;
  searchParam: ProductManagementListSearchParamType;
  /** 모달 등 URL 없이 목록만 쓸 때: PaginationSub + 부모 state로 페이지 변경 */
  listMode?: 'page' | 'modal';
  onPageChange?: (page: number) => void;
  /** 모달: 선택 품목을 입고 품목으로 넘길 때 */
  onModalRegisterProducts?: (products: CatalogProductRow[]) => void;
  /** 모달: 상품명|H본부가|S지점가|S 프로모션 순으로 가격 컬럼 표시 (일괄적용 등록 등) */
  showModalPriceColumns?: boolean;
  setSearchParam?: Dispatch<
    SetStateAction<ProductManagementListSearchParamType>
  >;
}

export default function List({
  productListMap,
  searchParam,
  listMode = 'page',
  onPageChange,
  onModalRegisterProducts,
  showModalPriceColumns = false,
  setSearchParam,
}: Props) {
  const jwt = useAtomValue(jwtInfo);
  const franchiseId = useAtomValue(franchiseIdAtom);
  const franchiseCode = useAtomValue(franchiseCodeAtom);

  const [urlSearchParams] = useSearchParams();
  const pageNo =
    listMode === 'modal'
      ? Number(searchParam.page) || 1
      : Number(urlSearchParams.get('page')) ||
        Number(urlSearchParams.get('pageNo')) ||
        1;
  const productList = productListMap.items ?? [];
  const totalCount = productListMap.total ?? 0;

  const { setValue, control, handleSubmit, watch } =
    useFormContext<ProductManagementListSearchParamType>();
  const { goToNavigation } = useGoToNavigation();
  const {
    checkedItems,
    isAllCheck,
    isCheck,
    isNoneCheck,
    clickAllCheck,
    clickCheck,
    reset,
  } = useCheckboxHandler(
    (productList ?? []).map((el) => el.productData),
    'productId',
  );
  const { handleModal } = useModal();
  const { mutate: mutatePutProductListDisable } =
    usePutProductListDisable(reset);

  const openInApp = (path: string) => {
    const base = (process.env.PUBLIC_URL || '').replace(/\/$/, '');
    const url = `${base}/${path}`.replace(/\/+/g, '/');
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const clickRow = (i: number | null) => {
    if (!i) return;
    if (listMode === 'modal') {
      openInApp(`product/management/${i}`);
    } else {
      goToNavigation(
        `product/management/${i}${window.location.search}`,
        { returnSearch: window.location.search },
        false,
      );
    }
  };

  const { downloadFile } = useGetProductListExcel({
    ...watch(),
    franchiseId: jwt?.role === '1' ? '9999' : String(franchiseId),
  });
  const btnExcelDownload = () => {
    downloadFile();
  };

  const handleColumnSort = (sortKey: string) => {
    if (!setSearchParam) return;
    const next = cycleListSortDir(
      searchParam.sortBy,
      searchParam.sortDir,
      sortKey,
    );
    setSearchParam((prev) => ({
      ...prev,
      sortBy: next.sortBy,
      sortDir: next.sortDir,
      page: 1,
    }));
  };

  const btnCreate = () => {
    goToNavigation('product/management/create', {}, false);
  };

  const btnModalRegisterToIncoming = () => {
    if (isNoneCheck) {
      handleModal({
        isOpen: true,
        type: 'alert',
        title: '알림',
        contents: '품목을 선택해 주세요.',
      });
      return;
    }
    const rows = checkedItems.filter(
      (p): p is CatalogProductRow => p.productId != null,
    );
    if (rows.length === 0) {
      handleModal({
        isOpen: true,
        type: 'alert',
        title: '알림',
        contents: '품목을 선택해 주세요.',
      });
      return;
    }
    onModalRegisterProducts?.(rows);
    reset();
  };

  const btnDelete = () => {
    handleModal(
      isNoneCheck
        ? {
            isOpen: true,
            type: 'alert',
            contents: '선택된 항목이 없습니다.',
          }
        : {
            isOpen: true,
            type: 'warning',
            contents: '삭제하시겠습니까?',
            callback: () => {
              const list = checkedItems
                .filter((el) => !!el.productId)
                .map((el) => el.productId) as number[];

              mutatePutProductListDisable(list);
            },
          },
    );
  };

  /** 입고 등록 등 모달: 가격·프로모션가 제외 (열 수 축소) */
  const PRODUCT_LIST_HEADERS_MODAL = [
    { label: '선택', width: '44px', visible: true },
    { label: 'No.', width: '48px', visible: true },
    { label: '분류', width: '80px', visible: true },
    { label: '제조사', width: '96px', visible: true },
    { label: '플랫폼', width: '140px', visible: true },
    { label: '상품명', width: '1fr', visible: true },
    // 일괄적용 등록 등: 상품명 다음에 H본부가·S지점가
    { label: 'H본부가', width: '100px', visible: showModalPriceColumns },
    { label: 'S지점가', width: '100px', visible: showModalPriceColumns },
    { label: 'S 프로모션', width: '88px', visible: true },
    { label: '단종', width: '72px', visible: true },
  ];

  /**
   * 상품 목록 컬럼 추가 시 RenderHeader, RenderBody 수정
   *
   * 가격 관련 컬럼
   * 본부 계정은 전부 보여야 함(jwt?.role === '1')
   * 가맹점 계정은 현재 선택한 가맹점의 가격만 보여야 함(franchiseCode === 'any code')
   * 직원 계정은 가격이 보이지 않아야 함
   * RenderHeader와 RenderBody에 컬럼 추가 및 조건 처리
   * 추가적으로 RenderHeader의 promotionPrice관련 로직 속 franchiseKey 추가
   */
  const PRODUCT_LIST_HEADERS = [
    { label: 'No.', width: '50px', visible: true },
    { label: '분류', width: '80px', visible: true, sortKey: 'categoryName' },
    {
      label: '제조사',
      width: '100px',
      visible: true,
      sortKey: 'manufacturerName',
    },
    { label: '플랫폼', width: '160px', visible: true, sortKey: 'platformName' },
    { label: '상품명', width: '200px', visible: true, sortKey: 'productName' },
    {
      label: 'H본부가',
      width: '100px',
      visible: jwt?.role === '1',
      sortKey: 'hqPrice',
    },
    {
      label: 'G지점가',
      width: '100px',
      visible: jwt?.role === '1',
      sortKey: 'franchisePrice',
    },
    {
      label: 'S지점가',
      width: '100px',
      visible: jwt?.role === '1',
      sortKey: 'newFranchisePrice',
    },
    {
      label: '메디치지점가',
      width: '100px',
      visible: jwt?.role === '1',
      sortKey: 'specialPrice1',
    },
    {
      label: 'SP2지점가',
      width: '100px',
      visible: jwt?.role === '1',
      sortKey: 'specialPrice2',
    },
    {
      label: 'PH지점가',
      width: '100px',
      visible: jwt?.role === '1',
      sortKey: 'phPrice',
    },
    {
      label: '가격',
      width: '100px',
      visible: jwt?.role === '2',
      sortKey: 'franchisePrice',
    },
    // H 프로모션 → S 프로모션 순
    {
      columnKey: '제조사 프로모션가',
      label: (
        <>
          H
          <br />
          프로모션가
        </>
      ),
      width: '115px',
      visible:
        (jwt?.role === '1' || jwt?.role === '2') &&
        (franchiseCode === 'H' ||
          franchiseCode === 'HH' ||
          franchiseCode === ''),
      sortKey: 'manufacturerPromotionPrice',
    },
    {
      columnKey: '제조사 프로모션',
      label: (
        <>
          H
          <br />
          프로모션
        </>
      ),
      width: '115px',
      visible:
        franchiseCode === 'H' || franchiseCode === 'HH' || franchiseCode === '',
      sortKey: 'isManufacturerPromotion',
    },
    {
      label: 'S 프로모션가',
      width: '100px',
      visible: jwt?.role === '1' || jwt?.role === '2',
      sortKey: 'promotionPrice',
    },
    {
      label: 'S 프로모션',
      width: '100px',
      visible: true,
      sortKey: 'isPromotion',
    },
    { label: '단종', width: '100px', visible: true, sortKey: 'available' },
  ];

  const productListHeaders =
    listMode === 'modal' ? PRODUCT_LIST_HEADERS_MODAL : PRODUCT_LIST_HEADERS;

  const RenderHeader = () => {
    const list = productListHeaders.filter((i) => i.visible);

    return (
      <>
        <colgroup>
          {list.map((item) => (
            <col
              key={productListColumnKey(item)}
              style={
                item.width === '1fr'
                  ? { minWidth: '160px' }
                  : { width: item.width }
              }
            />
          ))}
        </colgroup>
        <thead>
          <tr>
            {list.map((item) => (
              <th key={productListColumnKey(item)}>
                {listMode === 'modal' && item.label === '선택' ? (
                  <input
                    type="checkbox"
                    className="form-check-input"
                    checked={isAllCheck}
                    onChange={() => clickAllCheck()}
                    aria-label="전체 선택"
                  />
                ) : item.sortKey && setSearchParam && listMode === 'page' ? (
                  /* contentOnly: 바깥 th의 my_table Medium/#222 CSS 유지, 중첩 th 금지 */
                  <SortableTh
                    contentOnly
                    label={item.label}
                    sortKey={item.sortKey}
                    titleText={
                      item.columnKey ??
                      (typeof item.label === 'string'
                        ? item.label
                        : item.sortKey)
                    }
                    activeSortBy={searchParam.sortBy}
                    activeSortDir={searchParam.sortDir}
                    onSort={handleColumnSort}
                  />
                ) : (
                  item.label
                )}
              </th>
            ))}
          </tr>
        </thead>
      </>
    );
  };

  const RenderBody = () => {
    const list = productListHeaders.filter((i) => i.visible);

    return (
      <tbody>
        {productList.length === 0 ? (
          <EmptyTr colSpan={list.length} />
        ) : (
          productList.map((el, idx) => (
            <tr
              key={el.productData.productId ?? `row-${idx}`}
              className={`pointer ${isCheck(el.productData) ? 'grey' : ''}`}
              onClick={() => {
                if (listMode === 'modal') {
                  clickCheck(el.productData);
                  return;
                }
                clickRow(el.productData.productId);
              }}
            >
              {list.map((header) => {
                if (listMode === 'modal' && header.label === '선택') {
                  return (
                    <td
                      key="pick"
                      className="text-center"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <input
                        className="form-check-input"
                        type="checkbox"
                        checked={isCheck(el.productData)}
                        onChange={() => clickCheck(el.productData)}
                      />
                    </td>
                  );
                }
                // 체크박스 처리 (모달에서는 순번만 표시)
                if (
                  header.label === 'No.' &&
                  jwt?.role === '1' &&
                  listMode !== 'modal'
                ) {
                  return (
                    <td
                      key="checkbox"
                      className="text-center"
                      onClick={(e) => {
                        e.stopPropagation();
                        clickCheck(el.productData);
                      }}
                    >
                      <input
                        className="form-check-input"
                        type="checkbox"
                        checked={isCheck(el.productData)}
                      />
                    </td>
                  );
                }

                // No. 컬럼 처리 (순번)
                if (header.label === 'No.') {
                  return (
                    <td key="no" className="text-center">
                      {totalCount -
                        (pageNo - 1) * Number(watch('size') ?? 10) -
                        idx}
                    </td>
                  );
                }

                // 일반 텍스트 컬럼 (JSX 헤더는 columnKey로 분기)
                switch (productListColumnKey(header)) {
                  case '분류':
                    return (
                      <td key="category" className="text-center">
                        {el.productData.categoryName}
                      </td>
                    );
                  case '제조사':
                    return (
                      <td key="manufacturer" className="text-center">
                        {el.productData.manufacturerName}
                      </td>
                    );
                  case '플랫폼':
                    return (
                      <td
                        key="platform"
                        className={`text-center ${el.productData.canSubsidy ? 'text-primary' : ''}`}
                        title={
                          el.productData.canSubsidy ? '보조금 지원 대상' : ''
                        }
                      >
                        {el.productData.platformName}
                      </td>
                    );
                  case '상품명':
                    return <td key="name">{el.productData.productName}</td>;
                  case 'H본부가':
                    return (
                      <RenderPrice
                        key="hqPrice"
                        data={el.productData}
                        keyName="hqPrice"
                      />
                    );
                  case 'G지점가':
                    return (
                      <RenderPrice
                        key="franchisePrice"
                        data={el.productData}
                        keyName="franchisePrice"
                      />
                    );
                  case 'S지점가':
                    return (
                      <RenderPrice
                        key="newFranchisePrice"
                        data={el.productData}
                        keyName="newFranchisePrice"
                      />
                    );
                  case '메디치지점가':
                    return (
                      <RenderPrice
                        key="specialPrice1"
                        data={el.productData}
                        keyName="specialPrice1"
                      />
                    );
                  case 'SP2지점가':
                    return (
                      <RenderPrice
                        key="specialPrice2"
                        data={el.productData}
                        keyName="specialPrice2"
                      />
                    );
                  case 'PH지점가':
                    return (
                      <RenderPrice
                        key="phPrice"
                        data={el.productData}
                        keyName="phPrice"
                      />
                    );
                  case '가격':
                    return (
                      <RenderPrice
                        key="price"
                        data={el.productData}
                        keyName="price"
                      />
                    );
                  case 'S 프로모션가':
                    return isFranchisePromotionOn(el.productData) ? (
                      <RenderPrice
                        key="promotionPrice"
                        data={el.productData}
                        keyName="promotionPrice"
                      />
                    ) : (
                      <td key="promotionPrice"></td>
                    );
                  case 'S 프로모션': {
                    const pd = el.productData;
                    return renderPromotionStatusCell(
                      isFranchisePromotionOn(pd) &&
                        isWithinPromotionPeriod(
                          pd.promotionStartDate,
                          pd.promotionEndDate,
                        ),
                      'promotionStatus',
                    );
                  }
                  case '제조사 프로모션가':
                    return isManufacturerPromotionOn(el.productData) ? (
                      <RenderPrice
                        key="manufacturerPromotionPrice"
                        data={el.productData}
                        keyName="manufacturerPromotionPrice"
                      />
                    ) : (
                      <td key="manufacturerPromotionPrice"></td>
                    );
                  case '제조사 프로모션': {
                    const pd = el.productData;
                    return renderPromotionStatusCell(
                      isManufacturerPromotionOn(pd) &&
                        isWithinPromotionPeriod(
                          pd.manufacturerPromotionStartDate,
                          pd.manufacturerPromotionEndDate,
                        ),
                      'manufacturerPromotionStatus',
                    );
                  }
                  case '단종':
                    return (
                      <td key="available" className="text-center">
                        {el.productData.available ? (
                          <span className="pill_status color-4">판매중</span>
                        ) : (
                          <span className="pill_status color-3">단종</span>
                        )}
                      </td>
                    );
                  default:
                    return <td key={productListColumnKey(header)}></td>;
                }
              })}
            </tr>
          ))
        )}
      </tbody>
    );
  };

  // 상품 목록 데이터 행 가격 종류 td 렌더링
  const RenderPrice = ({ keyName, data }: { keyName: string; data: any }) => {
    // 제조사 프로모션가: 제조사 매입 단가만 표시(본부 마진율 % 없음)
    if (keyName === 'manufacturerPromotionPrice') {
      return (
        <td className="text-end">
          <DisplayNumber value={data?.[keyName]} />
        </td>
      );
    }

    // 프로모션가: 본부=API 마진율, 가맹=지점가 대비 할인율
    if (keyName === 'promotionPrice') {
      const franchiseKey =
        franchiseCode === 'H' || franchiseCode === 'HH'
          ? 'hqPrice'
          : franchiseCode === 'G'
            ? 'franchisePrice'
            : franchiseCode === 'S'
              ? 'newFranchisePrice'
              : franchiseCode === 'SP1'
                ? 'specialPrice1'
                : franchiseCode === 'SP2'
                  ? 'specialPrice2'
                  : franchiseCode === 'PH'
                    ? 'phPrice'
                    : '';

      const promotionValue = data?.[keyName];
      const promotionNumberValue = Number(promotionValue);
      const promotionPriceMargin = data?.promotionPriceMargin;
      const promotionPricePromotionCostMargin =
        data?.promotionPricePromotionCostMargin;

      const franchiseValue = data?.[franchiseKey];
      const franchiseNumberValue = Number(franchiseValue);

      const saleRate =
        promotionValue === 0
          ? 100
          : ((franchiseNumberValue - promotionNumberValue) /
              franchiseNumberValue) *
            100;

      return (
        <td className="text-end">
          <DisplayNumber value={promotionValue} />
          {jwt?.role === '1' && (
            <ProductMarginPercents
              costMargin={promotionPriceMargin}
              promotionCostMargin={promotionPricePromotionCostMargin}
            />
          )}
          {jwt?.role === '2' &&
            promotionValue &&
            franchiseValue &&
            franchiseValue !== 0 && (
              <>
                (
                <DisplayNumber
                  className={
                    saleRate > 0
                      ? 'text-primary'
                      : saleRate < 0
                        ? 'text-danger'
                        : 'text-secondary'
                  }
                  value={saleRate}
                  suffix={'%'}
                  decimalScale={0}
                />
                )
              </>
            )}
        </td>
      );
    }
    // 그 외 가격 및 마진액
    else {
      const franchiseKey =
        franchiseCode === 'H' || franchiseCode === 'HH'
          ? 'hqPrice'
          : franchiseCode === 'G'
            ? 'franchisePrice'
            : franchiseCode === 'S'
              ? 'newFranchisePrice'
              : franchiseCode === 'SP1'
                ? 'specialPrice1'
                : franchiseCode === 'SP2'
                  ? 'specialPrice2'
                  : franchiseCode === 'PH'
                    ? 'phPrice'
                    : '';

      const priceKey = keyName === 'price' ? franchiseKey : keyName;
      const value = data?.[priceKey];
      const marginValue = data?.[`${priceKey}Margin`];
      const promotionCostMargin = data?.[`${priceKey}PromotionCostMargin`];

      return (
        <td className="text-end">
          <DisplayNumber value={value} />
          {jwt?.role === '1' &&
            data.categoryName !== '수리' &&
            data.categoryName !== '이어몰드' && (
              <ProductMarginPercents
                costMargin={marginValue}
                promotionCostMargin={promotionCostMargin}
              />
            )}
        </td>
      );
    }
  };

  const listMain = (
    <>
      {listMode !== 'modal' && (
        <h3 className="card_heading mb-20px">상품 목록</h3>
      )}
      <div
        className={
          listMode === 'modal'
            ? 'flex-center-between mb-15px mt-0'
            : 'flex-center-between my-15px'
        }
      >
        <div className="table_stats m-0">
          검색 결과 <span>{totalCount}</span>건
        </div>
        <InputSelectUc className="w-100px" control={control} name={'size'}>
          <option value="10">10줄</option>
          <option value="30">30줄</option>
          <option value="50">50줄</option>
          <option value="100">100줄</option>
        </InputSelectUc>
      </div>

      {/* 상품 목록 */}
      <div className="table_scroll mb-20px">
        <table className="table table-bordered my_table">
          <RenderHeader />
          <RenderBody />
        </table>
      </div>

      <div className="row mt-20px">
        <div className="col-2">
          {listMode !== 'modal' && useAuthority('EXCEL') && (
            <button
              className="btn btn-light color-3 w-120px btn_md"
              onClick={btnExcelDownload}
            >
              <img
                src={process.env.PUBLIC_URL + '/assets/icons/ico_download.svg'}
                alt=""
                className="me-5px"
              />
              엑셀 다운로드
            </button>
          )}
        </div>
        <div className="col-8">
          {listMode === 'modal' ? (
            <PaginationSub
              totalCount={totalCount}
              currentPage={pageNo}
              onChangeCallback={(p) => onPageChange?.(p)}
              limit={Number(watch('size')) || 10}
            />
          ) : (
            <PaginationMain totalCount={totalCount} limit={watch('size')} />
          )}
        </div>
        <div className="col-2 d-flex align-items-center justify-content-end">
          {listMode === 'modal' && onModalRegisterProducts ? (
            <button
              type="button"
              className="btn btn-primary color-2 w-90px btn_md"
              onClick={btnModalRegisterToIncoming}
            >
              등록
            </button>
          ) : (
            jwt?.role === '1' && (
              <>
                <button
                  className="btn btn-primary color-2 w-90px btn_md"
                  onClick={btnCreate}
                >
                  등록
                </button>
                <button
                  className="btn btn-danger w-90px btn_md ms-5px"
                  onClick={btnDelete}
                >
                  삭제
                </button>
              </>
            )
          )}
        </div>
      </div>
    </>
  );

  if (listMode === 'modal') {
    return listMain;
  }

  return (
    <div className="card mycard">
      <div className="card-body">{listMain}</div>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import dayjs from 'dayjs';
import PaginationSub from '../../../common/component/pagination/PaginationSub';
import {
  defaultOrdersItemDocumentReq,
  defaultOrdersItemReq,
  defaultPostOrdersProductListFranchiseIdApiForm,
  OrdersItemReq,
  PostOrdersProductListFranchiseIdApiForm,
} from '../interface/register';
import { Modal } from 'react-bootstrap';
import { useModal } from '../../../common/hooks/useModal';
import { usePostOrdersProductListFranchiseId } from '../register/hooks/usePostOrdersProductListFranchiseId';
import EmptyTr from '../../../common/component/EmptyTr';
import DisplayNumber from '../../../common/component/fields/number/DisplayNumber';
import {
  franchiseCodeAtom,
  franchiseHearingAidRoyaltyAtom,
  jwtInfo,
} from '../../../common/state';
import { useAtomValue } from 'jotai';
import { useGetProductListManufacturer } from '../../product/management/list/hooks/useGetProductListManufacturer';
import { useGetProductListCategory } from '../../product/management/list/hooks/useGetProductListCategory';
import { useGetProductListPlatform } from '../../product/management/list/hooks/useGetProductListPlatform';
import { useGetProductListType } from '../../product/management/list/hooks/useGetProductListType';
import { useGetProductListOutput } from '../../product/management/list/hooks/useGetProductListOutput';
import { isWithinPromotionPeriod } from '../../product/management/utils/isWithinPromotionPeriod';

interface Product {
  productId: number; // 상품 ID
  productName: string; // 상품명
  hearingAidType: string; // 보청기 타입 (영문)
  hearingAidTypeName: string;
  channel: string; // 채널 수
  hearingAidOutput: string; // 보청기 출력
  hearingAidOutputName: string;
  battery: string; // 배터리 종류
  batteryName?: string; // 배터리 텍스트 값
  warrantyPeriod: number; // 보증 기간 (개월 등)
  productPrice: number; // 상품 가격
  promotionData?: string; // 프로모션 상태 문구(백엔드: - / 진행중)
  promotionStartDate?: string | null;
  promotionEndDate?: string | null;
  productCode: string; // 상품 코드
  productCategoryId: number; // 상품 카테고리 ID
  productCategoryName: string; // 상품 카테고리 이름
  hearingAidTypeKor: string; // 보청기 타입 (한글)
  stockQuantity: number; // 재고 수량
  isOrderDocumentNeeded: boolean; // 주문서 필요 여부
  manufacturerId: number;
  manufacturerName: string;
  promotion?: boolean; // 프로모션 플래그(레거시 키)
  isPromotion?: boolean;
  platformName: string;
}

interface SelectOne {
  manufacturerName: string;
  productName: string;
}

/** 주문 상품 모달: 프로모션 적용기간 표시(상품관리 상세와 동일 NULL 정책) */
function formatPromotionPeriodLabel(item: Product): string {
  if (!(item.promotion ?? item.isPromotion)) {
    return '-';
  }
  const s =
    item.promotionStartDate && dayjs(item.promotionStartDate).isValid()
      ? dayjs(item.promotionStartDate).format('YYYY-MM-DD')
      : '';
  const e =
    item.promotionEndDate && dayjs(item.promotionEndDate).isValid()
      ? dayjs(item.promotionEndDate).format('YYYY-MM-DD')
      : '';
  if (!s && !e) {
    return '상시 적용';
  }
  if (s && e) {
    return `${s} ~ ${e}`;
  }
  if (s) {
    return `${s}부터`;
  }
  return `${e}까지`;
}

/** 백엔드 promotionData(- / 진행중); 없으면 플래그·적용기간으로 판별 */
function renderPromotionStatusCell(
  item: Product,
  opts?: { pillHeightClass?: string },
) {
  const h = opts?.pillHeightClass ?? '';
  const pill = (color: string, label: string) => (
    <span className={`pill_status ${color} ${h}`.trim()}>{label}</span>
  );
  const d = item.promotionData;
  if (d === '진행중') {
    return pill('color-4', '진행중');
  }
  if (d === '-') {
    return '-';
  }
  const isPromoFlag = item.promotion ?? item.isPromotion;
  if (
    isPromoFlag &&
    isWithinPromotionPeriod(item.promotionStartDate, item.promotionEndDate)
  ) {
    return pill('color-4', '진행중');
  }
  return '-';
}

const InvManagementModalBody = ({
  franchiseId,
  orderList,
  setOrderList,
  setSelectOne,
  setSelectMultiple,
  hideFooter,
  depth = 1,
  hidePriceColumn,
  initialShowPrice = true,
  onlyOrderRequired = false,
}: {
  franchiseId: number;
  orderList?: OrdersItemReq[];
  setOrderList?: React.Dispatch<React.SetStateAction<OrdersItemReq[]>>;
  setSelectOne?: React.Dispatch<React.SetStateAction<SelectOne | null>>;
  setSelectMultiple?: (products: Product[]) => void;
  hideFooter?: boolean;
  depth?: number;
  hidePriceColumn?: boolean;
  initialShowPrice?: boolean;
  // 주문등록 상품추가만 true. 청구서·판매 상품선택은 주문 불필요 상품도 고를 수 있다
  onlyOrderRequired?: boolean;
}) => {
  const jwt = useAtomValue(jwtInfo);
  const { handleModal, resetModal } = useModal();
  const [selectOrder, setSelectOrder] = useState<Product | null>(null);
  const [selectedOrders, setSelectedOrders] = useState<Product[]>([]);
  const [showAdditionalInfo, setShowAdditionalInfo] =
    useState<boolean>(initialShowPrice);
  const [searchParams, setSearchParams] =
    useState<PostOrdersProductListFranchiseIdApiForm>({
      ...defaultPostOrdersProductListFranchiseIdApiForm,
      onlyOrderRequired,
    });
  const { register, watch, setValue, handleSubmit } =
    useForm<PostOrdersProductListFranchiseIdApiForm>({
      defaultValues: searchParams,
    });

  const franchiseHearingAidRoyalty = useAtomValue(
    franchiseHearingAidRoyaltyAtom,
  );
  const franchiseCode = useAtomValue(franchiseCodeAtom);
  const manufacturerId = Number(watch('manufacturerId'));

  const { manufacturerList } = useGetProductListManufacturer(true, '전체');

  const { categoryList } = useGetProductListCategory(
    String(watch('manufacturerId') ?? ''),
    true,
    '전체',
  );

  const { platformList } = useGetProductListPlatform(
    String(watch('manufacturerId') ?? ''),
    String(watch('productCategoryId') ?? ''),
    true,
    '전체',
  );

  const { typeList } = useGetProductListType(
    String(watch('manufacturerId') ?? ''),
    String(watch('productCategoryId') ?? ''),
    true,
    '전체',
  );

  const { outputList } = useGetProductListOutput(
    String(watch('manufacturerId') ?? ''),
    String(watch('productCategoryId') ?? ''),
    true,
    '전체',
  );

  useEffect(() => {
    setValue('platformName', '');
    setValue('hearingAidType', '');
    setValue('hearingAidOutput', '');
  }, [watch('productCategoryId')]);

  useEffect(() => {
    setValue('productCategoryId', 0);
    setValue('platformName', '');
    setValue('hearingAidType', '');
    setValue('hearingAidOutput', '');
  }, [watch('manufacturerId')]);

  const { data: postOrdersProductListFranchiseId } =
    usePostOrdersProductListFranchiseId(franchiseId, searchParams);

  useEffect(() => {
    setSelectOrder(null);
    setSelectedOrders([]);
  }, [searchParams?.pageNo]);

  const onSubmit = (data: PostOrdersProductListFranchiseIdApiForm) => {
    // 검색 조건이 바뀌어도 주문등록 전용 필터는 유지
    setSearchParams({ ...data, onlyOrderRequired });
    setSelectOrder(null);
    setSelectedOrders([]);
  };

  useEffect(() => {
    const subscription = watch((value, { name }) => {
      // keyword 는 자동 검색 제외
      if (name === 'keyword') return;

      setSearchParams((prev) => ({
        ...prev,
        ...value,
        onlyOrderRequired,
        pageNo: 1, // 변경 시 페이지 초기화
      }));

      setSelectOrder(null);
      setSelectedOrders([]);
    });

    return () => subscription.unsubscribe();
  }, [watch]);

  const handleSelect = () => {
    // 다중 선택 모드
    if (setSelectMultiple) {
      if (selectedOrders.length === 0) {
        handleModal({
          isOpen: true,
          title: '오류',
          contents: '상품을 선택해주세요.',
          type: 'error',
          depth: depth + 1,
        });
        return;
      }
      setSelectMultiple(selectedOrders);
      resetModal(depth);
      return;
    }

    // 단일 선택 모드
    if (selectOrder === null) {
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '상품을 선택해주세요.',
        type: 'error',
        depth: depth + 1,
      });
      return;
    }

    if (selectOrder?.productCategoryId === 1) {
      /*if (orderList.some((item) => item.categoryId !== 1)) {
        handleModal({
          isOpen: true,
          title: '에러',
          contents:
            '영세 / 과세 기준에 의거, 보청기와 나머지는 각각 따로 주문 가능합니다.',
          type: 'error',
          depth: 2,
        });
        setSelectOrder(null);
        return;
      }*/
    } else {
      /*if (orderList.some((item) => item.categoryId === 1)) {
        handleModal({
          isOpen: true,
          title: '에러',
          contents:
            '영세 / 과세 기준에 의거, 보청기와 나머지는 각각 따로 주문 가능합니다.',
          type: 'error',
          depth: 2,
        });
        setSelectOrder(null);
        return;
      }*/
    }

    if (setOrderList && orderList) {
      setOrderList((prev) => [
        ...prev,
        {
          ...defaultOrdersItemReq,
          productId: selectOrder?.productId,
          productIndex: orderList?.length,
          productCode: selectOrder?.productCode,
          productName: selectOrder?.productName,
          categoryId: selectOrder?.productCategoryId,
          hearingAidTypeKor: selectOrder?.hearingAidTypeKor,
          manufacturerName: selectOrder?.manufacturerName,
          manufacturerId: selectOrder?.manufacturerId,
          productCategoryName: selectOrder?.productCategoryName,
          ordersItemDocumentReq:
            selectOrder?.productCategoryName === '보청기' ||
            selectOrder?.productCategoryName === '이어몰드'
              ? {
                  ...defaultOrdersItemDocumentReq,
                  productNameRight: selectOrder?.productName,
                  productNameLeft: selectOrder?.productName,
                  orderType: '',
                }
              : null,
          earSide: selectOrder?.productCategoryName === '보청기' ? 'Rt' : '-',
          hearingAidRoyalty:
            franchiseHearingAidRoyalty.hearingAidRoyaltyAccept &&
            selectOrder.productCategoryId == 1 &&
            selectOrder.platformName.trim().toLowerCase() !== 'trial'
              ? Math.round(franchiseHearingAidRoyalty.hearingAidRoyalty * 1.1)
              : 0,
          purchaseUnitPrice: selectOrder?.productPrice,
          purchaseTotalPrice: selectOrder?.productPrice,
          stockQuantity: selectOrder?.stockQuantity,
          isOrderDocumentNeeded: selectOrder?.isOrderDocumentNeeded,
        },
      ]);
    }

    if (setSelectOne) {
      setSelectOne({
        productName: selectOrder?.productName,
        manufacturerName: selectOrder?.platformName,
      });
    }
    resetModal(depth);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Modal.Body>
        <div className="filter_wrap filter_modal mobile_mod">
          <div className="row">
            <div className="col-6">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  제조사
                </label>
                <div className="w-100 d-flex align-items-center">
                  <select
                    className="form-select w-150px"
                    {...register('manufacturerId')}
                  >
                    <option value={0}>전체</option>
                    {manufacturerList?.map(
                      (item: {
                        manufacturerId: number;
                        manufacturerName: string;
                      }) => (
                        <option
                          key={item.manufacturerId}
                          value={item.manufacturerId}
                        >
                          {item.manufacturerName}
                        </option>
                      ),
                    )}
                  </select>
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      value=""
                      id="flexCheckDefault1"
                      {...register('isPromotion')}
                    />
                    <label
                      className="form-check-label"
                      htmlFor="flexCheckDefault1"
                    >
                      프로모션 진행 상품만 보기
                    </label>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-6">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  분류
                </label>
                <div className="w-100 d-flex align-items-center">
                  <select
                    className="form-select w-150px"
                    {...register('productCategoryId')}
                  >
                    <option value={0}>전체</option>
                    {categoryList?.map(
                      (item: {
                        productCategoryId: number;
                        productCategoryName: string;
                      }) => (
                        <option
                          key={item.productCategoryId}
                          value={item.productCategoryId}
                        >
                          {item.productCategoryName}
                        </option>
                      ),
                    )}
                  </select>
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="flexCheckAdditionalInfo"
                      checked={showAdditionalInfo}
                      onChange={(e) => setShowAdditionalInfo(e.target.checked)}
                    />
                    <label
                      className="form-check-label"
                      htmlFor="flexCheckAdditionalInfo"
                    >
                      추가 정보 확인
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-6">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  브랜드
                </label>
                <select
                  className="form-select w-150px"
                  {...register('platformName')}
                  disabled={manufacturerId == 0}
                >
                  <option value="">전체</option>
                  {platformList?.map(
                    (item: { platformId: number; platformName: string }) => (
                      <option key={item.platformId} value={item.platformName}>
                        {item.platformName}
                      </option>
                    ),
                  )}
                </select>
              </div>
            </div>
            <div className="col-6">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  타입
                </label>
                <div className="w-100 d-flex align-items-center">
                  <select
                    className="form-select w-150px"
                    disabled={manufacturerId == 0}
                    {...register('hearingAidType')}
                  >
                    <option value="">전체</option>
                    {typeList?.map(
                      (item: {
                        hearingAidTypeId: number;
                        hearingAidType: string;
                      }) => (
                        <option
                          key={item.hearingAidTypeId}
                          value={item.hearingAidTypeId}
                        >
                          {item.hearingAidType}
                        </option>
                      ),
                    )}
                  </select>
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      value=""
                      id="flexCheckDefault144"
                      {...register('isSubsidy')}
                    />
                    <label
                      className="form-check-label"
                      htmlFor="flexCheckDefault144"
                    >
                      보조금 지원 대상 조회
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-6">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  출력
                </label>
                <select
                  className="form-select w-150px"
                  disabled={manufacturerId == 0}
                  {...register('hearingAidOutput')}
                >
                  <option value="">전체</option>
                  {outputList?.map(
                    (item: {
                      hearingAidOutputId: number;
                      hearingAidOutput: string;
                    }) => (
                      <option
                        key={item.hearingAidOutputId}
                        value={item.hearingAidOutputId}
                      >
                        {item.hearingAidOutput}
                      </option>
                    ),
                  )}
                </select>
              </div>
            </div>
            <div className="col-6">
              <div className="frm_row">
                <label className="form-label frm_label">보청기 구분</label>
                <div className="w-100 d-flex align-items-center">
                  <select
                    className="form-select w-150px"
                    {...register('chargingType')}
                  >
                    <option value="">전체</option>
                    <option value="CH">충전형</option>
                    <option value="BA">배터리형</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-6">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  검색어
                </label>
                <input
                  type="text"
                  className="form-control w-339px"
                  placeholder="상품명"
                  {...register('keyword')}
                />
              </div>
            </div>
            <div className="col-6">
              <div className="frm_row d-flex justify-content-end">
                <button className="btn btn-success color-2 btn_sm w-80px">
                  <img
                    src={
                      process.env.PUBLIC_URL + '/assets/icons/icon_search.svg'
                    }
                    alt=""
                  />
                  검색
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="divider_modal" />

        <div className="table_stats">
          검색 결과 <span>{postOrdersProductListFranchiseId?.totalCount}</span>
          건
        </div>

        <div className="table_scroll web_table">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: 'auto' }} />
              <col style={{ width: 'auto' }} />
              <col style={{ width: 'auto' }} />
              <col style={{ width: '75px' }} />
              {showAdditionalInfo && <col style={{ width: '180px' }} />}
              <col style={{ width: '100px' }} />
              <col style={{ width: '200px' }} />
            </colgroup>
            <thead>
              <tr>
                <th>상품명​</th>
                <th>형태</th>
                <th>전원 방식</th>
                <th>보증 기간</th>
                {showAdditionalInfo && <th>단가</th>}
                <th>프로모션</th>
                <th>프로모션 적용기간</th>
              </tr>
            </thead>
            <tbody>
              {postOrdersProductListFranchiseId?.productViewForOrdersDataList
                ?.length > 0 ? (
                postOrdersProductListFranchiseId?.productViewForOrdersDataList?.map(
                  (item: Product) => (
                    // <tr className="grey">
                    <tr
                      key={item.productId} // 각 행에 고유한 key를 지정합니다.
                      className={
                        selectOrder === item ||
                        selectedOrders.some(
                          (p) => p.productId === item.productId,
                        )
                          ? 'grey'
                          : ''
                      }
                      onClick={() => {
                        if (setSelectMultiple) {
                          // 다중 선택 토글 로직
                          setSelectedOrders((prev) => {
                            const isSelected = prev.some(
                              (p) => p.productId === item.productId,
                            );
                            return isSelected
                              ? prev.filter(
                                  (p) => p.productId !== item.productId,
                                )
                              : [...prev, item];
                          });
                        } else {
                          // 단일 선택
                          setSelectOrder(item);
                        }
                      }}
                      style={{ cursor: 'pointer' }}
                    >
                      <td>{item.productName}</td>
                      <td className="text-center">{item.hearingAidTypeName}</td>
                      <td className="text-center">
                        {item.batteryName || item.battery}
                      </td>
                      <td className="text-center">
                        {item.warrantyPeriod && `${item.warrantyPeriod}개월`}
                      </td>
                      {showAdditionalInfo && (
                        <td
                          className="text-end"
                          style={{
                            backgroundColor:
                              jwt?.role === '3' ? '#f5f5f5' : undefined,
                          }}
                        >
                          {jwt?.role !== '3' && (
                            <DisplayNumber
                              value={
                                item.productPrice +
                                (franchiseHearingAidRoyalty.hearingAidRoyaltyAccept &&
                                item.productCategoryId == 1 &&
                                item.platformName.trim().toLowerCase() !==
                                  'trial'
                                  ? Math.round(
                                      franchiseHearingAidRoyalty.hearingAidRoyalty *
                                        1.1,
                                    )
                                  : 0)
                              }
                            />
                          )}
                        </td>
                      )}
                      <td className="text-center">
                        {renderPromotionStatusCell(item)}
                      </td>
                      <td className="text-center text-nowrap">
                        {formatPromotionPeriodLabel(item)}
                      </td>
                    </tr>
                  ),
                )
              ) : (
                <EmptyTr />
              )}
            </tbody>
          </table>
        </div>

        {/* 모바일용 table, 반응형 제어, web에선 안보임 */}
        <table className="table table-bordered my_table mw-unset my_mobile_table border_b mob_table">
          <colgroup>
            <col style={{ width: '33.3%' }} />
            <col />
          </colgroup>
          {postOrdersProductListFranchiseId?.productViewForOrdersDataList
            ?.length > 0 ? (
            postOrdersProductListFranchiseId?.productViewForOrdersDataList?.map(
              (item: Product) => (
                <tbody
                  key={item.productId} // 각 행에 고유한 key를 지정합니다.
                  className={
                    selectOrder === item ||
                    selectedOrders.some((p) => p.productId === item.productId)
                      ? 'grey'
                      : ''
                  }
                  onClick={() => {
                    if (setSelectMultiple) {
                      // 다중 선택 토글 로직
                      setSelectedOrders((prev) => {
                        const isSelected = prev.some(
                          (p) => p.productId === item.productId,
                        );
                        return isSelected
                          ? prev.filter((p) => p.productId !== item.productId)
                          : [...prev, item];
                      });
                    } else {
                      // 단일 선택
                      setSelectOrder(item);
                    }
                  }}
                  style={{ cursor: 'pointer' }}
                >
                  <tr>
                    <th>상품명</th>
                    <td className="p-5px">{item.productName}</td>
                  </tr>
                  <tr>
                    <th>형태</th>
                    <td className="p-5px">{item.hearingAidTypeName}</td>
                  </tr>
                  <tr>
                    <th>전원 방식</th>
                    <td className="p-5px">
                      {item.batteryName || item.battery}
                    </td>
                  </tr>
                  <tr>
                    <th>보증 기간</th>
                    <td className="p-5px">
                      {item.warrantyPeriod && `${item.warrantyPeriod}개월`}
                    </td>
                  </tr>

                  {showAdditionalInfo && (
                    <tr>
                      <th>단가</th>
                      <td
                        className="p-5px"
                        style={{
                          backgroundColor:
                            jwt?.role === '3' ? '#f5f5f5' : undefined,
                        }}
                      >
                        {jwt?.role !== '3' && (
                          <DisplayNumber
                            value={
                              item.productPrice +
                              (franchiseHearingAidRoyalty.hearingAidRoyaltyAccept &&
                              item.productCategoryId == 1 &&
                              item.platformName.trim().toLowerCase() !== 'trial'
                                ? Math.round(
                                    franchiseHearingAidRoyalty.hearingAidRoyalty *
                                      1.1,
                                  )
                                : 0)
                            }
                          />
                        )}
                      </td>
                    </tr>
                  )}
                  <tr>
                    <th>프로모션</th>
                    <td className="p-5px">
                      {renderPromotionStatusCell(item, {
                        pillHeightClass: 'h-30px',
                      })}
                    </td>
                  </tr>
                  <tr>
                    <th>프로모션 적용기간</th>
                    <td className="p-5px">
                      {formatPromotionPeriodLabel(item)}
                    </td>
                  </tr>
                </tbody>
              ),
            )
          ) : (
            <tbody>
              <EmptyTr />
            </tbody>
          )}
        </table>

        <PaginationSub
          totalCount={postOrdersProductListFranchiseId?.totalCount | 0}
          currentPage={searchParams?.pageNo || 1}
          onChangeCallback={(newPageNo) =>
            setSearchParams({ ...searchParams, pageNo: newPageNo })
          }
        />
      </Modal.Body>
      {!hideFooter && (
        <Modal.Footer>
          {(setSelectOne || setOrderList) && (
            <button
              className="btn btn-primary color-2 btn_sm w-60px"
              type="button"
              onClick={handleSelect}
            >
              선택
            </button>
          )}
          {setSelectMultiple && (
            <button
              className="btn btn-success color-2 btn_sm w-90px ms-2"
              type="button"
              onClick={() => setSelectMultiple(selectedOrders)}
              disabled={selectedOrders.length === 0}
            >
              다중 선택
            </button>
          )}
        </Modal.Footer>
      )}
    </form>
  );
};

export default InvManagementModalBody;

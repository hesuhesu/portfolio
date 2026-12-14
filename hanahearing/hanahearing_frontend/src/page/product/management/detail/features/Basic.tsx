import DisplayNumber from '../../../../../common/component/fields/number/DisplayNumber';
import InputRadioC from '../../../../../common/component/fields/radio/InputRadioC';
import { ProductManagementDetailMapType } from '../../interface/detail';
import { useAtomValue } from 'jotai/index';
import { franchiseCodeAtom, jwtInfo } from '../../../../../common/state';
import { useModal } from '../../../../../common/hooks/useModal';
import { parseFranchiseIdsFromJwt } from '../../../../../common/utils/franchiseAuth';
import React, { useEffect, useState } from 'react';
import dayjs from 'dayjs';
import { usePutProductDetail } from '../hooks/usePutProductDetail';
import { buildProductDetailUpdateFormDataFromView } from '../utils/buildProductDetailUpdateFormDataFromView';
import { ProductMarginPercents } from '../../utils/productMarginDisplay';

interface Props {
  productDetail: ProductManagementDetailMapType;
}

export default function Basic({ productDetail }: Props) {
  const separator = String.fromCharCode(0x1c);

  const jwt = useAtomValue(jwtInfo);
  const franchiseCode = useAtomValue(franchiseCodeAtom);
  const { handleModal } = useModal();
  const { mutate: mutatePutProductDetail } = usePutProductDetail();

  const userId = Number(jwt?.userId) || 0;

  /** 확인 후 프로모션 플래그만 바꾼 채 상품 수정 API 호출 */
  const requestPromotionChange = (nextIsPromotion: boolean) => {
    const built = buildProductDetailUpdateFormDataFromView(
      productDetail,
      userId,
      { isPromotion: nextIsPromotion },
    );
    if ('error' in built) {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: built.error,
      });
      return;
    }
    mutatePutProductDetail({
      data: built.formData,
      productId: productDetail.productDetailData.productId,
    });
  };

  /** 확인 후 제조사 프로모션 플래그만 바꾼 채 상품 수정 API 호출 */
  const requestManufacturerPromotionChange = (
    nextIsManufacturerPromotion: boolean,
  ) => {
    const built = buildProductDetailUpdateFormDataFromView(
      productDetail,
      userId,
      { isManufacturerPromotion: nextIsManufacturerPromotion },
    );
    if ('error' in built) {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: built.error,
      });
      return;
    }
    mutatePutProductDetail({
      data: built.formData,
      productId: productDetail.productDetailData.productId,
    });
  };

  // 추가 검색 키워드 리스트
  const [aliasList, setAliasList] = useState<string[]>([]);

  useEffect(() => {
    if (productDetail.productDetailData.alias) {
      setAliasList(productDetail.productDetailData.alias.split(separator));
    } else setAliasList([]);
  }, [productDetail.productDetailData.alias]);

  // 제조사 프로모션: 본부(role=1 또는 franchiseIds에 9999) 또는 직영(H/HH)만 표시
  const canViewManufacturerPromotion =
    jwt?.role === '1' ||
    parseFranchiseIdsFromJwt(jwt).includes(9999) ||
    franchiseCode === 'H' ||
    franchiseCode === 'HH';

  const PriceRenderer = () => {
    // 가격 셀: 본부(role=1)일 때 원가/프로 마진율 분리 병기. H프로모션가 자체는 매입 단가라 % 미표시
    const Price = ({
      title,
      price,
      priceMargin,
      promotionCostMargin,
      colSpan = 1,
      showMargin = true,
    }: {
      price: number;
      priceMargin?: number | null;
      promotionCostMargin?: number | null;
      title: string;
      colSpan?: number;
      showMargin?: boolean;
    }) => {
      return (
        <>
          <th>{title}</th>
          <td colSpan={colSpan}>
            <DisplayNumber value={price ?? 0} />원
            {showMargin && jwt?.role === '1' && (
              <ProductMarginPercents
                costMargin={priceMargin}
                promotionCostMargin={promotionCostMargin}
                decimalScale={2}
              />
            )}
          </td>
        </>
      );
    };

    const pd = productDetail.productDetailData;

    return jwt?.role !== '3' ? (
      <>
        {jwt?.role === '1' ? (
          <>
            <tr>
              <Price
                title={'H본부가'}
                price={pd.hqPrice}
                priceMargin={pd.hqPriceMargin}
              />
              <Price
                title={'PH지점가'}
                price={pd.phPrice}
                priceMargin={pd.phPriceMargin}
                promotionCostMargin={pd.phPricePromotionCostMargin}
              />
            </tr>
            <tr>
              <Price
                title={'S지점가'}
                price={pd.newFranchisePrice}
                priceMargin={pd.newFranchisePriceMargin}
                promotionCostMargin={pd.newFranchisePricePromotionCostMargin}
              />
              <Price
                title={'G지점가'}
                price={pd.franchisePrice}
                priceMargin={pd.franchisePriceMargin}
                promotionCostMargin={pd.franchisePricePromotionCostMargin}
              />
            </tr>
            <tr>
              <Price
                title={'메디치지점가'}
                price={pd.specialPrice1}
                priceMargin={pd.specialPrice1Margin}
                promotionCostMargin={pd.specialPrice1PromotionCostMargin}
              />
              <Price
                title={'SP2지점가'}
                price={pd.specialPrice2}
                priceMargin={pd.specialPrice2Margin}
                promotionCostMargin={pd.specialPrice2PromotionCostMargin}
              />
            </tr>
          </>
        ) : (
          <>
            {(franchiseCode === 'H' || franchiseCode === 'HH') && (
              <tr>
                <Price
                  title={'가격'}
                  price={pd.hqPrice}
                  priceMargin={pd.hqPriceMargin}
                  colSpan={3}
                />
              </tr>
            )}
            {franchiseCode === 'PH' && (
              <tr>
                <Price
                  title={'가격'}
                  price={pd.phPrice}
                  priceMargin={pd.phPriceMargin}
                  promotionCostMargin={pd.phPricePromotionCostMargin}
                  colSpan={3}
                />
              </tr>
            )}
            {franchiseCode === 'S' && (
              <tr>
                <Price
                  title={'가격'}
                  price={pd.newFranchisePrice}
                  priceMargin={pd.newFranchisePriceMargin}
                  promotionCostMargin={pd.newFranchisePricePromotionCostMargin}
                  colSpan={3}
                />
              </tr>
            )}
            {franchiseCode === 'G' && (
              <tr>
                <Price
                  title={'가격'}
                  price={pd.franchisePrice}
                  priceMargin={pd.franchisePriceMargin}
                  promotionCostMargin={pd.franchisePricePromotionCostMargin}
                  colSpan={3}
                />
              </tr>
            )}
            {franchiseCode === 'SP1' && (
              <tr>
                <Price
                  price={pd.specialPrice1}
                  priceMargin={pd.specialPrice1Margin}
                  promotionCostMargin={pd.specialPrice1PromotionCostMargin}
                  title={'가격'}
                  colSpan={3}
                />
              </tr>
            )}
            {franchiseCode === 'SP2' && (
              <tr>
                <Price
                  price={pd.specialPrice2}
                  priceMargin={pd.specialPrice2Margin}
                  promotionCostMargin={pd.specialPrice2PromotionCostMargin}
                  title={'가격'}
                  colSpan={3}
                />
              </tr>
            )}
          </>
        )}

        <tr>
          <Price
            title={'S 프로모션가'}
            price={pd.promotionPrice}
            priceMargin={pd.promotionPriceMargin}
            promotionCostMargin={pd.promotionPricePromotionCostMargin}
          />
          <th>S 프로모션 여부</th>
          <td className="border-0">
            <div className="d-flex flex-wrap gap-20px align-items-center">
              <button
                className="btn btn-light color-3 w-120px btn_md ms-5px"
                type="button"
                onClick={() => {
                  const on = productDetail.productDetailData.isPromotion;
                  handleModal({
                    isOpen: true,
                    type: 'warning',
                    contents: on
                      ? 'S 프로모션 종료하시겠습니까?'
                      : 'S 프로모션 적용하시겠습니까?',
                    callback: () => requestPromotionChange(!on),
                  });
                }}
              >
                {productDetail.productDetailData.isPromotion
                  ? 'S 프로모션 종료'
                  : 'S 프로모션 적용'}
              </button>
              <InputRadioC
                options={[
                  {
                    label: 'S 프로모션',
                    id: 'flexRadioCheckDefault1',
                    value: true,
                    checked: productDetail.productDetailData.isPromotion,
                    disabled: true,
                  },
                  {
                    label: '종료',
                    id: 'flexRadioCheckDefault2',
                    value: false,
                    checked: !productDetail.productDetailData.isPromotion,
                    disabled: true,
                  },
                ]}
              />
            </div>
          </td>
        </tr>
        <tr>
          <th>S 프로모션 적용기간</th>
          <td colSpan={3} className="border-0">
            {(() => {
              const pd = productDetail.productDetailData;
              if (!pd.isPromotion) {
                return '-';
              }
              const s =
                pd.promotionStartDate &&
                dayjs(pd.promotionStartDate as string).isValid()
                  ? dayjs(pd.promotionStartDate as string).format('YYYY-MM-DD')
                  : '';
              const e =
                pd.promotionEndDate &&
                dayjs(pd.promotionEndDate as string).isValid()
                  ? dayjs(pd.promotionEndDate as string).format('YYYY-MM-DD')
                  : '';
              // 시작만·종료만·둘 다 없음(상시)·구간 — 백엔드 적용기간 NULL 정책과 동일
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
            })()}
          </td>
        </tr>
        {canViewManufacturerPromotion && (
          <>
            <tr>
              <Price
                title={'H 프로모션가'}
                price={
                  productDetail.productDetailData.manufacturerPromotionPrice
                }
                priceMargin={
                  productDetail.productDetailData
                    .manufacturerPromotionPriceMargin
                }
                showMargin={false}
              />
              <th>H 프로모션 여부</th>
              <td className="border-0">
                <div className="d-flex flex-wrap gap-20px align-items-center">
                  <button
                    className="btn btn-light color-3 w-120px btn_md ms-5px"
                    type="button"
                    onClick={() => {
                      const on =
                        productDetail.productDetailData.isManufacturerPromotion;
                      handleModal({
                        isOpen: true,
                        type: 'warning',
                        contents: on
                          ? 'H 프로모션 종료하시겠습니까?'
                          : 'H 프로모션 적용하시겠습니까?',
                        callback: () => requestManufacturerPromotionChange(!on),
                      });
                    }}
                  >
                    {productDetail.productDetailData.isManufacturerPromotion
                      ? 'H 프로모션 종료'
                      : 'H 프로모션 적용'}
                  </button>
                  <InputRadioC
                    options={[
                      {
                        label: 'H 프로모션',
                        id: 'flexRadioCheckManufacturer1',
                        value: true,
                        checked:
                          productDetail.productDetailData
                            .isManufacturerPromotion,
                        disabled: true,
                      },
                      {
                        label: '종료',
                        id: 'flexRadioCheckManufacturer2',
                        value: false,
                        checked:
                          !productDetail.productDetailData
                            .isManufacturerPromotion,
                        disabled: true,
                      },
                    ]}
                  />
                </div>
              </td>
            </tr>
            <tr>
              <th>H 프로모션 적용기간</th>
              <td colSpan={3} className="border-0">
                {(() => {
                  const pd = productDetail.productDetailData;
                  if (!pd.isManufacturerPromotion) {
                    return '-';
                  }
                  const s =
                    pd.manufacturerPromotionStartDate &&
                    dayjs(pd.manufacturerPromotionStartDate as string).isValid()
                      ? dayjs(
                          pd.manufacturerPromotionStartDate as string,
                        ).format('YYYY-MM-DD')
                      : '';
                  const e =
                    pd.manufacturerPromotionEndDate &&
                    dayjs(pd.manufacturerPromotionEndDate as string).isValid()
                      ? dayjs(pd.manufacturerPromotionEndDate as string).format(
                          'YYYY-MM-DD',
                        )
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
                })()}
              </td>
            </tr>
          </>
        )}
      </>
    ) : (
      <></>
    );
  };

  return (
    <div className="card mycard mb-20px">
      <div className="card-body">
        <div className="d-flex align-items-start justify-content-between mb-20px">
          <h3 className="card_heading">기본정보</h3>
        </div>

        <div className="table_scroll">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '12.5%' }} />
              <col style={{ width: '37.5%' }} />
              <col style={{ width: '12.5%' }} />
              <col />
            </colgroup>
            <tbody>
              <tr>
                <th>상품분류</th>
                <td>{productDetail.productDetailData.categoryName}</td>
                <th rowSpan={4}>대표이미지</th>
                <td rowSpan={4}>
                  {productDetail.filesByType.THUMBNAIL && (
                    <img
                      src={
                        process.env.REACT_APP_FILE_SERVER_URL +
                        `/product/${productDetail.filesByType.THUMBNAIL.at(0)?.fileKey}`
                        // process.env.PUBLIC_URL + '/assets/images/ex_img01.png'
                      }
                      alt=""
                      style={{
                        height: '187px',
                        width: 'auto',
                        objectFit: 'contain',
                      }}
                    />
                  )}
                </td>
              </tr>
              <tr>
                <th>제조사</th>
                <td>{productDetail.productDetailData.manufacturerName}</td>
              </tr>
              <tr>
                <th>플랫폼</th>
                <td>{productDetail.productDetailData.platformName}</td>
              </tr>
              <tr>
                <th>
                  상품명(한글명)
                  {/*{productDetail.productDetailData?.productNameKor &&
                    productDetail.productDetailData?.productNameKor !== '' && (
                      <span className="returns_at_txt">(상품코드)</span>
                    )}*/}
                </th>
                <td>
                  {productDetail.productDetailData.productName}
                  {productDetail.productDetailData?.productNameKor &&
                    productDetail.productDetailData?.productNameKor !== '' && (
                      <span className="returns_at_txt">
                        ({productDetail.productDetailData.productNameKor})
                      </span>
                    )}
                </td>
              </tr>
              {/* 가격정보 */}
              <PriceRenderer />
              <tr>
                <th>자사상품 여부</th>
                <td>
                  <div className="d-flex gap-20px">
                    <InputRadioC
                      options={[
                        {
                          label: '자사상품',
                          id: 'flexRadioCheckDefault3',
                          value: true,
                          checked: productDetail.productDetailData.ownBrand,
                          disabled: true,
                        },
                        {
                          label: '자사상품 아님',
                          id: 'flexRadioCheckDefault4',
                          value: false,
                          checked: !productDetail.productDetailData.ownBrand,
                          disabled: true,
                        },
                      ]}
                    />
                  </div>
                </td>
                <th>판매상태</th>
                <td>
                  <div className="d-flex gap-20px">
                    <InputRadioC
                      options={[
                        {
                          label: '판매 중',
                          id: 'flexRadioCheckDefault5',
                          value: true,
                          checked: productDetail.productDetailData.available,
                          disabled: true,
                        },
                        {
                          label: '단종',
                          id: 'flexRadioCheckDefault6',
                          value: false,
                          checked: !productDetail.productDetailData.available,
                          disabled: true,
                        },
                      ]}
                    />
                  </div>
                </td>
              </tr>
              <tr>
                <th>보조금 지원 여부</th>
                <td>
                  <div className="d-flex gap-20px">
                    <InputRadioC
                      options={[
                        {
                          label: '지원',
                          id: 'flexRadioCheckDefault9',
                          value: true,
                          checked: productDetail.productDetailData.canSubsidy,
                          disabled: true,
                        },
                        {
                          label: '미지원',
                          id: 'flexRadioCheckDefault10',
                          value: false,
                          checked: !productDetail.productDetailData.canSubsidy,
                          disabled: true,
                        },
                      ]}
                    />
                  </div>
                </td>
                <th>영세/과세</th>
                <td>
                  <div className="d-flex gap-20px">
                    <InputRadioC
                      options={[
                        {
                          label: '영세',
                          id: 'flexRadioCheckDefault7',
                          value: 'Z',
                          checked:
                            productDetail.productDetailData.taxType === 'Z',
                          disabled: true,
                        },
                        {
                          label: '과세',
                          id: 'flexRadioCheckDefault8',
                          value: 'T',
                          checked:
                            productDetail.productDetailData.taxType === 'T',
                          disabled: true,
                        },
                      ]}
                    />
                  </div>
                </td>
              </tr>
              <tr>
                <th>표준코드</th>
                <td>{productDetail.productDetailData.stdCode}</td>
                <th>등록일</th>
                <td>
                  {dayjs(
                    productDetail.productDetailData.registrationDate,
                  ).isValid() &&
                    dayjs(
                      productDetail.productDetailData.registrationDate,
                    ).format('YYYY-MM-DD')}
                </td>
              </tr>
              <tr>
                <th>주문 필요 여부</th>
                <td>
                  {/* 상세는 읽기 전용. null이면 필요로 표시 */}
                  <div className="d-flex gap-20px">
                    <InputRadioC
                      options={[
                        {
                          label: '필요',
                          id: 'flexRadioCheckDefault11',
                          value: true,
                          checked:
                            productDetail.productDetailData.orderRequired !==
                            false,
                          disabled: true,
                        },
                        {
                          label: '불필요',
                          id: 'flexRadioCheckDefault12',
                          value: false,
                          checked:
                            productDetail.productDetailData.orderRequired ===
                            false,
                          disabled: true,
                        },
                      ]}
                    />
                  </div>
                </td>
                <th></th>
                <td></td>
              </tr>
              {jwt?.role === '1' && (
                <tr>
                  <th>추가 검색 키워드</th>
                  <td className="px-6px" colSpan={2}>
                    <div className="tokens_outer">
                      <ul className="tokens_list">
                        {aliasList.map((el, idx) => (
                          <li className="mw-unset">{el}</li>
                        ))}
                      </ul>
                    </div>
                  </td>
                </tr>
              )}
              <tr>
                <th>비고</th>
                <td colSpan={2}>{productDetail.productDetailData.remarks}</td>
              </tr>
              <tr>
                <th>반품가능 개월 수</th>
                <td colSpan={2}>
                  {productDetail.productDetailData.returnableMonths != null
                    ? `${productDetail.productDetailData.returnableMonths}개월`
                    : ''}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

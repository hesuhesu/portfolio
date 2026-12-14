import Modal from 'react-bootstrap/Modal';
import EmptyTr from '../../../../../../../common/component/EmptyTr';
import DisplayNumber from '../../../../../../../common/component/fields/number/DisplayNumber';
import InputRadioUc from '../../../../../../../common/component/fields/radio/InputRadioUc';
import InputTextUc from '../../../../../../../common/component/fields/text/InputTextUc';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useModal } from '../../../../../../../common/hooks/useModal';
import useSalePaymentRefund from '../../../hooks/payment/sale/useSalePaymentRefund';
import { SaleType } from '../../../../../../sales/interface';
import { isReturnDdayExpired } from '../../../../../../product/management/list/features/modal/features/ReturnDdayBadge';
import { serializeReturnsRemark } from '../../../../../../returns/utils/returnsRemarkFormat';

/** 기타판매 과세/배터리 productId — 취소 시 재고 재등록 UI 제외 */
const MISC_PRODUCT_IDS = [99999999, 99999998];
const isMiscSaleItem = (productId?: number | null) =>
  productId != null && MISC_PRODUCT_IDS.includes(productId);

interface Props {
  card: SaleType;
}

export default function SaleCancelInner({ card }: Props) {
  const { resetModal } = useModal();

  // 품목 리스트 데이터
  const form = useForm<SaleType>({
    defaultValues: card,
  });
  const itemList = form.watch('itemDataList') ?? [];

  // 모달 표시 시 재고 재등록 방법 세팅
  useEffect(() => {
    const list = itemList.map((el) => ({
      ...el,
      refundType: 1,
      courierCompany: el.courierCompany ?? '',
      trackingNumber: el.trackingNumber ?? '',
    }));

    form.setValue('itemDataList', list);
  }, []);

  // 저장 버튼
  const { mutateCustomerMiddleSaleRefundPayment } = useSalePaymentRefund();
  const btnSave = () => {
    if (card.basicData?.saleId) {
      mutateCustomerMiddleSaleRefundPayment({
        saleId: card.basicData?.saleId,
        customerId: card.basicData?.customerId,
        refundSaleItemDataList: itemList.map((item) => {
          const misc = isMiscSaleItem(item.productId);
          // 기타판매: inventoryId는 전달(서버에서 반품 완료 처리), refundType은 불필요
          return {
            inventoryId: item.inventoryId ?? undefined,
            refundType:
              item.inventoryId && !misc
                ? (item.refundType as number)
                : undefined,
            remark:
              item.inventoryId && !misc && item.refundType === 2
                ? serializeReturnsRemark(
                    item.courierCompany ?? '',
                    item.trackingNumber ?? '',
                    '',
                  )
                : undefined,
          };
        }),
      });
    }
  };

  // 취소 버튼
  const btnCancel = () => {
    resetModal(1);
  };

  return (
    <>
      <Modal.Body>
        <div className="box_warning_grey">
          <img
            className="icon_malert"
            src={
              process.env.PUBLIC_URL + '/assets/icons/alert_icon_warning.svg'
            }
            alt=""
          />
          <p> 아래 상품의 판매를 취소하겠습니까?</p>
        </div>
        <div className="table_scroll">
          <table className="table table-bordered my_table">
            <colgroup>
              <col />
              <col style={{ width: '140px' }} />
              <col style={{ width: '140px' }} />
              {/*<col style={{ width: '90px' }} />*/}
              {/*<col style={{ width: '140px' }} />*/}
              <col style={{ width: '100px' }} />
              <col style={{ width: '420px' }} />
            </colgroup>
            <thead style={{ whiteSpace: 'nowrap' }}>
              <tr>
                <th>상품명</th>
                <th>시리얼 번호</th>
                <th>판매가(원)</th>
                {/*<th>수량</th>*/}
                {/*<th>결제 완료 금액</th>*/}
                <th>종류</th>
                <th>재고 재등록</th>
              </tr>
            </thead>
            <tbody>
              {itemList.length === 0 ? (
                <EmptyTr />
              ) : (
                itemList.map((item, idx) => (
                  <tr key={idx} style={{ whiteSpace: 'nowrap' }}>
                    <td>{item.productName}</td>
                    <td className="text-center">{item.serialNumber}</td>
                    <td className="text-end">
                      <DisplayNumber value={item.payAmount} />
                    </td>
                    {/*<td className="text-center">1</td>*/}
                    {/*<td className="text-end">440,000</td>*/}
                    <td className="text-center">
                      {item.productDetailData?.hearingAidTypeKor === 'B'
                        ? '귓속형'
                        : item.productDetailData?.hearingAidTypeKor === 'C'
                          ? '귀걸이형'
                          : ''}
                    </td>
                    <td>
                      {item.inventoryId == null ? (
                        <span className="text-muted">선결제상품</span>
                      ) : isMiscSaleItem(item.productId) ? (
                        <span className="text-muted">기타판매</span>
                      ) : (
                        <div className="d-flex align-items-center gap-10px flex-wrap">
                          <InputRadioUc
                            control={form.control}
                            name={`itemDataList.${idx}.refundType`}
                            options={[
                              {
                                label: '재등록',
                                id: `refundReRegisterRadio-${idx}`,
                                value: 1,
                                checked:
                                  form.watch(
                                    `itemDataList.${idx}.refundType`,
                                  ) == 1,
                              },
                              {
                                label: isReturnDdayExpired(item.returnDday)
                                  ? '공장반품(만료됨)'
                                  : '공장반품',
                                id: `refundFactory-${idx}`,
                                value: 2,
                                checked:
                                  form.watch(
                                    `itemDataList.${idx}.refundType`,
                                  ) == 2,
                                disabled: isReturnDdayExpired(item.returnDday),
                              },
                            ]}
                          />
                          {form.watch(`itemDataList.${idx}.refundType`) ==
                            2 && (
                            <div className="d-flex align-items-center gap-5px">
                              <InputTextUc
                                control={form.control}
                                name={`itemDataList.${idx}.courierCompany`}
                                placeholder="택배사"
                                className="w-90px"
                              />
                              <InputTextUc
                                control={form.control}
                                name={`itemDataList.${idx}.trackingNumber`}
                                placeholder="송장번호"
                                className="w-120px"
                              />
                            </div>
                          )}
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              )}
              {/* NOTE: 결제 완료 건이 없는 상태에서만 판매 취소가 가능하게 변경함에 따라, 취소 금액 행이 의미 없어져서 제거함 */}
              {/*<tr className="sum">
                <td className="sum text-center color-222" colSpan={2}>
                  취소 금액
                </td>
                <td className="sum text-end">
                  <DisplayNumber
                    value={
                      card.payData?.payItemDataList.reduce(
                        (acc, cur) =>
                          acc +
                          (!cur.payStatus
                            ? Number(cur.payAmount as number)
                            : 0),
                        0,
                      ) ?? 0
                    }
                  />
                </td>
                <td className="sum text-center color-222" colSpan={2}></td>
              </tr>*/}
            </tbody>
          </table>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <button className="btn btn-primary btn_sm w-60px" onClick={btnSave}>
          저장
        </button>
        <button
          className="btn btn-light color-4 btn_sm w-60px ms-5px"
          onClick={btnCancel}
        >
          취소
        </button>
      </Modal.Footer>
    </>
  );
}

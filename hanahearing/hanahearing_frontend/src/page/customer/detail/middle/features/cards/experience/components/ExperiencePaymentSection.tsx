import dayjs from 'dayjs';
import { UseFormReturn } from 'react-hook-form';
import InputRadioUc from '../../../../../../../../common/component/fields/radio/InputRadioUc';
import InputNumberUc from '../../../../../../../../common/component/fields/number/InputNumberUc';
import InputSelectUc from '../../../../../../../../common/component/fields/select/InputSelectUc';
import InputNumberC from '../../../../../../../../common/component/fields/number/InputNumberC';
import DisplayNumber from '../../../../../../../../common/component/fields/number/DisplayNumber';
import {
  ExperiencePayItemType,
  ExperienceRequestPaymentType,
  ExperienceResSchemaType,
} from '../../../../../../../experience/interface';
import InstallmentMonthOptions from './InstallmentMonthOptions';

type Props = {
  card: ExperienceResSchemaType;
  paymentForm: UseFormReturn<ExperienceRequestPaymentType>;
  payDataItemListPaid: ExperiencePayItemType[];
  draftItemPayAmounts: number[];
  effectiveItemSalePriceTotal: number;
  itemSalePriceTotal: number;
  isSavingSalePrices: boolean;
  onChangeDraftItemPayAmount: (index: number, value: number) => void;
  onSubmitPayment: () => void;
  getUnpaidAmount: () => number;
  onDraftPriceFocus: () => void;
  onDraftPriceBlur: () => void;
};

// 결제 입력/요약 섹션 렌더링
export default function ExperiencePaymentSection({
  card,
  paymentForm,
  payDataItemListPaid,
  draftItemPayAmounts,
  effectiveItemSalePriceTotal,
  itemSalePriceTotal,
  isSavingSalePrices,
  onChangeDraftItemPayAmount,
  onSubmitPayment,
  getUnpaidAmount,
  onDraftPriceFocus,
  onDraftPriceBlur,
}: Props) {
  const paymentType = paymentForm.watch('paymentType');

  const paymentFormTd = (
    <td>
      <div className="mt-12px mb-7px">
        <div className="d-flex gap-20px">
          <InputRadioUc
            control={paymentForm.control}
            name={'paymentType'}
            options={[
              {
                label: '신용카드',
                id: `experiencePaymentTypeRadio${card.experienceId}-1`,
                value: 1,
                checked: paymentForm.watch('paymentType') == 1,
              },
              {
                label: '현금',
                id: `experiencePaymentTypeRadio${card.experienceId}-2`,
                value: 2,
                checked: paymentForm.watch('paymentType') == 2,
              },
            ]}
          />
        </div>
        <div className="mt-15px flex-center-between">
          <div className="d-flex align-items-center">
            <InputNumberUc
              className="w-214px text-end"
              control={paymentForm.control}
              name={'paidAmount'}
              disabled={!card.paidAt}
            />
            <span className="ms-6px">원</span>
          </div>
          {paymentType !== 2 && (
            <div className="d-flex align-items-center">
              <span>할부개월</span>
              <InputSelectUc
                className={'w-80px ms-8px'}
                control={paymentForm.control}
                name={'installmentMonth'}
              >
                <InstallmentMonthOptions />
              </InputSelectUc>
            </div>
          )}
          <button
            type="button"
            className="btn btn-primary color-3 w-70px btn_md ms-10px ft-16px"
            onClick={onSubmitPayment}
            disabled={isSavingSalePrices}
          >
            결제
          </button>
        </div>
      </div>
    </td>
  );

  return (
    <div className="resv_payment">
      <div className="table_stats">결제 정보</div>
      <table className="table table-bordered my_table mw-unset m-0">
        <colgroup>
          <col style={{ width: '200px' }} />
          <col />
        </colgroup>
        <tbody>
          {payDataItemListPaid.length === 0 ? (
            <tr>
              <th>선수금 결제 금액</th>
              {paymentFormTd}
            </tr>
          ) : (
            <>
              <tr>
                <th>선수금 결제 금액</th>
                <td>
                  <div className="flex-center-between mt-12px mb-7px">
                    <div className="d-flex align-items-center">
                      <InputNumberC
                        className="w-214px"
                        value={payDataItemListPaid[0]?.payAmount ?? 0}
                        onChange={() => {}}
                        disabled
                      />
                      <span className="ms-6px">원</span>
                    </div>
                    <div className="d-flex align-items-center gap-8px">
                      <span className="pill_status color-5 h-30px">
                        결제 완료
                      </span>
                      <span className="f-15 color-555">
                        {dayjs(payDataItemListPaid[0]?.payDate).isValid()
                          ? dayjs(payDataItemListPaid[0]?.payDate).format(
                              'YYYY-MM-DD',
                            )
                          : ''}
                      </span>
                    </div>
                  </div>
                </td>
              </tr>
              {payDataItemListPaid.length === 1 && !card.saleAmount && (
                <>
                  {card.itemDataList && card.itemDataList.length > 0 ? (
                    <>
                      {card.itemDataList.map((item, idx) => {
                        const labelParts = [item.side, item.productName]
                          .filter(Boolean)
                          .join(' · ');
                        return (
                          <tr
                            key={`${item.experienceDetailId ?? idx}-${item.inventoryId}`}
                          >
                            <th>판매가 ({labelParts || `품목 ${idx + 1}`})</th>
                            <td>
                              <div
                                className="mt-12px mb-7px d-flex align-items-center"
                                onFocus={onDraftPriceFocus}
                                onBlur={onDraftPriceBlur}
                              >
                                <InputNumberC
                                  className="w-214px text-end"
                                  value={draftItemPayAmounts[idx] ?? 0}
                                  onChange={(v) =>
                                    onChangeDraftItemPayAmount(idx, v)
                                  }
                                  // TODO: 임시 disable
                                  // disabled
                                />
                                <span className="ms-6px">원</span>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                      <tr>
                        <th>판매 금액 (총합)</th>
                        <td>
                          <div className="mt-12px mb-7px">
                            <div className="w-250px text-end">
                              <div className="mt-12px mb-7px d-flex align-items-center">
                                <InputNumberC
                                  className="w-214px text-end"
                                  value={effectiveItemSalePriceTotal}
                                  onChange={() => {}}
                                  disabled
                                />
                                <span className="ms-6px">원</span>
                              </div>
                            </div>
                          </div>
                        </td>
                      </tr>
                    </>
                  ) : (
                    <tr>
                      <th>판매 금액 (총합)</th>
                      <td>
                        <div className="mt-12px mb-7px">
                          <div className="d-flex align-items-center">
                            <div className="w-214px text-end">
                              <DisplayNumber
                                value={itemSalePriceTotal}
                                suffix={' 원'}
                              />
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              )}
              {(!card.saleAt || getUnpaidAmount() > 0) && (
                <tr>
                  <th>판매 결제 {payDataItemListPaid.length}차</th>
                  {paymentFormTd}
                </tr>
              )}
            </>
          )}
        </tbody>
      </table>
    </div>
  );
}

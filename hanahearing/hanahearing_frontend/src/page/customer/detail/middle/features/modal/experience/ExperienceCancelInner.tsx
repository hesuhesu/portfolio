import Modal from 'react-bootstrap/Modal';
import EmptyTr from '../../../../../../../common/component/EmptyTr';
import DisplayNumber from '../../../../../../../common/component/fields/number/DisplayNumber';
import InputRadioUc from '../../../../../../../common/component/fields/radio/InputRadioUc';
import InputTextUc from '../../../../../../../common/component/fields/text/InputTextUc';
import React, { useEffect, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { useModal } from '../../../../../../../common/hooks/useModal';
import useDeleteCustomerMiddleExperience from '../../../hooks/useDeleteCustomerMiddleExperience';
import {
  ExperienceItemType,
  ExperienceType,
} from '../../../../../../experience/interface';
import { resolveExperienceId } from '../../../../../../experience/resolveExperienceId';
import { isReturnDdayExpired } from '../../../../../../product/management/list/features/modal/features/ReturnDdayBadge';
import { serializeReturnsRemark } from '../../../../../../returns/utils/returnsRemarkFormat';

interface Props {
  card: ExperienceType;
  callback?: () => void;
}

/** 체험(T) 취소 확인 모달 — 판매 취소(SaleCancelInner)와 동일한 재고 재등록 UI */
export default function ExperienceCancelInner({ card, callback }: Props) {
  const { resetModal } = useModal();
  const { mutate: mutateDeleteCustomerMiddleExperience } =
    useDeleteCustomerMiddleExperience();

  const experienceId = resolveExperienceId(card);

  const initialItemList = useMemo((): ExperienceItemType[] => {
    if (card.itemDataList && card.itemDataList.length > 0) {
      return card.itemDataList;
    }
    if (card.productId) {
      return [
        {
          productId: card.productId,
          productName: card.productName ?? '',
          serialNumber: card.serialNumber ?? '',
          payAmount: String(card.payAmount ?? '0'),
          inventoryId: card.inventoryId ?? null,
          side: card.side ?? '',
          hideSide: '',
          color: '',
          warrantyPeriod: '0',
          hqPrice: 0,
          phPrice: 0,
          franchisePrice: 0,
          newFranchisePrice: 0,
          specialPrice1: 0,
          specialPrice2: 0,
          promotionPrice: 0,
          productDetailData: null,
          refundType: null,
          courierCompany: '',
          trackingNumber: '',
          inventoryType: '',
          inventoryTypeName: '',
        },
      ];
    }
    return [];
  }, [card]);

  const form = useForm<{ itemDataList: ExperienceItemType[] }>({
    defaultValues: { itemDataList: initialItemList },
  });
  const itemList = form.watch('itemDataList') ?? [];

  // 모달 표시 시 재고 재등록 방법 기본값(재등록)
  useEffect(() => {
    const list = initialItemList.map((el) => ({
      ...el,
      refundType: 1,
      courierCompany: el.courierCompany ?? '',
      trackingNumber: el.trackingNumber ?? '',
    }));
    form.setValue('itemDataList', list);
  }, [form, initialItemList]);

  const btnSave = () => {
    if (experienceId) {
      mutateDeleteCustomerMiddleExperience({
        experienceId,
        refundExperienceItemDataList: itemList.map((item) => ({
          inventoryId: item.inventoryId ?? undefined,
          refundType: item.inventoryId
            ? (item.refundType as number)
            : undefined,
          // 공장반품만 택배사|송장번호|비고 → returns_item.remark
          remark:
            item.inventoryId && item.refundType === 2
              ? serializeReturnsRemark(
                  item.courierCompany ?? '',
                  item.trackingNumber ?? '',
                  '',
                )
              : undefined,
        })),
        callback,
      });
    }
  };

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
          <p>아래 상품의 체험을 취소하겠습니까?</p>
        </div>
        <div className="table_scroll">
          <table className="table table-bordered my_table">
            <colgroup>
              <col />
              <col style={{ width: '140px' }} />
              <col style={{ width: '140px' }} />
              <col style={{ width: '100px' }} />
              <col style={{ width: '420px' }} />
            </colgroup>
            <thead>
              <tr>
                <th>상품명</th>
                <th>시리얼 번호</th>
                <th>판매가(원)</th>
                <th>방향</th>
                <th>재고 재등록</th>
              </tr>
            </thead>
            <tbody>
              {itemList.length === 0 ? (
                <EmptyTr />
              ) : (
                itemList.map((item, idx) => (
                  <tr key={idx}>
                    <td>{item.productName}</td>
                    <td className="text-center">{item.serialNumber}</td>
                    <td className="text-end">
                      <DisplayNumber value={item.payAmount} />
                    </td>
                    <td className="text-center">{item.side ?? '-'}</td>
                    <td>
                      {item.inventoryId == null ? (
                        <span className="text-muted">선결제상품</span>
                      ) : (
                        <div className="d-flex align-items-center gap-10px flex-wrap">
                          <InputRadioUc
                            control={form.control}
                            name={`itemDataList.${idx}.refundType`}
                            options={[
                              {
                                label: '재등록',
                                id: `experienceRefundReRegisterRadio-${idx}`,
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
                                id: `experienceRefundFactory-${idx}`,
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

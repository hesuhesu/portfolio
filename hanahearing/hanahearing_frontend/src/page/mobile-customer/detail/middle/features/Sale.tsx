import { useModal } from '../../../../../common/hooks/useModal';
import { useFormContext } from 'react-hook-form';
import React, { useEffect } from 'react';
import SingleDatepicker from '../../../../../common/component/datepicker/SingleDatepicker';
import InputNumberC from '../../../../../common/component/fields/number/InputNumberC';
import InputTextareaUc from '../../../../../common/component/fields/textarea/InputTextareaUc';
import InputNumberUc from '../../../../../common/component/fields/number/InputNumberUc';
import InputRadioUc from '../../../../../common/component/fields/radio/InputRadioUc';
import dayjs from 'dayjs';
import { InventoryElementType } from '../../../../product/management/interface/inventory';
import { useAtomValue } from 'jotai/index';
import {
  franchiseCodeAtom,
  franchiseIdAtom,
  jwtInfo,
} from '../../../../../common/state';
import { defaultSaleItem, SaleType } from '../../../../sales/interface';
import { formatSaleWarrantyEndDate } from '../../../../sales/utils/resolveSaleWarrantyEndDate';
import InventorySelectInner from '../../../../../common/component/modal/common/InventorySelectInner';
import { useGetEtcItem } from '../hooks/useGetEtcItem';
import { clonePresaleItemRow } from '../../../../customer/detail/middle/utils/clonePresaleItemRow';

interface Props {
  btnSave: () => any;
  btnCancel: () => any;
}

export default function Sale({ btnSave, btnCancel }: Props) {
  const jwt = useAtomValue(jwtInfo);
  const franchiseId = useAtomValue(franchiseIdAtom);
  const franchiseCode = useAtomValue(franchiseCodeAtom);

  const { handleModal, resetModal } = useModal();
  const { watch, control, getValues, setValue } = useFormContext<SaleType>();

  // 재고 선택 모달
  const btnSelectInventory = () => {
    handleModal({
      isOpen: true,
      type: '',
      contents: (
        <InventorySelectInner
          // btnSelect={(data: InventoryElementType) => {
          //   if (data.inventoryId === 0) {
          //     handleModal({
          //       isOpen: true,
          //       contents: '재고를 선택해주세요.',
          //       type: 'alert',
          //       depth: 2,
          //     });

          //     return;
          //   }

          //   const list = getValues('itemDataList');
          //   setValue('itemDataList', [
          //     ...list,
          //     {
          //       ...defaultSaleItem,
          //       inventoryId: data.inventoryId,
          //       productId: data.productId,
          //       productName: data.productName,
          //       side: data.side ?? '',
          //       color: data.color ?? '',
          //       warrantyPeriod: data.warrantyPeriod ?? '0',
          //       payAmount: String(
          //         jwt?.role === '3'
          //           ? '0'
          //           : franchiseCode === 'H' || franchiseCode === 'HH'
          //             ? data.hqPrice
          //             : franchiseCode === 'G'
          //               ? data.franchisePrice
          //               : franchiseCode === 'S'
          //                 ? data.newFranchisePrice
          //                 : franchiseCode === 'SP1'
          //                   ? data.specialPrice1
          //                   : franchiseCode === 'SP2'
          //                     ? data.specialPrice2
          //                     : franchiseCode === 'PH'
          //                       ? data.phPrice
          //                       : '',
          //       ),
          //       serialNumber: data.serialNumber ?? '',
          //     },
          //   ]);

          //   resetModal(1);
          // }

          btnSelect2={(dataList: InventoryElementType[]) => {
            if (dataList.length === 0) {
              handleModal({
                isOpen: true,
                contents: '재고를 선택해주세요.',
                type: 'alert',
                depth: 2,
              });
              return;
            }

            let existingList = getValues('itemDataList');

            // 기타품목이 있으면 제거 (productId 99999999, 99999998)
            existingList = existingList.filter(
              (item) => ![99999999, 99999998].includes(item.productId),
            );

            const newItems = dataList.map((data) => {
              return {
                ...defaultSaleItem,
                inventoryId: data.inventoryId,
                productId: data.productId,
                productName: data.productName,
                side: '',
                hideSide: data.side ?? '',
                color: data.color ?? '',
                warrantyPeriod: data.warrantyPeriod ?? '0',
                // payAmount: String(
                //   jwt?.role === '3'
                //     ? '0'
                //     : franchiseCode === 'H' || franchiseCode === 'HH'
                //       ? data.hqPrice
                //       : franchiseCode === 'G'
                //         ? data.franchisePrice
                //         : franchiseCode === 'S'
                //           ? data.newFranchisePrice
                //           : franchiseCode === 'SP1'
                //             ? data.specialPrice1
                //             : franchiseCode === 'SP2'
                //               ? data.specialPrice2
                //               : franchiseCode === 'PH'
                //                 ? data.phPrice
                //                 : '',
                // ),
                payAmount: '',
                serialNumber: data.serialNumber ?? '',
                // T: 과세, Z: 영세
                taxType: data.taxType,
              };
            });

            setValue('itemDataList', [...existingList, ...newItems]);

            resetModal(1);
          }}
          selectedInventoryList={watch('itemDataList')
            .map((item) => item.inventoryId)
            .filter((id): id is number => id != null)}
          hidePriceColumn={true}
          hideRadioButtons={true}
        />
      ),
      title: '재고 선택',
      className: 'my_modal',
      modalSize: 'xl',
    });
  };

  // 신규주문 모달
  const btnNewOrder = () => {
    handleModal({
      isOpen: true,
      type: '',
      contents: (
        <InventorySelectInner
          btnSelect2={(dataList: InventoryElementType[]) => {
            if (dataList.length === 0) {
              handleModal({
                isOpen: true,
                contents: '상품을 선택해주세요.',
                type: 'alert',
                depth: 2,
              });
              return;
            }

            let existingList = getValues('itemDataList');

            // 기타품목이 있으면 제거 (productId 99999999, 99999998)
            existingList = existingList.filter(
              (item) => ![99999999, 99999998].includes(item.productId),
            );

            const newItems = dataList.map((data) => ({
              ...defaultSaleItem,
              inventoryId: data.inventoryId,
              productId: data.productId,
              productName: data.productName,
              side: data.side ?? '',
              color: data.color ?? '',
              warrantyPeriod: data.warrantyPeriod ?? '0',
              payAmount: '',
              serialNumber: data.serialNumber ?? '',
              taxType: data.taxType,
            }));

            setValue('itemDataList', [...existingList, ...newItems]);

            resetModal(1);
          }}
          selectedInventoryList={watch('itemDataList')
            .map((item) => item.inventoryId)
            .filter((id): id is number => id != null)}
          hidePriceColumn={true}
          hideRadioButtons={true}
          initialMode="product"
        />
      ),
      title: '재고 없음(선결제)',
      className: 'my_modal',
      modalSize: 'xl',
    });
  };

  // 기타품목(과세) 조회 훅
  const { refetch: refetchEtcTaxable } = useGetEtcItem('T');

  // 기타품목(영세) 조회 훅
  const { refetch: refetchEtcZeroRated } = useGetEtcItem('Z');

  // 기타품목 추가 헬퍼 함수 (검증 추가)
  const addEtcItem = (data: any, taxType: 'T' | 'Z') => {
    if (!data) return;

    const existingList = getValues('itemDataList');

    // 1. 기존 아이템이 있는지 확인 (기타품목 추가 시 다른 상품과 혼합 불가)
    if (existingList.length > 0) {
      handleModal({
        isOpen: true,
        type: 'warning',
        contents:
          '기타품목은 다른 제품과 함께 추가할 수 없습니다.\n다른 제품을 먼저 삭제한 후 추가해주세요.',
        depth: 1,
        callback: () => {
          // 확인 눌렀을 때 아무것도 하지 않음
        },
      });
      return;
    }

    // 2. 과세/영세 기타품목 중복 확인 (같은 세금 타입이 이미 있으면 안 됨)
    const existingEtcItem = existingList.find(
      (item) =>
        [99999999, 99999998].includes(item.productId) &&
        item.taxType === taxType,
    );

    if (existingEtcItem) {
      const etcTypeLabel = taxType === 'T' ? '과세' : '영세';
      handleModal({
        isOpen: true,
        type: 'warning',
        contents: `기타품목(${etcTypeLabel})은 1개만 추가할 수 있습니다.`,
        depth: 1,
      });
      return;
    }

    const newItem = {
      ...defaultSaleItem,
      ...data,
      inventoryId: null,
      payAmount: '',
      color: '기타',
      side: 'Lt',
      warrantyPeriod: '0',
      taxType: taxType,
    };

    setValue('itemDataList', [...existingList, newItem]);
  };

  // 기타품목(과세)
  const handleSelectEtcTaxable = async () => {
    try {
      const result = await refetchEtcTaxable();
      if (result.data) {
        const existingList = getValues('itemDataList');

        // 다른 제품이 있으면 확인 모달 표시
        if (existingList.length > 0) {
          handleModal({
            isOpen: true,
            type: 'warning',
            contents:
              '기타품목(과세)은 다른 제품과 함께 추가할 수 없습니다.\n다른 제품을 먼저 삭제한 후 추가하시겠습니까?',
            depth: 1,
            callback: () => {
              // 확인 눌렀을 때: 기존 품목 초기화 후 기타품목 추가
              const newItem = {
                ...defaultSaleItem,
                ...result.data,
                inventoryId: null,
                payAmount: '',
                color: '기타',
                side: 'Lt',
                warrantyPeriod: '0',
                taxType: 'T',
              };
              setValue('itemDataList', [newItem]);
            },
          });
        } else {
          // 다른 제품이 없으면 바로 추가
          addEtcItem(result.data, 'T');
        }
      }
    } catch (error) {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: (error as Error).message || '기타품목 조회 실패',
        depth: 1,
      });
    }
  };

  // 기타품목(영세)
  const handleSelectEtcZeroRated = async () => {
    try {
      const result = await refetchEtcZeroRated();
      if (result.data) {
        const existingList = getValues('itemDataList');

        // 다른 제품이 있으면 확인 모달 표시
        if (existingList.length > 0) {
          handleModal({
            isOpen: true,
            type: 'warning',
            contents:
              '기타품목(영세)은 다른 제품과 함께 추가할 수 없습니다.\n다른 제품을 먼저 삭제한 후 추가하시겠습니까?',
            depth: 1,
            callback: () => {
              // 확인 눌렀을 때: 기존 품목 초기화 후 기타품목 추가
              const newItem = {
                ...defaultSaleItem,
                ...result.data,
                inventoryId: null,
                payAmount: '',
                color: '기타',
                side: 'Lt',
                warrantyPeriod: '0',
                taxType: 'Z',
              };
              setValue('itemDataList', [newItem]);
            },
          });
        } else {
          // 다른 제품이 없으면 바로 추가
          addEtcItem(result.data, 'Z');
        }
      }
    } catch (error) {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: (error as Error).message || '기타품목 조회 실패',
        depth: 1,
      });
    }
  };

  // 추가된 상품(재고) 삭제
  const btnDeleteInventory = (idx: number) => {
    const list = getValues('itemDataList').filter((_, idx2) => idx !== idx2);

    setValue('itemDataList', list);
  };

  /** 선결제(재고없음) 행만 바로 아래 복제 */
  const btnCopyInventory = (idx: number) => {
    const list = [...getValues('itemDataList')];
    const cloned = clonePresaleItemRow(list[idx]);
    if (!cloned) {
      return;
    }
    list.splice(idx + 1, 0, cloned);
    setValue('itemDataList', list);
  };

  const btnOrders = () => {
    if (franchiseId) {
      const url = `${process.env.PUBLIC_URL}/order/register?f=${franchiseId}`;
      window.open(url, '_blank');
    }
  };

  useEffect(() => {
    if (!getValues('basicData.saleId')) {
      setValue('basicData.saleDate', dayjs().format('YYYY-MM-DDTHH:mm:ss'));
    }
  }, [setValue]);

  return (
    <div className="card mycard mt-20px">
      <div className="card-body">
        <div className="d-flex align-items-end justify-content-between mb-15px">
          <div className="table_stats m-0">기본정보</div>
          {/* <button className="btn btn-primary w-80px" onClick={btnOrders}>
            상품 주문
          </button> */}
        </div>
        <table className="table table-bordered my_table mw-unset m-0">
          <colgroup>
            <col style={{ width: '120px' }} />
            <col />
          </colgroup>
          <tbody>
            <tr>
              <th>
                판매 일시<span className="required">*</span>
              </th>
              <td className="p-5px">
                <SingleDatepicker
                  format={'datetime-local'}
                  value={watch('basicData.saleDate')}
                  onChange={(date) => setValue('basicData.saleDate', date)}
                  disabled={!!getValues('basicData.saleId')}
                />
              </td>
            </tr>
            <tr>
              <th>
                구분<span className="required">*</span>
              </th>
              <td className="p-5px">
                <div className="d-flex flex-center-between flex-wrap gap-2 ">
                  <div className="d-flex align-items-center gap-2 flex-wrap">
                    <button
                      className="btn btn-light color-3 w-80px btn_sm "
                      onClick={btnSelectInventory}
                      disabled={!!getValues('basicData.saleId')}
                    >
                      재고 선택
                    </button>
                    <button
                      className="btn btn-outline-success color-3 btn_sm"
                      onClick={btnNewOrder}
                      disabled={!!getValues('basicData.saleId')}
                    >
                      재고없음(선결제)
                    </button>
                  </div>
                  <div className="other_btns_wrap px-4px mo">
                    <span className="f-medium f-15 me-5px t-nowrap">
                      기타결제
                    </span>
                    <button
                      className="btn btn-outline-blue color-3 me-4px"
                      onClick={handleSelectEtcTaxable}
                      disabled={!!getValues('basicData.saleId')}
                    >
                      과세
                    </button>
                    <button
                      className="btn btn-outline-lightblue color-3"
                      onClick={handleSelectEtcZeroRated}
                      disabled={!!getValues('basicData.saleId')}
                    >
                      배터리
                    </button>
                  </div>
                </div>
              </td>
            </tr>
            <tr className="borderline">
              <th>총 판매액/수량</th>
              <td className="p-5px">
                <div className="d-flex align-items-center gap-5px flex-wrap">
                  <div className="d-flex align-items-center flex-row gap-5px">
                    <InputNumberC
                      value={(watch('itemDataList') as any[]).reduce<number>(
                        (acc: number, cur) => acc + Number(cur.payAmount),
                        0,
                      )}
                      onChange={() => {}}
                      disabled
                    />
                    <span className="f-15 color-222">원</span>
                    <span className="f-15 color-222">/</span>
                  </div>
                  <div className="d-flex align-items-center flex-row gap-5px">
                    <InputNumberC
                      value={watch('itemDataList').length}
                      onChange={() => {}}
                      disabled
                    />
                    <span className="f-15 color-222">개</span>
                  </div>
                </div>
              </td>
            </tr>
            {watch('itemDataList').map((itemData, idx) => (
              <>
                <tr>
                  <th>상품 정보</th>
                  <td className="p-5px">
                    <div className="tokens_outer flex-wrap">
                      <ul className="tokens_list mobile">
                        <li>
                          <div>{itemData.productName}</div>
                          {!itemData.inventoryId && (
                            <button
                              type="button"
                              className="btn btn-light color-2 btn_sm ms-5px"
                              onClick={() => btnCopyInventory(idx)}
                            >
                              복사
                            </button>
                          )}
                          <button
                            className="btn btn-default p-0"
                            onClick={() => btnDeleteInventory(idx)}
                            disabled={!!getValues('basicData.saleId')}
                          >
                            <img
                              className="m-0"
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/btn_del_send2.png'
                              }
                              alt=""
                            />
                          </button>
                        </li>
                      </ul>
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>
                    판매 예정액<span className="required">*</span>
                  </th>
                  <td className="p-5px">
                    <div className="d-flex align-items-center gap-5px">
                      <InputNumberUc
                        control={control}
                        name={`itemDataList.${idx}.payAmount`}
                        disabled={getValues('payData.payItemDataList')?.some(
                          (p) => !p.payStatus,
                        )}
                        isAllowed={(values) => {
                          const productId = getValues(
                            `itemDataList.${idx}.productId`,
                          );
                          // 특정 productId(99999999, 99999998)일 때 최대값 300,000으로 제약
                          if ([99999999, 99999998].includes(productId)) {
                            return (values.floatValue ?? 0) <= 300000;
                          }
                          return true;
                        }}
                        placeholder={
                          [99999999, 99999998].includes(
                            getValues(`itemDataList.${idx}.productId`),
                          )
                            ? '최대 30만원'
                            : undefined
                        }
                      />
                      <span className="f-15 color-222">원</span>
                    </div>
                  </td>
                </tr>
                {![99999999, 99999998].includes(
                  getValues(`itemDataList.${idx}.productId`),
                ) && (
                  <tr>
                    <th>시리얼번호</th>
                    <td className="p-5px">
                      <InputTextareaUc
                        control={control}
                        name={`itemDataList.${idx}.serialNumber`}
                        disabled
                      />
                    </td>
                  </tr>
                )}
                {![99999999, 99999998].includes(
                  getValues(`itemDataList.${idx}.productId`),
                ) && (
                  <tr>
                    <th>
                      방향
                      {watch(`itemDataList.${idx}.hideSide`) === '' ||
                      watch(`itemDataList.${idx}.hideSide`) === null ||
                      watch(`itemDataList.${idx}.hideSide`) === '-' ? (
                        ''
                      ) : (
                        <span className="required">*</span>
                      )}
                    </th>
                    <td>
                      <div className="d-flex gap-15px">
                        {watch(`itemDataList.${idx}.hideSide`) === '' ||
                        watch(`itemDataList.${idx}.hideSide`) === null ||
                        watch(`itemDataList.${idx}.hideSide`) === '-' ? (
                          <span className="f-15 color-222">선택없음</span>
                        ) : (
                          <InputRadioUc
                            control={control}
                            name={`itemDataList.${idx}.side`}
                            options={[
                              {
                                label: '선택',
                                id: `radioRt${idx}`,
                                value: '',
                                checked:
                                  watch(`itemDataList.${idx}.side`) === '',
                              },
                              {
                                label: 'Rt',
                                id: `radioRt${idx}`,
                                value: 'Rt',
                                checked:
                                  watch(`itemDataList.${idx}.side`) === 'Rt',
                              },
                              {
                                label: 'Lt',
                                id: `radioLt${idx}`,
                                value: 'Lt',
                                checked:
                                  watch(`itemDataList.${idx}.side`) === 'Lt',
                              },
                            ]}
                          />
                        )}
                      </div>
                    </td>
                  </tr>
                )}
                {![99999999, 99999998].includes(
                  getValues(`itemDataList.${idx}.productId`),
                ) && (
                  <tr>
                    <th>
                      색상<span className="required">*</span>
                    </th>
                    <td className="p-5px">
                      {/* <InputSelectUc
                        control={control}
                        name={`itemDataList.${idx}.color`}
                      >
                        <option value="" hidden>
                          선택
                        </option>
                        <option value="Beige">Beige</option>
                        <option value="Black">Black</option>
                        <option value="Red">Red</option>
                        <option value="Blue">Blue</option>
                      </InputSelectUc> */}
                      <InputTextareaUc
                        control={control}
                        name={`itemDataList.${idx}.color`}
                      />
                    </td>
                  </tr>
                )}
                {![99999999, 99999998].includes(
                  getValues(`itemDataList.${idx}.productId`),
                ) && (
                  <tr className="borderline">
                    <th>보증일</th>
                    <td className="p-5px">
                      <div className="d-flex align-items-center gap-10px flex-wrap">
                        <div className="d-flex align-items-center flex-row">
                          <InputNumberUc
                            // className={'w-280px'}
                            control={control}
                            name={`itemDataList.${idx}.warrantyPeriod`}
                          />
                          <span className="ms-5px">개월</span>
                        </div>
                        |
                        <span className="f-15 color-222">
                          {/* 완납 전 만료일은 비운다. 완납 후에는 그 결제 일시 + 보증개월 */}
                          {formatSaleWarrantyEndDate(
                            watch('payData'),
                            watch('itemDataList'),
                            watch(`itemDataList.${idx}.warrantyPeriod`),
                          )}
                        </span>
                      </div>
                    </td>
                  </tr>
                )}
              </>
            ))}
            <tr>
              <th>인도예정일</th>
              <td className="p-5px">
                <SingleDatepicker
                  format={'date'}
                  value={watch('basicData.deliveryDate')}
                  onChange={(date) => setValue('basicData.deliveryDate', date)}
                />
              </td>
            </tr>
            <tr className="h-85px">
              <th>참고</th>
              <td className="p-5px">
                <InputTextareaUc
                  className="h-74px"
                  control={control}
                  name={'basicData.comment'}
                />
              </td>
            </tr>
          </tbody>
        </table>
        <div className="flex-center-end mt-20px">
          <button
            className="btn btn-primary color-3 w-60px btn_sm"
            onClick={() => {
              if (
                watch('itemDataList').some(
                  (item) =>
                    item.side === '' &&
                    !(
                      item.hideSide === '' ||
                      item.hideSide === null ||
                      item.hideSide === '-'
                    ),
                )
              ) {
                handleModal({
                  isOpen: true,
                  type: 'alert',
                  contents: '방향을 선택해주세요.',
                });
                return;
              }
              btnSave();
            }}
          >
            저장
          </button>
          <button
            className="btn btn-light color-4 w-60px btn_sm ms-5px"
            onClick={btnCancel}
          >
            취소
          </button>
        </div>
      </div>
    </div>
  );
}

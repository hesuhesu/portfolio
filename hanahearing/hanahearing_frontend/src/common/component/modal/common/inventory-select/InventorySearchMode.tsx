import React, { useEffect } from 'react';
import {
  Control,
  UseFormHandleSubmit,
  UseFormSetValue,
  UseFormWatch,
} from 'react-hook-form';
import { InventoryElementType } from '../../../../../page/product/management/interface/inventory';
import { SaleInventorySearchParamType } from '../../../../../page/sales/interface';
import InputSelectUc from '../../../fields/select/InputSelectUc';
import InputTextUc from '../../../fields/text/InputTextUc';
import PaginationSub from '../../../pagination/PaginationSub';
import InputCheckUc from '../../../fields/check/InputCheckUc';
import { ReturnDdayBadge } from '../../../../../page/product/management/list/features/modal/features/ReturnDdayBadge';

interface Props {
  atReturns: boolean;

  // Form 제어 관련
  control: Control<SaleInventorySearchParamType>;
  watch: UseFormWatch<SaleInventorySearchParamType>;
  setValue: UseFormSetValue<SaleInventorySearchParamType>;
  handleSubmit: UseFormHandleSubmit<SaleInventorySearchParamType>;

  // 데이터 관련
  franchiseOptionList: any[];
  manufacturerOptionList: any[];
  typeOptionList: any[];
  inventoryList: InventoryElementType[];
  inventoryCount: number;

  // 상태 관련
  selectedItem: InventoryElementType;
  selectedItems: InventoryElementType[];
  selectedInventoryList: number[];

  // 콜백
  clickRow: (item: InventoryElementType) => void;
  onSubmit: () => void;
}

export default function InventorySearchMode({
  atReturns,
  control,
  watch,
  setValue,
  handleSubmit,
  franchiseOptionList,
  manufacturerOptionList,
  typeOptionList,
  inventoryList,
  inventoryCount,
  selectedItem,
  selectedItems,
  selectedInventoryList,
  clickRow,
  onSubmit,
}: Props) {
  useEffect(() => {
    setValue('typeId', null);
  }, [watch('manufacturerId')]);

  return (
    <>
      <form
        className="filter_wrap filter_modal mobile_mod"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="row">
          <div className="col-12">
            <div className="frm_row">
              <label htmlFor="" className="form-label frm_label">
                지점명
              </label>
              <InputSelectUc
                className={'w-180px'}
                control={control}
                name={'franchiseId'}
                disabled
              >
                {franchiseOptionList.map((item: any) => item)}
              </InputSelectUc>
              <label className="form-label frm_label ms-20px mb-0 align-self-center">
                보청기 구분
              </label>
              <InputSelectUc
                className={'w-135px ms-5px'}
                control={control}
                name={'chargingType'}
              >
                <option value="">전체</option>
                <option value="CH">충전형</option>
                <option value="BA">배터리형</option>
              </InputSelectUc>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-12">
            <div className="frm_row">
              <label htmlFor="" className="form-label frm_label">
                검색어
              </label>
              <div className="flex-center-between w-100 mob_search">
                <div className="d-flex align-items-center w-100 ">
                  <InputSelectUc
                    className={'w-180px'}
                    control={control}
                    name={'manufacturerId'}
                  >
                    {manufacturerOptionList.map((item) => item)}
                  </InputSelectUc>
                  <InputSelectUc
                    className={'w-135px ms-5px'}
                    control={control}
                    name={'typeId'}
                    disabled={
                      !watch('manufacturerId') ||
                      (watch('manufacturerId') as any) == ''
                    }
                  >
                    {typeOptionList.map((item) => item)}
                  </InputSelectUc>
                  <InputTextUc
                    className="w-285px ms-5px"
                    control={control}
                    name={'productName'}
                  />
                  <div className="form-check">
                    <InputCheckUc
                      control={control}
                      name={'isOnlyNormal'}
                      options={[
                        {
                          checked: watch('isOnlyNormal'),
                          label: '상담/T/대여 제외',
                          id: 'isOnlyNormalCheck',
                          clickHandler: (flag) =>
                            setValue('isOnlyNormal', flag),
                        },
                      ]}
                    />
                  </div>
                </div>
                <button className="btn btn-success color-2 btn_sm w-80px ms-5px">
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
      </form>

      <div className="divider_modal" />

      <div className="flex-center-between mb-15px">
        <div className="table_stats m-0">
          검색 결과 <span>{inventoryCount}</span>건
        </div>
        <InputSelectUc className="w-100px" control={control} name={'size'}>
          <option value="5">5줄</option>
          <option value="10">10줄</option>
          <option value="20">20줄</option>
        </InputSelectUc>
      </div>

      <div className="table_scroll web_table">
        <table className="table table-bordered my_table">
          <colgroup>
            <col style={{ width: '100px' }} />
            <col className="t_auto" />
            <col style={{ width: '80px' }} />
            <col style={{ width: '80px' }} />
            <col style={{ width: '80px' }} />
            <col style={{ width: '80px' }} />
            <col style={{ width: '80px' }} />
            <col style={{ width: '90px' }} />
            <col style={{ width: '80px' }} />
            <col style={{ width: '80px' }} />
          </colgroup>
          <thead>
            <tr>
              <th rowSpan={2}>제조사</th>
              <th rowSpan={2}>상품명</th>
              <th rowSpan={2}>형태</th>
              <th rowSpan={2}>R/배터리</th>
              <th rowSpan={2}>색상</th>
              <th rowSpan={2}>S.No</th>
              <th rowSpan={2}>구분</th>
              <th rowSpan={2}>반품 D-Day</th>
              <th colSpan={2}>상태</th>
            </tr>
            <tr>
              <th>입고</th>
              <th>판매</th>
            </tr>
          </thead>
          <tbody>
            {inventoryList?.length === 0 ? (
              <tr>
                <td colSpan={10} className="text-center py-5">
                  검색 결과가 없습니다
                </td>
              </tr>
            ) : (
              inventoryList?.map((item, idx) => {
                const isDemo =
                  !item.inventoryOrdersItemId &&
                  item.inventoryRemark === '데모추가_260223';

                const isSelected =
                  (item.inventoryId != null &&
                    item.inventoryId === selectedItem?.inventoryId) ||
                  (item.inventoryId != null &&
                    selectedInventoryList?.includes(item.inventoryId)) ||
                  selectedItems?.some(
                    (i) =>
                      i.inventoryId != null &&
                      i.inventoryId === item.inventoryId,
                  );

                return (
                  <tr
                    className={`pointer ${
                      !atReturns
                        ? isSelected
                          ? 'grey'
                          : ''
                        : isDemo
                          ? isSelected
                            ? 'selected_unavailable'
                            : 'unavailable'
                          : isSelected
                            ? 'grey'
                            : ''
                    }`}
                    onClick={() => clickRow(item)}
                  >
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
                      <ReturnDdayBadge returnDday={item.returnDday} />
                    </td>
                    <td className="text-center">
                      {item.inventoryStatusIncoming == '1'
                        ? '입고 대기'
                        : item.inventoryStatusIncoming == '2'
                          ? '입고 완료'
                          : ''}
                    </td>
                    <td className="text-center">
                      {item.inventoryStatusSale == '1'
                        ? '판매 가능'
                        : item.inventoryStatusSale == '2'
                          ? '판매 대기'
                          : item.inventoryStatusSale == '3'
                            ? '판매 완료'
                            : item.inventoryStatusSale == '4'
                              ? '반품 대기'
                              : item.inventoryStatusSale == '5'
                                ? '반품 완료'
                                : ''}
                    </td>
                  </tr>
                );
              })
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
        {inventoryList?.length === 0 ? (
          <tbody>
            <tr>
              <td colSpan={2} className="text-center py-5">
                검색 결과가 없습니다
              </td>
            </tr>
          </tbody>
        ) : (
          inventoryList?.map((item, idx) => (
            <tbody
              className={`pointer ${
                (item.inventoryId != null &&
                  item.inventoryId === selectedItem?.inventoryId) ||
                (item.inventoryId != null &&
                  selectedInventoryList?.includes(item.inventoryId)) ||
                selectedItems?.some(
                  (i) =>
                    i.inventoryId != null && i.inventoryId === item.inventoryId,
                )
                  ? 'grey'
                  : ''
              }`}
              onClick={() => clickRow(item)}
            >
              <tr>
                <th>제조사</th>
                <td className="p-5px">{item.manufacturerName}</td>
              </tr>
              <tr>
                <th>상품명</th>
                <td className="p-5px">{item.productName}</td>
              </tr>
              <tr>
                <th>형태</th>
                <td className="p-5px">{item.hearingAidTypeName}</td>
              </tr>
              <tr>
                <th>R/배터리</th>
                <td className="p-5px">{item.hearingAidBattery}</td>
              </tr>
              <tr>
                <th>색상</th>
                <td className="p-5px">{item.color}</td>
              </tr>
              <tr>
                <th>S.No</th>
                <td className="p-5px">{item.serialNumber}</td>
              </tr>
              <tr>
                <th>구분</th>
                <td className="p-5px">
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
              </tr>
              <tr>
                <th>반품 D-Day</th>
                <td className="p-5px">
                  <ReturnDdayBadge returnDday={item.returnDday} />
                </td>
              </tr>
              <tr>
                <th>상태 | 입고</th>
                <td className="p-5px">
                  {item.inventoryStatusIncoming == '1'
                    ? '입고 대기'
                    : item.inventoryStatusIncoming == '2'
                      ? '입고 완료'
                      : ''}
                </td>
              </tr>
              <tr>
                <th>상태 | 판매</th>
                <td className="p-5px">
                  {item.inventoryStatusSale == '1'
                    ? '판매 가능'
                    : item.inventoryStatusSale == '2'
                      ? '판매 대기'
                      : item.inventoryStatusSale == '3'
                        ? '판매 완료'
                        : item.inventoryStatusSale == '4'
                          ? '반품 대기'
                          : item.inventoryStatusSale == '5'
                            ? '반품 완료'
                            : ''}
                </td>
              </tr>
            </tbody>
          ))
        )}
      </table>

      <PaginationSub
        totalCount={inventoryCount}
        currentPage={watch('page')}
        onChangeCallback={(i) => setValue('page', i)}
        limit={watch('size')}
      />
    </>
  );
}

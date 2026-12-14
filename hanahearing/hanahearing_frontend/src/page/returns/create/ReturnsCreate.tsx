import React, { useEffect } from 'react';
import EmptyTr from '../../../common/component/EmptyTr';
import DisplayNumber from '../../../common/component/fields/number/DisplayNumber';
import dayjs from 'dayjs';
import {
  defaultReturnsDetail,
  ReturnsCreateItemFormType,
  ReturnsDetailType,
} from '../interface';
import { useAtomValue } from 'jotai/index';
import {
  franchiseIdAtom,
  franchiseNameAtom,
  jwtInfo,
} from '../../../common/state';
import { useModal } from '../../../common/hooks/useModal';
import useGoToNavigation from '../../../common/hooks/useGoNavigation';
import InventorySelectInner from '../../../common/component/modal/common/InventorySelectInner';
import { InventoryElementType } from '../../product/management/interface/inventory';
import { isReturnDdayExpired } from '../../product/management/list/features/modal/features/ReturnDdayBadge';
import { useForm } from 'react-hook-form';
import InputTextUc from '../../../common/component/fields/text/InputTextUc';
import useInsertReturns from './hooks/useInsertReturns';
import { getReturnsInventoryApi } from '../../../api/returns';
import { getReturnsInventorySelectionError } from './utils/returnsInventorySelect';
import { formatReturnsItemTypeLabel } from '../utils/returnsItemTypeLabel';
import { serializeReturnsRemark } from '../utils/returnsRemarkFormat';

export default function ReturnsCreate() {
  const jwt = useAtomValue(jwtInfo);
  const { handleModal, resetModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  const franchiseId = useAtomValue(franchiseIdAtom) ?? 0;
  const franchiseName = useAtomValue(franchiseNameAtom);

  const detailForm = useForm<ReturnsDetailType>({
    defaultValues: defaultReturnsDetail,
  });
  const itemListForm = useForm<{ itemList: ReturnsCreateItemFormType[] }>({
    defaultValues: { itemList: [] },
  });

  // 헤더의 가맹점 정보 세팅
  useEffect(() => {
    if (franchiseId !== 0) {
      detailForm.reset({
        ...detailForm.getValues(),
        franchiseId: franchiseId,
        franchiseName: franchiseName,
        returnsType: 'N',
      });

      itemListForm.reset();
    }
  }, [franchiseId]);

  // 재고 선택 버튼
  const btnInventory = () => {
    handleModal({
      isOpen: true,
      type: '',
      contents: (
        <InventorySelectInner
          atReturns
          btnSelect2={async (dataList: InventoryElementType[]) => {
            if (dataList.length === 0) {
              handleModal({
                isOpen: true,
                contents: '재고를 선택해주세요.',
                type: 'alert',
                depth: 2,
              });

              return;
            }

            if (
              dataList.some(
                (data) =>
                  !data.inventoryOrdersItemId &&
                  data.inventoryRemark === '데모추가_260223',
              )
            ) {
              handleModal({
                isOpen: true,
                contents: '반품 할 수 없는 데모 재고가 있습니다.',
                type: 'alert',
                depth: 2,
              });

              return;
            }

            const selectionError = getReturnsInventorySelectionError(dataList);
            if (selectionError) {
              handleModal({
                isOpen: true,
                contents: selectionError,
                type: 'alert',
                depth: 2,
              });

              return;
            }

            if (dataList.some((data) => isReturnDdayExpired(data.returnDday))) {
              handleModal({
                isOpen: true,
                contents: '반품 가능 기한이 만료되었습니다',
                type: 'alert',
                depth: 2,
              });

              return;
            }

            try {
              const returnsItems = await Promise.all(
                dataList
                  .filter((item) => item.inventoryId != null)
                  .map((item) =>
                    getReturnsInventoryApi(item.inventoryId!).then(
                      (res) => res.data.result,
                    ),
                  ),
              );

              itemListForm.setValue('itemList', [
                ...itemListForm.getValues('itemList'),
                ...returnsItems.map((item) => ({
                  ...item,
                  courierCompany: '',
                  trackingNumber: '',
                  remarkNote: '',
                })),
              ]);
              resetModal(1);
            } catch (error) {
              handleModal({
                isOpen: true,
                type: 'alert',
                contents: '재고 정보를 불러오는 중 오류가 발생했습니다.',
              });
            }
          }}
          selectedInventoryList={itemListForm
            .watch('itemList')
            .map((item) => item.inventoryId)}
        />
      ),
      title: '재고 선택',
      className: 'my_modal',
      modalSize: 'xl',
    });
  };

  // 등록 버튼 — warning 확인 callback은 mutate만 사용 (mutateAsync 시 confirm finally의 resetModal이 성공 모달을 지움)
  const { mutate: mutateInsertReturns } = useInsertReturns();
  const btnSave = () => {
    if (itemListForm.getValues('itemList').length === 0) {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: '재고를 선택해주세요.',
      });

      return;
    }

    handleModal({
      isOpen: true,
      type: 'warning',
      contents: (
        <>
          비고란에 택배사와 송장번호를 입력해주세요
          <br />
          입력하지 않아 제품추적이 불가능할 경우 불이익이 있을 수 있습니다.
        </>
      ),
      callback: () => {
        const itemList = itemListForm.getValues('itemList');

        mutateInsertReturns({
          ...detailForm.getValues(),
          returnsItemData: itemList.map(
            ({ inventoryId, courierCompany, trackingNumber, remarkNote }) => ({
              inventoryId,
              remark: serializeReturnsRemark(
                courierCompany,
                trackingNumber,
                remarkNote,
              ),
            }),
          ),
        });
      },
    });
  };

  // 취소 버튼
  const btnCancel = () => {
    handleModal({
      isOpen: true,
      type: 'warning',
      contents: '취소하시겠습니까?',
      callback: () => goToNavigation('returns/management', {}, false),
    });
  };

  return (
    <>
      <h3 className="page_title mb-20px">R 등록</h3>

      <div className="card mycard mb-20px">
        <div className="card-body">
          <div className="d-flex align-items-start justify-content-between">
            <h3 className="card_heading">기본정보</h3>
          </div>

          <div className="table_scroll mt-20px">
            <table className="table table-bordered my_table">
              <colgroup>
                <col style={{ width: '200px' }} />
                <col style={{ width: '600px' }} />
                <col style={{ width: '200px' }} />
                <col style={{ width: '600px' }} />
              </colgroup>
              <tbody>
                <tr>
                  <th>R 번호</th>
                  <td></td>
                  <th>R 요청일</th>
                  <td>{dayjs().format('YYYY-MM-DD')}</td>
                </tr>
                <tr>
                  <th>담당자</th>
                  <td>{jwt?.name}</td>
                  <th>센터명</th>
                  <td>{detailForm.getValues('franchiseName')}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="card mycard mb-20px">
        <div className="card-body">
          <div className="d-flex align-items-center justify-content-between">
            <h3 className="card_heading">R 목록</h3>
            <button
              className="btn btn-light color-3 w-80px btn_sm"
              onClick={btnInventory}
            >
              재고 선택
            </button>
          </div>
          <div className="table_scroll mt-20px">
            <table className="table table-bordered my_table">
              <colgroup>
                {/*상품코드*/}
                <col style={{ width: '180px' }} />
                {/*상품명*/}
                <col />
                {/*시리얼 번호*/}
                <col style={{ width: '270px' }} />
                {/*종류*/}
                <col style={{ width: '120px' }} />
                {/*결제 금액(원)*/}
                {jwt?.role !== '3' && <col style={{ width: '160px' }} />}
                {/*주문일자*/}
                <col style={{ width: '150px' }} />
                {/*택배사*/}
                <col style={{ width: '120px' }} />
                {/*송장번호*/}
                <col style={{ width: '160px' }} />
                {/*비고*/}
                <col style={{ width: '200px' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>상품코드</th>
                  <th>상품명</th>
                  <th>시리얼 번호</th>
                  <th>종류</th>
                  {jwt?.role !== '3' && <th>결제 금액(원)</th>}
                  <th>주문일자</th>
                  <th>택배사</th>
                  <th>송장번호</th>
                  <th>비고</th>
                </tr>
              </thead>
              <tbody>
                {itemListForm.watch('itemList').length === 0 ? (
                  <EmptyTr msg={'재고를 선택해주세요.'} />
                ) : (
                  <>
                    {itemListForm.watch('itemList').map((item, idx) => (
                      <tr>
                        <td className="text-center">
                          {item.productData.productCode}
                        </td>
                        <td>{item.productData.productName}</td>
                        <td className="text-center">{item.serialNumber}</td>
                        <td className="text-center">
                          {formatReturnsItemTypeLabel(item.productData)}
                        </td>
                        {jwt?.role !== '3' && (
                          <td className="text-end">
                            <DisplayNumber
                              value={
                                item.ordersItemPurchaseUnitPrice +
                                item.hearingAidRoyalty
                              }
                            />
                          </td>
                        )}
                        <td className="text-center">
                          {item.ordersData?.ordersAt ?? '-'}
                        </td>
                        <td>
                          <InputTextUc
                            control={itemListForm.control}
                            name={`itemList.${idx}.courierCompany`}
                          />
                        </td>
                        <td>
                          <InputTextUc
                            control={itemListForm.control}
                            name={`itemList.${idx}.trackingNumber`}
                          />
                        </td>
                        <td>
                          <InputTextUc
                            control={itemListForm.control}
                            name={`itemList.${idx}.remarkNote`}
                          />
                        </td>
                      </tr>
                    ))}
                    {jwt?.role !== '3' && (
                      <tr className="sum">
                        <td
                          className="text-center"
                          colSpan={4}
                          style={{ fontWeight: '600' }}
                        >
                          매출취소 금액
                        </td>
                        <td className="text-end">
                          <DisplayNumber
                            value={itemListForm
                              .watch('itemList')
                              .reduce(
                                (acc, cur) =>
                                  acc +
                                  cur.ordersItemPurchaseUnitPrice +
                                  cur.hearingAidRoyalty,
                                0,
                              )}
                          />
                        </td>
                        <td colSpan={4}></td>
                      </tr>
                    )}
                  </>
                )}
              </tbody>
            </table>
          </div>

          <div className="d-flex align-items-start justify-content-end mt-20px">
            <div className="w-100 d-flex align-items-center justify-content-end">
              <button
                className="btn btn-primary color-3 w-90px btn_md"
                onClick={btnSave}
              >
                등록
              </button>
              <button
                className="btn btn-light color-4 w-90px btn_md ms-5px"
                onClick={btnCancel}
              >
                취소
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

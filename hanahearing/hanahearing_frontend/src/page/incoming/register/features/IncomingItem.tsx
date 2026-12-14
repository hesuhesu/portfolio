import { useAtomValue } from 'jotai';
import { useEffect, useRef, useState } from 'react';
import EmptyTr from '../../../../common/component/EmptyTr';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import { useModal } from '../../../../common/hooks/useModal';
import { jwtInfo } from '../../../../common/state';
import { PostIncomingApiForm } from '../../interface/management';
import { GetIncomingOrdersIdOrderItemsForm } from '../../interface/register';
import { usePostIncoming } from '../hooks/usePostIncoming';

const IncomingItem = ({
  registerParams,
  getIncomingOrdersIdOrderItems,
  setRegisterParams,
  sectionTitle = '입고 품목',
  catalogSeedIds,
  onConsumeCatalogSeed,
  postToHq = false,
}: {
  registerParams: PostIncomingApiForm;
  getIncomingOrdersIdOrderItems: GetIncomingOrdersIdOrderItemsForm;
  setRegisterParams: React.Dispatch<React.SetStateAction<PostIncomingApiForm>>;
  sectionTitle?: string;
  /** 상품조회 모달에서 추가된 행의 inventoryId — 체크 표시 동기화 */
  catalogSeedIds?: number[];
  onConsumeCatalogSeed?: () => void;
  /** true: POST /api/incoming/hq (본부 입고 등록) */
  postToHq?: boolean;
}) => {
  const jwt = useAtomValue(jwtInfo);
  const { goToNavigation } = useGoToNavigation();
  const { handleModal } = useModal();
  const { mutate: postIncoming } = usePostIncoming(postToHq);

  const [selectedItems, setSelectedItems] = useState<number[]>([]);
  const registerParamsRef = useRef(registerParams);
  registerParamsRef.current = registerParams;

  useEffect(() => {
    if (!catalogSeedIds?.length) return;
    setSelectedItems((prev) =>
      Array.from(new Set([...prev, ...catalogSeedIds])),
    );
    onConsumeCatalogSeed?.();
  }, [catalogSeedIds, onConsumeCatalogSeed]);

  // const { checkedItems, isCheck, isAllCheck, clickCheck, clickAllCheck } =
  //   useCheckboxHandler(
  //     getIncomingOrdersIdOrderItems?.pendingItemList || [],
  //     'inventoryId',
  //   );

  // 현재 페이지의 모든 inventoryId 리스트
  const currentPageItemIds =
    getIncomingOrdersIdOrderItems?.pendingItemList.map(
      (item) => item.inventoryId,
    ) || [];

  // 전체 선택 체크 여부
  const isAllSelected = currentPageItemIds.every((id) =>
    selectedItems.includes(id),
  );

  const handleCheckboxChange = (inventoryId: number, isChecked: boolean) => {
    const selectedItem = getIncomingOrdersIdOrderItems?.pendingItemList.find(
      (item) => item.inventoryId === inventoryId,
    );

    setSelectedItems((prevSelected) =>
      isChecked
        ? [...prevSelected, inventoryId]
        : prevSelected.filter((id) => id !== inventoryId),
    );

    setRegisterParams((prev) => {
      const existsItem = prev.inventoryList.find(
        (item) => item.inventoryId === inventoryId,
      );

      // 체크 시: 없으면 추가, 있으면 그대로 유지
      if (isChecked) {
        if (!existsItem && selectedItem) {
          return {
            ...prev,
            inventoryList: [
              ...prev.inventoryList,
              {
                ...selectedItem,
                serialNumber: '',
                inventoryType: '1',
                franchiseId: prev.franchiseId,
              },
            ],
          };
        }
        return prev;
      }

      // 체크 해제 시: API 요청 대상에서 제외
      return {
        ...prev,
        inventoryList: prev.inventoryList.filter(
          (item) => item.inventoryId !== inventoryId,
        ),
      };
    });
  };

  const handleSelectAllChange = (isChecked: boolean) => {
    const selectedItemList =
      getIncomingOrdersIdOrderItems?.pendingItemList || [];

    setSelectedItems((prevSelected) => {
      if (isChecked) {
        const newSelection = [
          ...Array.from(new Set([...prevSelected, ...currentPageItemIds])),
        ];

        setRegisterParams((prev) => {
          const newItems = selectedItemList
            .filter(
              (item) =>
                currentPageItemIds.includes(item.inventoryId) &&
                !prev.inventoryList.find(
                  (inv) => inv.inventoryId === item.inventoryId,
                ),
            )
            .map((item) => ({
              ...item,
              inventoryType: '1', // ✅ 기본값 반드시 추가
              serialNumber: '',
              franchiseId: prev.franchiseId,
            }));

          return {
            ...prev,
            inventoryList: [...prev.inventoryList, ...newItems],
          };
        });

        return newSelection;
      } else {
        const deselectedIds = currentPageItemIds;
        setRegisterParams((prev) => ({
          ...prev,
          inventoryList: prev.inventoryList.filter((item) => {
            const id = item.inventoryId;
            if (id == null) return true;
            return !deselectedIds.includes(id);
          }),
        }));
        return prevSelected.filter((id) => !deselectedIds.includes(id));
      }
    });
  };

  const isChecked = (inventoryId: number) =>
    selectedItems.includes(inventoryId);

  const handleIncomingRegister = () => {
    const payload = registerParamsRef.current;
    const selectedSet = new Set(selectedItems);
    const inventoryList = (payload.inventoryList ?? []).filter(
      (i) => i.inventoryId != null && selectedSet.has(i.inventoryId),
    );
    if (inventoryList.length === 0) {
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '입고할 항목을 하나라도 체크 후 등록해주세요!',
        type: 'error',
      });
      return;
    }

    const listForApi = postToHq
      ? inventoryList.map((i) => ({
          ...i,
          inventoryId: null,
          ordersItemId: null,
        }))
      : inventoryList.map((i) => ({ ...i }));

    postIncoming(
      { ...payload, inventoryList: listForApi },
      {
        onSuccess: (res) => {
          if (String(res?.data?.code) === '0000') {
            handleModal({
              isOpen: true,
              title: '입고 등록',
              contents: '입고 등록이 완료되었습니다.',
              type: 'confirm',
              closeAction: () => {
                goToNavigation(
                  postToHq ? 'incoming/search' : 'incoming/management',
                  {},
                  true,
                );
                return;
              },
            });
          }
        },
      },
    );
  };

  const handleCancel = () => {
    handleModal({
      isOpen: true,
      title: '입고 취소',
      contents: '입고 등록을 취소하시겠습니까?',
      type: 'warning',
      callback: () => {
        if (jwt?.role === '1') {
          goToNavigation('incoming/search', {}, true);
          return;
        }
        goToNavigation('incoming/management', {}, true);
      },
    });
  };

  return (
    <div className="card mycard mb-20px">
      <div className="card-body">
        <h3 className="card_heading mb-20px">{sectionTitle}</h3>

        <div className="table_scroll mb-25px">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '80px' }} />
              <col style={{ width: '160px' }} />
              <col style={{ width: '160px' }} />
              <col style={{ width: '160px' }} />
              <col style={{ width: '120px' }} />
              <col style={{ width: 'auto' }} />
              {/*<col style={{ width: '120px' }} />*/}
              <col style={{ width: '120px' }} />
              <col style={{ width: '200px' }} />
              <col style={{ width: '300px' }} />
            </colgroup>
            <thead>
              <tr>
                <th>
                  <input
                    type="checkbox"
                    className="pointer"
                    checked={isAllSelected}
                    disabled={currentPageItemIds.length === 0}
                    onChange={(e) => handleSelectAllChange(e.target.checked)}
                  />
                </th>
                <th className="border-blue-bottom">
                  입고 구분
                  <span className="text-with-circle" />
                </th>
                <th>상품코드</th>
                <th>제조사</th>
                <th>분류</th>
                <th>상품명</th>
                {/*<th>방향</th>*/}
                <th className="border-blue-bottom">
                  색상
                  <span className="text-with-circle" />
                </th>
                <th className="border-blue-bottom">
                  시리얼 번호
                  <span className="text-with-circle" />
                </th>
                <th className="border-blue-bottom">
                  비고
                  <span className="text-with-circle" />
                </th>
              </tr>
            </thead>
            <tbody>
              {getIncomingOrdersIdOrderItems?.pendingItemList?.length > 0 ? (
                getIncomingOrdersIdOrderItems?.pendingItemList.map((item) => {
                  const checked = isChecked(item.inventoryId);
                  return (
                    <tr key={item.inventoryId}>
                      <td className="text-center">
                        <input
                          className="pointer"
                          type="checkbox"
                          checked={checked}
                          onChange={(e) =>
                            handleCheckboxChange(
                              item.inventoryId,
                              e.target.checked,
                            )
                          }
                        />
                      </td>
                      <td className="text-center px-5px">
                        <select
                          className="form-select form-select-sm pointer"
                          value={
                            registerParams.inventoryList.find(
                              (i) => i.inventoryId === item.inventoryId,
                            )?.inventoryType ?? '1'
                          }
                          disabled={!checked}
                          onChange={(e) => {
                            setRegisterParams((prev) => ({
                              ...prev,
                              inventoryList: prev.inventoryList.map((i) =>
                                i.inventoryId === item.inventoryId
                                  ? { ...i, inventoryType: e.target.value }
                                  : i,
                              ),
                            }));
                          }}
                        >
                          <option value="1">일반</option>
                          <option value="2">T 전용</option>
                          <option value="3">상담용</option>
                          <option value="4">대여용</option>
                        </select>
                      </td>
                      <td className="text-center">{item.productCode ?? '-'}</td>
                      <td className="text-center">
                        {item.manufacturerName ?? '-'}
                      </td>
                      <td className="text-center">
                        {item.categoryName ?? '-'}
                      </td>
                      <td className="text-center">{item.productName ?? '-'}</td>
                      {/*<td className="text-center">{item.earSide ?? '-'}</td>*/}
                      <td className="text-center px-5px">
                        <input
                          type="text"
                          className="form-control form-control-sm"
                          value={
                            registerParams.inventoryList.find(
                              (i) => i.inventoryId === item.inventoryId,
                            )?.color ??
                            item?.color ??
                            ''
                          }
                          disabled={!checked}
                          onChange={(e) => {
                            setRegisterParams((prev) => ({
                              ...prev,
                              inventoryList: prev.inventoryList.map((i) =>
                                i.inventoryId === item.inventoryId
                                  ? { ...i, color: e.target.value }
                                  : i,
                              ),
                            }));
                          }}
                        />
                      </td>
                      <td className="text-center px-5px">
                        <input
                          type="text"
                          className="form-control form-control-sm"
                          value={
                            registerParams.inventoryList.find(
                              (i) => i.inventoryId === item.inventoryId,
                            )?.serialNumber ?? ''
                          }
                          disabled={!checked}
                          onChange={(e) => {
                            setRegisterParams((prev) => ({
                              ...prev,
                              inventoryList: prev.inventoryList.map((i) =>
                                i.inventoryId === item.inventoryId
                                  ? { ...i, serialNumber: e.target.value }
                                  : i,
                              ),
                            }));
                          }}
                        />
                      </td>
                      <td className="text-center px-5px">
                        <input
                          type="text"
                          className="form-control form-control-sm"
                          value={
                            registerParams.inventoryList.find(
                              (i) => i.inventoryId === item.inventoryId,
                            )?.remarks ?? ''
                          }
                          disabled={!checked}
                          onChange={(e) => {
                            setRegisterParams((prev) => ({
                              ...prev,
                              inventoryList: prev.inventoryList.map((i) =>
                                i.inventoryId === item.inventoryId
                                  ? { ...i, remarks: e.target.value }
                                  : i,
                              ),
                            }));
                          }}
                        />
                      </td>
                    </tr>
                  );
                })
              ) : (
                <EmptyTr />
              )}
            </tbody>
          </table>
        </div>

        <div className="row mt-25px">
          <div className="col-4"></div>
          <div className="col-4"></div>
          <div className="col-4 d-flex align-items-center justify-content-end">
            <button
              className="btn btn-primary color-2 w-90px btn_md"
              onClick={handleIncomingRegister}
            >
              입고 등록
            </button>
            <button
              className="btn btn-light color-4 w-90px btn_md ms-5px"
              onClick={handleCancel}
            >
              취소
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IncomingItem;

import BasicInfoHQ from './features/BasicInfoHQ';
import IncomingItem from './features/IncomingItem';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useGetIncomingOrdersIdOrderItems } from './hooks/useGetIncomingOrdersIdOrderItems';
import {
  defaultPostIncomingApiForm,
  InventoryItem,
  PostIncomingApiForm,
} from '../interface/management';
import { GetIncomingOrdersIdOrderItemsForm } from '../interface/register';
import { jwtInfo } from '../../../common/state';
import { useAtomValue } from 'jotai';
import { useModal } from '../../../common/hooks/useModal';
import { buildCatalogPendingAndInventory } from './utils/catalogProductToIncoming';
import { jwtUserIdToNumber } from './utils/jwtUserId';
import type { ProductManagementListElementType } from '../../product/management/interface/list';

type CatalogProductRow = NonNullable<
  ProductManagementListElementType['productData']
>;

const RegisterHQ = () => {
  const jwt = useAtomValue(jwtInfo);
  const { handleModal } = useModal();
  const location = useLocation();
  const initialFranchiseId = location?.state?.franchiseId as number | undefined;

  const [registerParams, setRegisterParams] = useState<PostIncomingApiForm>({
    ...defaultPostIncomingApiForm,
    franchiseId:
      initialFranchiseId != null && initialFranchiseId !== -1
        ? Number(initialFranchiseId)
        : 0,
    userName: jwt?.name ?? null,
    userId: jwtUserIdToNumber(jwt),
  });
  const { data: getIncomingOrdersIdOrderItems } =
    useGetIncomingOrdersIdOrderItems(null);

  const [catalogPendingItems, setCatalogPendingItems] = useState<
    GetIncomingOrdersIdOrderItemsForm['pendingItemList']
  >([]);
  const [catalogSeedIds, setCatalogSeedIds] = useState<number[]>([]);
  const tempInventoryIdRef = useRef(-1);

  const mergedOrderItems: GetIncomingOrdersIdOrderItemsForm = useMemo(
    () => ({
      orderItemList: getIncomingOrdersIdOrderItems?.orderItemList ?? [],
      pendingItemList: [
        ...(getIncomingOrdersIdOrderItems?.pendingItemList ?? []),
        ...catalogPendingItems,
      ],
    }),
    [getIncomingOrdersIdOrderItems, catalogPendingItems],
  );

  const appendCatalogProducts = useCallback(
    (products: CatalogProductRow[]) => {
      const fid = Number(registerParams.franchiseId);
      if (!fid || fid <= 0 || fid === 9999) {
        handleModal({
          isOpen: true,
          type: 'alert',
          title: '알림',
          contents: '가맹점을 먼저 선택해 주세요.',
        });
        return;
      }
      const valid = products.filter((p) => p.productId != null);
      if (valid.length === 0) {
        handleModal({
          isOpen: true,
          type: 'alert',
          title: '알림',
          contents: '품목을 선택해 주세요.',
        });
        return;
      }
      const newPending: GetIncomingOrdersIdOrderItemsForm['pendingItemList'] =
        [];
      const newInv: InventoryItem[] = [];
      const newIds: number[] = [];
      for (const p of valid) {
        tempInventoryIdRef.current -= 1;
        const inventoryId = tempInventoryIdRef.current;
        newIds.push(inventoryId);
        const { pending, inventory } = buildCatalogPendingAndInventory(
          p,
          inventoryId,
          fid,
        );
        newPending.push(pending);
        newInv.push(inventory);
      }
      setCatalogPendingItems((prev) => [...prev, ...newPending]);
      setRegisterParams((prev) => ({
        ...prev,
        inventoryList: [...prev.inventoryList, ...newInv],
      }));
      setCatalogSeedIds(newIds);
    },
    [handleModal, registerParams.franchiseId, setRegisterParams],
  );

  const onConsumeCatalogSeed = useCallback(() => {
    setCatalogSeedIds([]);
  }, []);

  useEffect(() => {
    const fid = location?.state?.franchiseId as number | undefined;
    if (fid != null && fid !== -1) {
      setRegisterParams((prev) => ({
        ...prev,
        franchiseId: Number(fid),
      }));
    }
  }, [location?.state?.franchiseId]);

  /** jwt는 초기 렌더에서 null일 수 있어, 로드 후 userId·userName 반영 */
  useEffect(() => {
    setRegisterParams((prev) => ({
      ...prev,
      userId: jwtUserIdToNumber(jwt),
      userName: jwt?.name ?? prev.userName,
    }));
  }, [jwt]);

  return (
    <>
      <h3 className="page_title mb-20px">본부 입고 등록</h3>
      <BasicInfoHQ
        incomingId={null}
        registerParams={registerParams}
        setRegisterParams={setRegisterParams}
        onAppendCatalogProducts={appendCatalogProducts}
      />
      <IncomingItem
        registerParams={registerParams}
        getIncomingOrdersIdOrderItems={mergedOrderItems}
        setRegisterParams={setRegisterParams}
        sectionTitle=":: 입고 품목"
        catalogSeedIds={catalogSeedIds}
        onConsumeCatalogSeed={onConsumeCatalogSeed}
        postToHq
      />
    </>
  );
};

export default RegisterHQ;

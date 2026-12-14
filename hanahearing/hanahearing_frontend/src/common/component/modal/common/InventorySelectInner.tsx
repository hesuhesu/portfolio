import Modal from 'react-bootstrap/Modal';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import {
  defaultInventoryElement,
  defaultInventoryMap,
  InventoryElementType,
} from '../../../../page/product/management/interface/inventory';
import { useModal } from '../../../hooks/useModal';
import { franchiseIdAtom } from '../../../state';
import { useAtomValue } from 'jotai/index';
import {
  defaultSaleInventorySearchParam,
  SaleInventorySearchParamType,
} from '../../../../page/sales/interface';
import useGetInventory from '../../../../page/product/management/list/features/modal/hooks/useGetInventory';
import { useGetFranchise } from '../../../../page/product/management/list/features/modal/hooks/useGetFranchise';
import { useGetProductListType } from '../../../../page/product/management/list/hooks/useGetProductListType';
import { useGetProductListManufacturer } from '../../../../page/product/management/list/hooks/useGetProductListManufacturer';
import InventorySearchMode from './inventory-select/InventorySearchMode';
import ProductSearchMode from './inventory-select/ProductSearchMode';

interface Props {
  atReturns?: boolean;
  btnSelect?: (data: InventoryElementType) => any; // 단일 선택 선택적
  btnSelect2?: (data: InventoryElementType[]) => any; // 다중 선택 옵션
  selectedInventoryList: number[];
  hidePriceColumn?: boolean;
  hideRadioButtons?: boolean; // 라디오 버튼 숨김 여부
  initialMode?: 'inventory' | 'product'; // 초기 모드
}

export default function InventorySelectInner({
  atReturns,
  btnSelect,
  btnSelect2,
  selectedInventoryList,
  hidePriceColumn,
  hideRadioButtons = false,
  initialMode = 'inventory',
}: Props) {
  const { handleModal, resetModal } = useModal();

  const franchiseId = useAtomValue(franchiseIdAtom);

  const defaultValue = {
    ...defaultSaleInventorySearchParam,
    franchiseId: franchiseId ?? 0,
    chargingType: defaultSaleInventorySearchParam.chargingType ?? '',
  };

  // 검색 필터 파라미터
  const [searchParam, setSearchParam] =
    useState<SaleInventorySearchParamType>(defaultValue);
  const { watch, setValue, control, handleSubmit } = useForm({
    defaultValues: searchParam,
  });

  // 재고 목록 데이터
  const { data: inventoryMapApiData } = useGetInventory(searchParam);
  const inventoryMap = inventoryMapApiData ?? defaultInventoryMap;
  const inventoryList = inventoryMap?.data ?? [];
  const inventoryCount = inventoryMap?.total ?? 0;

  // 가맹점 목록
  const { franchiseOptionList } = useGetFranchise();

  // 제조사 목록
  const { manufacturerOptionList } = useGetProductListManufacturer(
    true,
    '전체',
  );

  // 타입
  const { typeOptionList } = useGetProductListType(
    String(watch('manufacturerId') ?? ''),
    '',
    true,
    '전체',
  );

  useEffect(() => {
    setValue('typeId', null);
  }, [searchParam.manufacturerId]);

  useEffect(() => {
    setValue('page', 1);
    setSearchParam({ ...searchParam, page: 1, size: watch('size') });
  }, [watch('size')]);

  useEffect(() => {
    setSearchParam({ ...searchParam, page: watch('page') });
  }, [watch('page')]);

  const onSubmit = () => {
    setSearchParam(watch());
  };

  // 단일 선택
  const [selectedItem, setSelectedItem] = useState<InventoryElementType>(
    defaultInventoryElement,
  );

  // 다중 선택
  const [selectedItems, setSelectedItems] = useState<InventoryElementType[]>(
    [],
  );

  // 선택 모드 (재고 선택 vs 신규주문)
  const [selectMode, setSelectMode] = useState<'inventory' | 'product'>(
    initialMode,
  );

  const clickRow = (item: InventoryElementType) => {
    if (
      item.inventoryId != null &&
      selectedInventoryList.includes(item.inventoryId)
    ) {
      handleModal({
        isOpen: true,
        type: 'alert',
        depth: 2,
        contents: '이미 선택된 재고입니다.',
      });

      return;
    }

    // 단일 선택용
    if (btnSelect) {
      setSelectedItem(item);
    }

    // 다중 선택용
    if (btnSelect2) {
      setSelectedItems((prev) => {
        const isExist = prev?.some(
          (i) => i.inventoryId != null && i.inventoryId === item.inventoryId,
        );
        if (isExist) {
          return prev?.filter((i) => i.inventoryId !== item.inventoryId);
        } else {
          return [...prev, item];
        }
      });
    }
  };

  return (
    <>
      <Modal.Body>
        {/* 조건부 렌더링: 재고 선택 모드 vs 신규주문 모드 */}
        {selectMode === 'inventory' ? (
          <InventorySearchMode
            atReturns={!!atReturns}
            control={control}
            watch={watch}
            setValue={setValue}
            handleSubmit={handleSubmit}
            franchiseOptionList={franchiseOptionList}
            manufacturerOptionList={manufacturerOptionList}
            typeOptionList={typeOptionList}
            inventoryList={inventoryList}
            inventoryCount={inventoryCount}
            selectedItem={selectedItem}
            selectedItems={selectedItems}
            selectedInventoryList={selectedInventoryList}
            clickRow={clickRow}
            onSubmit={onSubmit}
          />
        ) : (
          <ProductSearchMode
            franchiseId={franchiseId ?? 0}
            btnSelect={btnSelect}
            btnSelect2={btnSelect2}
            resetModal={resetModal}
            hidePriceColumn={hidePriceColumn}
          />
        )}
      </Modal.Body>
      {selectMode === 'inventory' && (
        <Modal.Footer>
          {btnSelect && (
            <button
              className="btn btn-primary color-2 btn_sm w-60px"
              onClick={() => btnSelect(selectedItem)}
            >
              선택
            </button>
          )}
          {btnSelect2 && (
            <button
              className="btn btn-success color-2 btn_sm w-90px ms-2"
              onClick={() => btnSelect2(selectedItems)}
              disabled={selectedItems.length === 0}
            >
              다중 선택
            </button>
          )}
        </Modal.Footer>
      )}
    </>
  );
}

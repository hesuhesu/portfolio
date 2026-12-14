import Left from './features/Left';
import Right from './features/Right';
import useGetProductCategoryAll from './hooks/useGetProductCategoryAll';
import {
  defaultProductCategoryMap,
  ProductCategoryEditType,
} from './interface';
import { TreeNodeType } from '../../../common/component/tree/Tree';
import { useState } from 'react';
import useProductCategoryManufacturer from './hooks/useProductCategoryManufacturer';
import useProductCategoryPlatform from './hooks/useProductCategoryPlatform';
import useProductCategoryType from './hooks/useProductCategoryType';
import useProductCategoryOutput from './hooks/useProductCategoryOutput';
import RightModify from './features/RightModify';
import { useModal } from '../../../common/hooks/useModal';
import RightCreate from './features/RightCreate';
import useProductCategoryBattery from './hooks/useProductCategoryBattery';

export default function ProductCategory() {
  const { handleModal } = useModal();

  // 상품분류 트리 데이터
  const { data: productCategoryMapApiData } = useGetProductCategoryAll();
  const productCategoryMap =
    productCategoryMapApiData ?? defaultProductCategoryMap;

  // 현재 선택된 트리 노드
  const [currentNode, setCurrentNode] = useState<TreeNodeType | null>(null);

  // 트리 노드 클릭 시 callback
  const clickNode = (node: TreeNodeType) => {
    setIsCreate(false);
    setIsModify(false);
    setCurrentNode(node);
  };

  // 상품분류 상세 정보 등록(추가) 모드 상태 및 전환 function
  const [isCreate, setIsCreate] = useState<boolean>(false);
  const toggleCreate = () => {
    setIsModify(false);
    setIsCreate(!isCreate);
  };

  // 상품분류 상세 정보 수정 모드 상태 및 전환 function
  const [isModify, setIsModify] = useState<boolean>(false);
  const toggleModify = () => {
    setIsCreate(false);
    setIsModify(!isModify);
  };

  // 상품분류 등록(추가) 후 callback
  const afterCreateCallback = () => {
    setIsCreate(false);
  };

  // 상품분류 삭제 후 callback
  const afterDeleteCallback = () => {
    setCurrentNode(null);
  };

  // 상품분류 상세 정보
  const {
    data: productCategoryManufacturerApiData,
    mutatePutProductCategoryManufacturer,
    mutateDeleteProductCategoryManufacturer,
    mutatePostProductCategoryManufacturer,
  } = useProductCategoryManufacturer(
    currentNode,
    afterCreateCallback,
    toggleModify,
    afterDeleteCallback,
  );
  const {
    data: productCategoryPlatformApiData,
    mutatePutProductCategoryPlatform,
    mutateDeleteProductCategoryPlatform,
    mutatePostProductCategoryPlatform,
  } = useProductCategoryPlatform(
    currentNode,
    afterCreateCallback,
    toggleModify,
    afterDeleteCallback,
  );
  const {
    data: productCategoryTypeApiData,
    mutatePutProductCategoryType,
    mutateDeleteProductCategoryType,
    mutatePostProductCategoryType,
  } = useProductCategoryType(
    currentNode,
    afterCreateCallback,
    toggleModify,
    afterDeleteCallback,
  );
  const {
    data: productCategoryOutputApiData,
    mutatePutProductCategoryOutput,
    mutateDeleteProductCategoryOutput,
    mutatePostProductCategoryOutput,
  } = useProductCategoryOutput(
    currentNode,
    afterCreateCallback,
    toggleModify,
    afterDeleteCallback,
  );
  const {
    data: productCategoryBatteryApiData,
    mutatePutProductCategoryBattery,
    mutateDeleteProductCategoryBattery,
    mutatePostProductCategoryBattery,
  } = useProductCategoryBattery(
    currentNode,
    afterCreateCallback,
    toggleModify,
    afterDeleteCallback,
  );

  const productCategoryDetail =
    currentNode?.type === 'manufacturer'
      ? productCategoryManufacturerApiData
      : currentNode?.type === 'platform'
        ? productCategoryPlatformApiData
        : currentNode?.type === 'type'
          ? productCategoryTypeApiData
          : currentNode?.type === 'output'
            ? productCategoryOutputApiData
            : currentNode?.type === 'battery'
              ? productCategoryBatteryApiData
              : null;

  // 상품분류 상세 정보 수정 버튼 callback
  const btnModify = (data: ProductCategoryEditType) => {
    const fd = new FormData();
    fd.append(
      'request',
      new Blob(
        [
          JSON.stringify({
            ...data,
            logo: undefined,
          }),
        ],
        { type: 'application/json' },
      ),
    );
    if (data.logo) fd.append('logo', data.logo);
    if (currentNode) {
      const param = { id: Number(currentNode.id), data: data };

      if (currentNode.type === 'manufacturer') {
        mutatePutProductCategoryManufacturer({
          id: Number(currentNode.id),
          data: fd,
        });
      }
      if (currentNode.type === 'platform') {
        mutatePutProductCategoryPlatform(param);
      }
      if (currentNode.type === 'type') {
        mutatePutProductCategoryType(param);
      }
      if (currentNode.type === 'output') {
        mutatePutProductCategoryOutput(param);
      }
      if (currentNode.type === 'battery') {
        mutatePutProductCategoryBattery(param);
      }
    }
  };

  // 상품분류 상세 정보 삭제 버튼 callback
  const btnDelete = () => {
    if (currentNode) {
      const param = Number(currentNode.id);

      handleModal({
        isOpen: true,
        type: 'warning',
        contents: '삭제하시겠습니까?',
        callback: () => {
          if (currentNode.type === 'manufacturer') {
            mutateDeleteProductCategoryManufacturer(param);
          }
          if (currentNode.type === 'platform') {
            mutateDeleteProductCategoryPlatform(param);
          }
          if (currentNode.type === 'type') {
            mutateDeleteProductCategoryType(param);
          }
          if (currentNode.type === 'output') {
            mutateDeleteProductCategoryOutput(param);
          }
          if (currentNode.type === 'battery') {
            mutateDeleteProductCategoryBattery(param);
          }
        },
      });
    }
  };

  // 상품분류 상세 정보 등록(추가) 버튼 callback
  const btnCreate = (data: ProductCategoryEditType) => {
    const fd = new FormData();
    fd.append(
      'request',
      new Blob(
        [
          JSON.stringify({
            ...data,
            logo: undefined,
          }),
        ],
        { type: 'application/json' },
      ),
    );
    if (data.logo) fd.append('logo', data.logo);
    if (currentNode) {
      // 최상위 노드(플랫폼별, 타입별, 출력별 분류) 클릭 상태에서는
      // 플랫폼, 타입, 출력 구분 없이 제조사 추가
      if (currentNode.mainType === 'main') {
        // mutatePostProductCategoryManufacturer(data);
        mutatePostProductCategoryManufacturer(fd);
      }
      // 제조사 클릭 상태에서는 플랫폼, 타입, 출력 구분하여 데이터 추가
      else if (currentNode.type === 'manufacturer') {
        if (currentNode.mainType === 'platform') {
          mutatePostProductCategoryPlatform(data);
        } else if (currentNode.mainType === 'type') {
          mutatePostProductCategoryType(data);
        } else if (currentNode.mainType === 'output') {
          mutatePostProductCategoryOutput(data);
        } else if (currentNode.mainType === 'battery') {
          mutatePostProductCategoryBattery(data);
        }
      }
    }
  };

  return (
    <>
      <h3 className="page_title mb-20px">상품분류</h3>
      <div className="page_leftbar">
        <Left
          productCategoryMap={productCategoryMap}
          currentNode={currentNode}
          clickNode={clickNode}
          toggleCreate={toggleCreate}
        />

        {!isCreate ? (
          <>
            {!isModify ? (
              <Right
                productCategoryDetail={productCategoryDetail}
                currentNode={currentNode}
                toggleModify={toggleModify}
                btnDelete={btnDelete}
              />
            ) : (
              <RightModify
                productCategoryDetail={productCategoryDetail}
                currentNode={currentNode}
                isModify={isModify}
                toggleModify={toggleModify}
                btnModify={btnModify}
              />
            )}
          </>
        ) : (
          <RightCreate
            productCategoryDetail={productCategoryDetail}
            currentNode={currentNode}
            isCreate={isCreate}
            toggleCreate={toggleCreate}
            btnCreate={btnCreate}
          />
        )}
      </div>
    </>
  );
}

import Tree, { TreeNodeType } from '../../../../common/component/tree/Tree';
import {
  ProductCategoryElementType,
  ProductCategoryMapType,
} from '../interface';
import { useState } from 'react';
import useGetProductCategoryExcel from '../hooks/useGetProductCategoryExcel';
import { useAuthority } from '../../../../common/hooks/useAuthority';

interface Props {
  productCategoryMap: ProductCategoryMapType;
  currentNode: TreeNodeType | null;
  clickNode: (node: TreeNodeType) => any;
  toggleCreate: () => any;
}

export default function Left({
  productCategoryMap,
  currentNode,
  clickNode,
  toggleCreate,
}: Props) {
  const { downloadFile } = useGetProductCategoryExcel();

  // 상품분류 데이터를 트리 노드로 변환
  const elementToNodeType = (
    item: ProductCategoryElementType,
    mainType: string,
    onClick: (node: TreeNodeType) => any = (node) => {},
  ): TreeNodeType => {
    const node = {
      id: item.id,
      name: item.name,
      children:
        item.lowerCategoryList?.map((item2: ProductCategoryElementType) =>
          elementToNodeType(item2, mainType, onClick),
        ) ?? [],
      onClick: () => onClick(node),
      mainType: mainType,
      type: item.type,
      open: false,
    };

    return node;
  };

  // 플랫폼별 분류 데이터 및 open 상태
  const [platformOpenMap, setPlatformOpenMap] = useState<
    Record<string | number, boolean>
  >({});
  const platformList = productCategoryMap.platformTree;
  const platformItemList: TreeNodeType[] = platformList.map(
    (item: ProductCategoryElementType) =>
      elementToNodeType(item, 'platform', clickNode),
  );

  // 출력별 분류 데이터 및 open 상태
  const [outputOpenMap, setOutputOpenMap] = useState<
    Record<string | number, boolean>
  >({});
  const outputList = productCategoryMap.outputTree;
  const outputItemList: TreeNodeType[] = outputList.map(
    (item: ProductCategoryElementType) =>
      elementToNodeType(item, 'output', clickNode),
  );

  // 타입별 분류 데이터 및 open 상태
  const [typeOpenMap, setTypeOpenMap] = useState<
    Record<string | number, boolean>
  >({});
  const typeList = productCategoryMap.typeTree;
  const typeItemList: TreeNodeType[] = typeList.map(
    (item: ProductCategoryElementType) =>
      elementToNodeType(item, 'type', clickNode),
  );

  // 배터리별 분류 데이터 및 open 상태
  const [batteryOpenMap, setBatteryOpenMap] = useState<
    Record<string | number, boolean>
  >({});
  const batteryList = productCategoryMap.batteryTree;
  const batteryItemList: TreeNodeType[] = batteryList.map(
    (item: ProductCategoryElementType) =>
      elementToNodeType(item, 'battery', clickNode),
  );

  return (
    <div className="page_left_container">
      <div className="card mycard">
        <div className="card-body">
          <div className="d-flex align-items-start justify-content-between">
            <h3 className="card_heading  mb-20px">상품분류</h3>
            <div className="d-flex">
              {useAuthority('EXCEL') && (
                <button
                  className="btn btn-light color-3 w-117px btn_xs"
                  onClick={downloadFile}
                >
                  <img
                    src={
                      process.env.PUBLIC_URL + '/assets/icons/ico_download.svg'
                    }
                    alt=""
                    className="me-5px"
                  />
                  다운로드
                </button>
              )}
              <button
                className="btn btn-light color-3 w-54px btn_xs ms-5px"
                disabled={
                  !currentNode ||
                  (currentNode.mainType !== 'main' &&
                    (currentNode.type === 'platform' ||
                      currentNode.type === 'output' ||
                      currentNode.type === 'type' ||
                      currentNode.type === 'battery'))
                }
                onClick={toggleCreate}
              >
                추가
              </button>
            </div>
          </div>
          <div className="tree_wrap">
            <Tree
              item={(() => {
                const node = {
                  id: 0,
                  name: '플랫폼별 분류',
                  children: platformItemList,
                  onClick: () => clickNode(node),
                  mainType: 'main',
                  type: 'platform',
                  open: true,
                };

                return [node];
              })()}
              openMap={platformOpenMap}
              setOpenMap={setPlatformOpenMap}
            />
            <Tree
              item={(() => {
                const node = {
                  id: 0,
                  name: '출력별 분류',
                  children: outputItemList,
                  onClick: () => clickNode(node),
                  mainType: 'main',
                  type: 'output',
                  open: true,
                };

                return [node];
              })()}
              openMap={outputOpenMap}
              setOpenMap={setOutputOpenMap}
            />
            <Tree
              item={(() => {
                const node = {
                  id: 0,
                  name: '타입별 분류',
                  children: typeItemList,
                  onClick: () => clickNode(node),
                  mainType: 'main',
                  type: 'type',
                  open: true,
                };

                return [node];
              })()}
              openMap={typeOpenMap}
              setOpenMap={setTypeOpenMap}
            />
            <Tree
              item={(() => {
                const node = {
                  id: 0,
                  name: '배터리별 분류',
                  children: batteryItemList,
                  onClick: () => clickNode(node),
                  mainType: 'main',
                  type: 'battery',
                  open: true,
                };

                return [node];
              })()}
              openMap={batteryOpenMap}
              setOpenMap={setBatteryOpenMap}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

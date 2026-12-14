import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { ReactComponent as ActiveArrow } from '../../../assets/icons/ico_plus.svg';
import { ReactComponent as Minus } from '../../../assets/icons/ico_minus.svg';

export interface TreeNodeType {
  id: number | string;
  name: string;
  children: TreeNodeType[];
  onClick: () => any;
  mainType: string;
  type: string;
  open?: boolean;
}

interface Props {
  item: TreeNodeType[];
  openMap: Record<string | number, boolean>;
  setOpenMap: React.Dispatch<
    React.SetStateAction<Record<string | number, boolean>>
  >;
  depth?: number;
}

export default function Tree({ item, openMap, setOpenMap, depth = 1 }: Props) {
  const [nodes, setNodes] = useState<TreeNodeType[]>([]);

  const clickNode = (node: TreeNodeType) => {
    node.onClick?.();
  };

  const toggleOpen = (id: number | string) => {
    setOpenMap((prevState) => ({
      ...prevState,
      [id]: !prevState[id], // 해당 노드의 open 상태 토글
    }));
  };

  useEffect(() => {
    const applyOpenMap = (nodes: TreeNodeType[]): TreeNodeType[] => {
      return nodes.map((node) => {
        const isOpen =
          openMap[node.id] !== undefined
            ? openMap[node.id]
            : (node.open ?? false);

        // openMap에 값이 없다면 기본값으로 추가
        if (openMap[node.id] === undefined) {
          setOpenMap((prev) => ({ ...prev, [node.id]: isOpen }));
        }

        return {
          ...node,
          open: isOpen,
          children: applyOpenMap(node.children || []),
        };
      });
    };

    setNodes(applyOpenMap(item));
  }, [item, openMap, setOpenMap]);

  return nodes.length !== 0 ? (
    <>
      {nodes.map((node, index) => (
        <S.FileContainer key={node.id} root={depth === 1} open={!!node.open}>
          <S.FileName
            className={
              depth === 1
                ? 'root'
                : node.children && node.children.length > 0
                  ? depth === 3
                    ? 'parent black'
                    : 'parent'
                  : 'none'
            }
          >
            <div className="pointer" onClick={() => toggleOpen(node.id)}>
              {node.children && node.children.length > 0 ? (
                node.open ? (
                  <Minus />
                ) : (
                  <ActiveArrow />
                )
              ) : (
                <Minus />
              )}
            </div>
            <div className="pointer w-100" onClick={() => clickNode(node)}>
              {node.name}
            </div>
          </S.FileName>
          {node.open && node.children && (
            <S.SubFiles>
              <Tree
                item={node.children}
                openMap={openMap}
                setOpenMap={setOpenMap}
                depth={depth + 1}
              />
            </S.SubFiles>
          )}
        </S.FileContainer>
      ))}
    </>
  ) : null;
}

const S = {
  TitleBox: styled.div`
    padding-bottom: 11px;
    margin-bottom: 11px;
    border-bottom: 1px solid rgba(153, 153, 153, 1);
    display: flex;
    align-items: center;
    justify-content: space-between;
  `,
  Container: styled.div`
    overflow-y: auto;
    height: 95%;

    &::-webkit-scrollbar {
      width: 3px;
    }
  `,
  FileContainer: styled.div<{ root: boolean; open: boolean }>`
    width: 100%;
    margin-left: ${(props) => !props.root && '30px'};
    background-color: ${(props) => props.open && '#F8FCFD'};
    overflow-x: hidden;
  `,
  FileName: styled.div<{ open?: boolean; active?: boolean }>`
    height: 30px;
    width: 100%;
    color: ${(props) => (props.open ? '#1C2E5E' : '#888')};
    color: ${(props) => props.active && '#1C2E5E'};
    font-family: 'Pretendard-Medium';
    font-size: 15px;
    font-weight: 500;
    line-height: 18px;
    text-align: left;
    display: flex;
    gap: 10px;
    align-items: center;
    padding: 0 10px;
    background-color: ${(props) => props.open && '#E7F5F8'};
    /* 선택시 */
    background-color: ${(props) => props.active && '#E7F5F8'};
    border-radius: 4px;
    margin-top: 3px;
    position: relative;
    &.root {
      background-color: #d7e1ff;
      color: #1c2e5e;
      margin: 0;
    }
    &.parent {
      background-color: #f0f0f0;
      color: #222222;
    }
    &.parent.black {
      color: #222;
    }
    & > .pointer {
      cursor: pointer;
    }
    & > div {
      height: 100%;
      display: flex;
      align-items: center;
      line-height: 22px;
    }
    & > div:last-of-type {
      padding-top: 2px;
    }
  `,
  SubFiles: styled.div`
    position: relative;
    overflow: hidden;
    &::before {
      content: '';
      position: absolute;
      left: 14px;
      top: -5px;
      width: 0;
      height: 100%;
      border-left: 2px solid rgba(206, 215, 234, 1);
    }
  `,
  DotIcon: styled.span`
    position: absolute;
    left: 12px;
    top: 10px;
    width: 6px;
  `,
};

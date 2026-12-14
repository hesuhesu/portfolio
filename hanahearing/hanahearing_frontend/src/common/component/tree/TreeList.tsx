import styled from 'styled-components';
import { ReactComponent as ActiveArrow } from '../../../assets/icons/ico_plus.svg';
import { ReactComponent as Arrow } from '../../../assets/icons/ico_plus.svg';
import { ReactComponent as Minus } from '../../../assets/icons/ico_minus.svg';
import { useState, useEffect } from 'react';
import { useModal } from '../../hooks/useModal';

export interface FileNode {
  franchiseId: number;
  centerName: string;
  open?: boolean;
  children?: FileNode[];
}

const TreeList = ({
  file,
  depth,
  selectFranchise,
  editTab1Mode,
  setSelectFranchise,
}: {
  file: FileNode;
  depth: number;
  editTab1Mode: number;

  selectFranchise: number | null;
  setSelectFranchise: (id: number | null) => void;
}) => {
  const { handleModal } = useModal();
  const [open, setOpen] = useState(true);

  const handleSearchDetail = () => {
    // Implement the search detail logic here
    file.franchiseId;
    if (editTab1Mode === 3 || editTab1Mode === 2) {
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '수정 중 이동할 수 없습니다.',
        type: 'error',
      });
      return;
    }
    setSelectFranchise(file.franchiseId);
    console.log('franchiseId : ', file.franchiseId);
  };
  return (
    <S.FileContainer root={depth === 1} open={open}>
      <S.FileName
        active={selectFranchise === file.franchiseId}
        className={
          depth === 1
            ? 'root'
            : file.children && file.children.length > 0
              ? depth === 3
                ? 'parent black'
                : 'parent'
              : 'none'
        }
        onClick={() => {
          if (editTab1Mode === 2 || editTab1Mode === 3) {
            handleModal({
              isOpen: true,
              title: '오류',
              contents: '수정 중 이동할 수 없습니다.',
              type: 'error',
            });
            return;
          }

          if (file.children && file.children.length > 0) {
            setOpen((prev) => !prev);
          }
          handleSearchDetail();
        }}
      >
        <div onClick={handleSearchDetail}>
          {file.children && file.children.length > 0 ? (
            open ? (
              <ActiveArrow className="pointer" />
            ) : (
              <Arrow className="pointer" />
            )
          ) : (
            <Minus className="pointer" />
          )}
        </div>
        <div className="pointer" onClick={handleSearchDetail}>
          {file.centerName}
        </div>
      </S.FileName>

      {open && (
        <S.SubFiles>
          {file.children &&
            file.children.map((child) => (
              <TreeList
                key={child.franchiseId}
                file={child}
                depth={depth + 1}
                selectFranchise={selectFranchise}
                editTab1Mode={editTab1Mode}
                setSelectFranchise={setSelectFranchise}
              />
            ))}
        </S.SubFiles>
      )}
    </S.FileContainer>
  );
};

export default TreeList;

// styled-components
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
    margin-left: ${(props) => (!props.root ? '30px' : '0')};
    background-color: ${(props) => props.open && '#F8FCFD'};
    overflow-x: hidden;
  `,
  FileName: styled.div<{ open?: boolean; active?: boolean }>`
    height: 30px;
    width: 100%;
    color: ${(props) => (props.active ? '#222' : props.open ? '#222' : '#888')};
    font-family: 'Pretendard-Medium';
    font-size: 15px;
    font-weight: 500;
    line-height: 18px;
    text-align: left;
    display: flex;
    gap: 10px;
    align-items: center;
    padding: 0 10px;
    background-color: ${(props) =>
      props.active ? '#F0F0F0' : props.open ? '#E7F5F8' : 'transparent'};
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

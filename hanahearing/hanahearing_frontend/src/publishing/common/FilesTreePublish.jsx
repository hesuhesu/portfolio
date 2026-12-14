import styled from 'styled-components';
import { ReactComponent as ActiveArrow } from '../../assets/icons/ico_plus.svg';
import { ReactComponent as Arrow } from '../../assets/icons/ico_plus.svg';
import { ReactComponent as Minus } from '../../assets/icons/ico_minus.svg';
import { useState } from 'react';

export const FilesTreePublish = ({ file, depth }) => {
  const [open, setOpen] = useState(true);

  return (
    <S.FileContainer root={depth === 1} open={open}>
      <S.FileName
        className={
          depth === 1
            ? 'root'
            : file.children && file.children.length > 0
              ? depth === 3
                ? 'parent black'
                : 'parent'
              : 'none'
        }
      >
        <div>
          {file.children &&
            file.children.length > 0 &&
            (open ? (
              <ActiveArrow className="pointer" />
            ) : (
              <Arrow className="pointer" />
            ))}
          {!file.children ||
            (file.children.length == 0 && <Minus className="pointer" />)}
        </div>
        <div className="pointer">{file.name}</div>
      </S.FileName>
      {open && (
        <S.SubFiles>
          {file.children &&
            file.children.map((child) => {
              return <FilesTreePublish file={child} depth={depth + 1} />;
            })}
        </S.SubFiles>
      )}
    </S.FileContainer>
  );
};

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
  FileContainer: styled.div`
    width: 100%;
    margin-left: ${(props) => !props.root && '30px'};
    background-color: ${(props) => props.open && '#F8FCFD'};
    overflow-x: hidden;
  `,
  FileName: styled.div`
    height: 30px;
    width: 100%;
    color: ${(props) => (props.open ? '#00B5CB' : '#888')};
    color: ${(props) => props.active && '#00B5CB'};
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
      background-color: #cceaf1;
      color: #00b5cb;
      margin: 0;
    }
    &.parent {
      background-color: #e7f5f8;
      color: #00b5cb;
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

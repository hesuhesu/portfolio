import React from 'react';
import { FileInfo } from '../../model';

interface Props {
  handleTab: () => void;
  enable: boolean;
  title: string;
  data?: FileInfo[] | FileInfo;
  checked?: boolean;
  onChangeChecked?: (checked: boolean) => void;
}

export const ItemButtonA = ({
  handleTab,
  data,
  enable,
  title,
  checked = false,
  onChangeChecked,
}: Props) => {
  const hasFiles = Array.isArray(data) ? data.length > 0 : !!data?.fileKey;

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.stopPropagation();
    if (onChangeChecked) {
      onChangeChecked(e.target.checked);
    }
  };

  return (
    <button
      className={`rightbar-btn ${enable ? 'active' : ''}`}
      onClick={handleTab}
    >
      <div className="form-check" style={{ paddingLeft: '0' }}>
        <input
          className="form-check-input"
          type="checkbox"
          checked={checked}
          onClick={(e) => e.stopPropagation()}
          onChange={handleCheckboxChange}
        />
        <p className="ms-6px">{title}</p>
      </div>
      <span className={hasFiles ? 'color-1' : ''}>
        {hasFiles ? '등록완료' : '미등록'}
      </span>
    </button>
  );
};

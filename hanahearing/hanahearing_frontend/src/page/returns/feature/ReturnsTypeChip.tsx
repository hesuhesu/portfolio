import React from 'react';

interface Props {
  returnsType: string | '';
}

export default function ReturnsTypeChip({ returnsType }: Props) {
  let className = 'color-1';

  switch (returnsType) {
    // case '일반반품':
    //   className = 'color-1';
    //   break;
    case '공장반품':
    case '제조사 취소':
      className = 'color-4';
      break;
    default:
      break;
  }

  return (
    <span className={`pill_status h-30px ${className}`}>{returnsType}</span>
  );
}

import React from 'react';

interface Props {
  delivered: boolean | undefined | null;
  saleStatus: string | undefined | null;
}

export default function SalesStatusChip({ delivered, saleStatus }: Props) {
  if (delivered) {
    return <span className={`pill_status h-30px color-1`}>인도 완료</span>;
  }

  let className = '';
  let subText = '';

  switch (saleStatus) {
    case 'PENDING':
      className = 'color-5';
      subText = '결제 전';
      break;
    case 'INPROGRESS':
      className = 'color-5';
      subText = '결제 중';
      break;
    case 'PAID':
      className = 'color-4';
      subText = '결제 완료';
      break;
    case 'CANCELED':
      className = 'color-3';
      subText = '판매 취소';
      break;
  }

  return <span className={`pill_status h-30px ${className}`}>{subText}</span>;
}

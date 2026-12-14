import React from 'react';

interface Props {
  salePaymentStatus: boolean | '';
}

export default function SalePaymentStatusChip({ salePaymentStatus }: Props) {
  let className = '';
  let subText = '';

  switch (salePaymentStatus) {
    case '':
      className = 'color-5';
      subText = '결제 전';
      break;
    case false:
      className = 'color-4';
      subText = '결제 완료';
      break;
    case true:
      className = 'color-3';
      subText = '판매 취소';
      break;
  }

  return <span className={`pill_status h-30px ${className}`}>{subText}</span>;
}

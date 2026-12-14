export const PaymentStatusChip = ({ status }: { status?: string }) => {
  let className = '';
  let subText = '';

  switch (status) {
    case 'DELIVERED':
      className = 'color-4';
      subText = '인도 완료';
      break;
    case 'PAID':
      className = 'color-1';
      subText = '결제 완료';
      break;
    case 'PENDING':
      className = 'color-3';
      subText = '결제 대기';
      break;
    case 'CANCELED':
      className = 'color-2';
      subText = '수리 취소';
      break;
    default:
      subText = '-';
      break;
  }

  return <span className={`pill_status h-30px ${className}`}>{subText}</span>;
};

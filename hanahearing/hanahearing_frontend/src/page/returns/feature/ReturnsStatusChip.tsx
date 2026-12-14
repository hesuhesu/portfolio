import React from 'react';
import dayjs from 'dayjs';

interface Props {
  returnsStatus: string | '';
  returnsStatusTimeSet?: {
    returnsCancelAt?: string | null;
    returnsDonePostpaidAt?: string | null;
    returnsRejectAt?: string | null;
    returnsAcceptAt?: string | null;
  };
}

export default function ReturnsStatusChip({
  returnsStatus,
  returnsStatusTimeSet,
}: Props) {
  let className = '';
  let subText = '';

  const returnsCancelAt = returnsStatusTimeSet?.returnsCancelAt;
  const returnsDonePostpaidAt = returnsStatusTimeSet?.returnsDonePostpaidAt;
  const returnsRejectAt = returnsStatusTimeSet?.returnsRejectAt;
  const returnsAcceptAt = returnsStatusTimeSet?.returnsAcceptAt;

  switch (returnsStatus) {
    case '취소':
      className = 'color-3';
      if (returnsCancelAt) {
        subText = dayjs(returnsCancelAt).format('YYYY.MM.DD');
      }
      break;
    case '처리 완료':
      className = 'color-4';
      if (returnsDonePostpaidAt) {
        subText = dayjs(returnsDonePostpaidAt).format('YYYY.MM.DD');
      }
      break;
    case '거절':
      className = 'color-3';
      if (returnsRejectAt) {
        subText = dayjs(returnsRejectAt).format('YYYY.MM.DD');
      }
      break;
    case '승인':
      className = 'color-1';
      if (returnsAcceptAt) {
        subText = dayjs(returnsAcceptAt).format('YYYY.MM.DD');
      }
      break;
    case '대기':
      className = 'color-5';
      break;
    default:
      break;
  }

  return subText !== '' ? (
    <div className="d-flex align-items-center">
      <span className={`pill_status h-30px ${className}`}>{returnsStatus}</span>
      <span className="ms-1 returns_at_txt">{`(${subText})`}</span>
    </div>
  ) : (
    <span className={`pill_status h-30px ${className}`}>{returnsStatus}</span>
  );
}

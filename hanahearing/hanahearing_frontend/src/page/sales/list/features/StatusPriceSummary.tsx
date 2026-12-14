import React from 'react';
import DisplayNumber from '../../../../common/component/fields/number/DisplayNumber';
import { SaleStatusPriceType } from '../../interface';

interface Props {
  statusPrices: SaleStatusPriceType[];
}

const STATUS_LABEL_MAP: Record<string, string> = {
  PENDING: '결제전',
  INPROGRESS: '결제중',
  PAID: '결제완료',
  CANCELED: '판매취소',
  DELIVERED: '인도완료',
};

const ORDERED_STATUS = [
  'PENDING',
  'INPROGRESS',
  'PAID',
  'DELIVERED',
  'CANCELED',
];

export default function StatusPriceSummary({ statusPrices }: Props) {
  const priceByStatus = statusPrices.reduce<Record<string, number>>(
    (acc, cur) => {
      acc[cur.status] = cur.totalPrice ?? 0;
      return acc;
    },
    {},
  );

  return (
    <div
      className="d-flex align-items-center gap-25px px-25px py-13px mb-20px"
      style={{
        backgroundColor: '#f2f2f2',
        borderRadius: '14px',
        width: '100%',
        paddingLeft: '35px',
      }}
    >
      {ORDERED_STATUS.map((status, idx) => (
        <React.Fragment key={status}>
          <div className="d-flex align-items-center gap-5px">
            <span
              className="f-semibold"
              style={{ color: '#8f8f8f', fontSize: '15px' }}
            >
              {STATUS_LABEL_MAP[status]}
            </span>
            <span
              className="f-semibold"
              style={{ fontSize: '15px', position: 'relative', top: '0' }}
            >
              <DisplayNumber
                value={priceByStatus[status] ?? 0}
                className="color-2 f-semibold"
              />
            </span>
            <span className="f-semibold" style={{ fontSize: '15px' }}>
              원
            </span>
          </div>
          {idx < ORDERED_STATUS.length - 1 && (
            <span
              style={{ color: '#bcbcbc', position: 'relative', top: '-2px' }}
            >
              |
            </span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

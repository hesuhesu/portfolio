import React from 'react';
import DisplayNumber from '../../../../common/component/fields/number/DisplayNumber';

type MarginToneProps = {
  value: number;
  decimalScale?: number;
};

/** 마진율 색상 숫자 */
function MarginTone({ value, decimalScale = 0 }: MarginToneProps) {
  return (
    <DisplayNumber
      className={
        value > 0
          ? 'text-primary'
          : value < 0
            ? 'text-danger'
            : 'text-secondary'
      }
      value={value}
      suffix={'%'}
      decimalScale={decimalScale}
    />
  );
}

/**
 * 본부 가격 셀 마진 병기.
 * - 원가 마진율만: (12%)
 * - H프로 원가와 분리 시: (원가 12% / 프로 18%)
 */
export function ProductMarginPercents({
  costMargin,
  promotionCostMargin,
  decimalScale = 0,
}: {
  costMargin?: number | null;
  promotionCostMargin?: number | null;
  decimalScale?: number;
}) {
  const hasCost = costMargin != null && !Number.isNaN(Number(costMargin));
  const hasPromo =
    promotionCostMargin != null && !Number.isNaN(Number(promotionCostMargin));

  if (!hasCost && !hasPromo) {
    return null;
  }

  if (hasCost && hasPromo) {
    return (
      <>
        {' '}
        (<span className="text-muted">원가 </span>
        <MarginTone value={Number(costMargin)} decimalScale={decimalScale} />
        <span className="text-muted"> / 프로 </span>
        <MarginTone
          value={Number(promotionCostMargin)}
          decimalScale={decimalScale}
        />
        )
      </>
    );
  }

  const only = hasCost ? Number(costMargin) : Number(promotionCostMargin);
  return (
    <>
      {' '}
      (
      <MarginTone value={only} decimalScale={decimalScale} />)
    </>
  );
}

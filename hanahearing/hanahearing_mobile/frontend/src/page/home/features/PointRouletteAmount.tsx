import { useEffect, useMemo, useState } from 'react';

const ROLL_CYCLES = 2;
const ROLL_DURATION_MS = 2000;
const ROLL_STAGGER_MS = 100;

interface PointRouletteAmountProps {
  amount: number | undefined;
  isLoading: boolean;
  className?: string;
}

/** 자릿수별 슬롯 롤링 — 적립금 표시 */
function DigitColumn({
  digit,
  order,
  rollKey,
}: {
  digit: number;
  order: number;
  rollKey: string;
}) {
  const [active, setActive] = useState(false);

  const { rows, targetIndex } = useMemo(() => {
    const strip: number[] = [];
    for (let cycle = 0; cycle < ROLL_CYCLES; cycle += 1) {
      for (let value = 0; value < 10; value += 1) {
        strip.push(value);
      }
    }
    for (let value = 0; value <= digit; value += 1) {
      strip.push(value);
    }
    return { rows: strip, targetIndex: strip.length - 1 };
  }, [digit, rollKey]);

  useEffect(() => {
    setActive(false);
    const frameId = requestAnimationFrame(() => setActive(true));
    return () => cancelAnimationFrame(frameId);
  }, [rollKey, digit]);

  return (
    <span className="point_roulette__digit_col" aria-hidden="true">
      <span
        className="point_roulette__digit_strip"
        style={{
          transform: active
            ? `translateY(calc(var(--roulette-digit-h) * -${targetIndex}))`
            : 'translateY(0)',
          transitionDuration: `${ROLL_DURATION_MS}ms`,
          transitionDelay: `${order * ROLL_STAGGER_MS}ms`,
        }}
      >
        {rows.map((value, index) => (
          <span key={`${rollKey}-${index}`} className="point_roulette__digit">
            {value}
          </span>
        ))}
      </span>
    </span>
  );
}

function PointRouletteAmount({
  amount,
  isLoading,
  className = '',
}: PointRouletteAmountProps) {
  const resolvedAmount = amount ?? 0;
  const formatted = resolvedAmount.toLocaleString('ko-KR', {
    maximumFractionDigits: 0,
  });
  const rollKey = String(resolvedAmount);

  if (isLoading) {
    return <b className={className}>-</b>;
  }

  const label = `${formatted}원`;

  return (
    <b className={`point_roulette ${className}`.trim()} aria-label={label}>
      {formatted.split('').map((char, index) => {
        if (char === ',') {
          return (
            <span key={`sep-${index}`} className="point_roulette__sep">
              ,
            </span>
          );
        }

        const digitOrder = formatted
          .slice(0, index)
          .split('')
          .filter((value: string) => value >= '0' && value <= '9').length;

        return (
          <DigitColumn
            key={`${rollKey}-${index}`}
            digit={Number(char)}
            order={digitOrder}
            rollKey={`${rollKey}-${index}`}
          />
        );
      })}
      <span className="point_roulette__unit f-20px lh-140 t-right t-brown fw-700">
        원
      </span>
    </b>
  );
}

export default PointRouletteAmount;

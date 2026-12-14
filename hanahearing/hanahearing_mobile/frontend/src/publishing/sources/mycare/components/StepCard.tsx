import { useLayoutEffect, useRef, useState } from 'react';
import StepCardHeader from './StepCardHeader';
import StepAccordion from './StepAccordion';

type StepStatus = 'pending' | 'active' | 'done';

interface Step {
  id: number;
  stepLabel: string;
  date: string;
  status: StepStatus;
  title: string;
  subtitle: string;
  detail?: string;
  icon: React.ReactNode;
}

interface Props {
  step: Step;
  isLast: boolean;
}

const CONNECTOR_OFFSET = 28;

const StepCard = ({ step, isLast }: Props) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [cardHeight, setCardHeight] = useState<number | undefined>(undefined);
  const [open, setOpen] = useState(false);

  const hasDetail = !!step.detail;

  useLayoutEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const ro = new ResizeObserver((entries) => {
      const newHeight = entries[0].contentRect.height;

      setCardHeight((prev) =>
        prev !== undefined && Math.abs(prev - newHeight) < 1 ? prev : newHeight,
      );
    });

    ro.observe(el);

    return () => ro.disconnect();
  }, []);

  const connectorHeight =
    cardHeight !== undefined
      ? Math.max(cardHeight - CONNECTOR_OFFSET, 0)
      : undefined;

  return (
    <div className="step_row">
      <div className="step_icon_col">
        <div className={`step_icon step--${step.status}`}>{step.icon}</div>
        {!isLast && (
          <div
            className={`step_connector step--${step.status}`}
            style={{ height: connectorHeight }}
          />
        )}
      </div>

      <div
        ref={cardRef}
        className={`step_card_wrap${isLast ? ' step_card_wrap--last' : ''}`}
      >
        <StepAccordion
          open={hasDetail ? open : false}
          onToggle={hasDetail ? setOpen : undefined}
          disabled={!hasDetail}
          mainClassName="step_detail_wrap"
          header={<StepCardHeader step={step} />}
        >
          <div className="step_detail_box">
            {step.detail && <p className="step_detail_text">{step.detail}</p>}
          </div>
        </StepAccordion>
      </div>
    </div>
  );
};

export default StepCard;

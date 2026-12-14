/**
 * @file 승인 문서 상세 — 가중 합산 hover 툴팁
 * @description 반올림 표시값 hover 시 Rule별 Score×Weight 원본·합계 표시
 * @see ApprovalDocumentDetail.tsx
 */
import { ReactNode } from 'react';
import { Tooltip } from 'react-tooltip';
import {
  ApprovalWeightedSumLine,
  formatApprovalScoreExact,
  formatApprovalWeightedSumDisplay,
} from '../hooks/approvalProcessingDisplay';

type ApprovalWeightedSumTooltipProps = {
  tooltipId: string;
  weightedSum: number;
  lines: ApprovalWeightedSumLine[];
  children: ReactNode;
  className?: string;
};

/** hover 트리거 — data-tooltip-id 연결 */
export const ApprovalWeightedSumHoverTrigger = ({
  tooltipId,
  children,
  className,
}: Pick<ApprovalWeightedSumTooltipProps, 'tooltipId' | 'children' | 'className'>) => (
  <span
    data-tooltip-id={tooltipId}
    className={['pointer', className].filter(Boolean).join(' ')}
  >
    {children}
  </span>
);

/** Rule별 원본 산식 + 합계 팝업 (문서당 1회 렌더) */
export const ApprovalWeightedSumTooltipPopup = ({
  tooltipId,
  weightedSum,
  lines,
}: Pick<
  ApprovalWeightedSumTooltipProps,
  'tooltipId' | 'weightedSum' | 'lines'
>) => {
  if (lines.length === 0) return null;

  return (
    <Tooltip id={tooltipId} className='guide_white' place='top'>
      <div>
        <div className='flex_row_center g-10px mb-8px'>
          <span className='guide_tooltip_icon' />
          <b className='f-700 f-14px t-444'>원본 가중 합산</b>
        </div>
        <div className='flex_col g-6px mb-8px'>
          {lines.map((line, index) => (
            <p
              key={`${line.ruleId}-${index}`}
              className='f-12px t-555 lh-140 flex_row_center_wrap g-6px'
            >
              <span className='badge grey'>{line.ruleId}</span>
              <span>
                S {formatApprovalScoreExact(line.riskScore)} × W{' '}
                {formatApprovalScoreExact(line.weight)} ={' '}
                <b className='t-444'>
                  {formatApprovalScoreExact(line.product)}
                </b>
              </span>
            </p>
          ))}
        </div>
        <hr className='hr1 color2' />
        <p className='f-14px t-444 lh-140 mt-8px'>
          합계{' '}
          {/* 메인 표시와 동일 — float 합산 후 소수 둘째 자리 절삭 */}
          <b className='f-700'>
            {formatApprovalWeightedSumDisplay(weightedSum)}
          </b>
        </p>
      </div>
    </Tooltip>
  );
};

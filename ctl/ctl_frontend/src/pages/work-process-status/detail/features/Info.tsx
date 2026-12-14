import { useMemo } from 'react';

import {
  GetProgressIdDetailFormInfo,
  GetProgressIdDetailFormRuleDecisions,
} from '../../../../interfaces/업무진행현황';
import { WorkProgressOriginDataComparisons } from '../hooks/workProgressOriginDataTypes';
import { WorkProgressRecentDeclarationMatches } from '../hooks/workProgressRecentDeclarationTypes';
import { WorkProgressDeclarationPrevalidation } from '../hooks/workProgressDeclarationPrevalidationTypes';

import { collectOriginDataMismatchLabels } from '../hooks/workProgressOriginDataMismatches';

import { getWorkProgressDegreeDisplay } from '../hooks/workProgressDegreeDisplay';

import { formatWorkProgressDetailValidationDatetime } from '../hooks/workProgressDetailDatetime';
import { formatNumberComma } from '../../../../common/utils/format';
import {
  calcWorkProgressRuleScores,
  formatApprovalWeightedSumDisplay,
} from '../hooks/workProgressRuleScores';

type InfoProps = {
  info?: GetProgressIdDetailFormInfo;

  ruleDecisions?: GetProgressIdDetailFormRuleDecisions;

  originDataComparisons?: WorkProgressOriginDataComparisons;
  recentDeclarationMatches?: WorkProgressRecentDeclarationMatches;
  declarationPrevalidation?: WorkProgressDeclarationPrevalidation | null;
};

// 건별 업무 진행 현황 상단 요약·불일치 알림

const Info = ({
  info,
  ruleDecisions,
  originDataComparisons,
  recentDeclarationMatches,
  declarationPrevalidation,
}: InfoProps) => {
  const degreeDisplay = getWorkProgressDegreeDisplay(info?.degree);

  const ruleScores = useMemo(
    () => calcWorkProgressRuleScores(ruleDecisions?.items),
    [ruleDecisions?.items],
  );
  const weightedSumDisplay = formatApprovalWeightedSumDisplay(
    ruleScores.weightedSum,
  );

  const mismatchLabels = useMemo(
    () =>
      collectOriginDataMismatchLabels(
        originDataComparisons,
        recentDeclarationMatches,
        declarationPrevalidation,
      ),
    [
      originDataComparisons,
      recentDeclarationMatches,
      declarationPrevalidation,
    ],
  );

  return (
    <>
      <section className='contents_sec mb-20px'>
        <div className='contents_sec_main'>
          <div className='flex_row_between flex_wrap g-10px'>
            <div className='flex_col'>
              <span className='f-500 f-12px t-grey2 mb-10px'>관리 번호</span>

              <div className='flex_row_center g-16px mb-8px'>
                <b className='f-700 f-24px'>{info?.invoiceNo ?? '-'}</b>

                {info?.degree && (
                  <div className={`badge ${degreeDisplay.badgeClass}`}>
                    {degreeDisplay.badgeLabel}
                  </div>
                )}
              </div>

              <div className='flex_row_center g-6px'>
                <span className='f-12px t-grey2'>
                  B/L {info?.billOfLandingNumber ?? '-'}
                </span>

                <div className='col_divider f-12px'>|</div>

                <span className='f-12px t-grey2'>
                  수입자 {info?.companyName ?? '-'}
                </span>

                <div className='col_divider f-12px'>|</div>

                <span className='f-12px t-grey2'>
                  검증일{' '}
                  {formatWorkProgressDetailValidationDatetime(
                    info?.validationDatetime,
                  )}
                </span>
              </div>
            </div>

            <div className='flex_row g-16px flex-1 justify_end'>
              <article className='card blue maxw-240px h-stretch'>
                <div className='card_title icon2 mb-8px'>Risk Score</div>

                <p className='card_count'>
                  <b>{formatNumberComma(ruleScores.riskScoreSum)}</b>점
                  <span className='f-500 f-10px t-ab ml-10px'>
                    등급 점수 합
                  </span>
                </p>
              </article>

              <article className='card green maxw-240px h-stretch'>
                <div className='card_title icon2 mb-8px'>가중 합산</div>

                <p className='card_count'>
                  <b>{weightedSumDisplay}</b>점
                  <span className='f-500 f-10px t-ab ml-10px'>
                    Score × Weight
                  </span>
                </p>
              </article>

              <article
                className={`card ${degreeDisplay.cardClass} maxw-240px h-stretch`}
              >
                <div className='card_title mb-8px'>등급</div>

                <p className='card_count'>
                  <b>{info?.degree ?? '-'}</b>

                  <span className='f-500 f-10px t-ab ml-8px'>
                    {degreeDisplay.cardSubtitle}
                  </span>
                </p>
              </article>
            </div>
          </div>

          {mismatchLabels.length > 0 && (
            <div className='alert_red g-12px mt-20px'>
              <span className='alert_text'>
                {formatNumberComma(mismatchLabels.length)}개 항목 불일치 검출
              </span>

              <div className='flex_row_center_wrap g-8px'>
                {mismatchLabels.map((label, index) => (
                  <span key={`${label}-${index}`} className='item_wh'>
                    {label}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Info;

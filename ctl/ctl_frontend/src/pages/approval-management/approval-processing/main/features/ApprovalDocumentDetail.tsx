import TotalBtn from '../../../../../common/components/button/TotalBtn';
import CustomSelectPublish from '../../../../../publish/common/components/selectbox/CustomSelectPublish';
import { formatNumberComma } from '../../../../../common/utils/format';
import '../styles/approval-document-detail.scss';
import {
  formatApprovalRequestDateDetail,
  formatApproverLabel,
  formatApprovalWeightedSumDisplay,
  getApprovalDegreeMeta,
  getApproverBadgeDisplay,
} from '../hooks/approvalProcessingDisplay';
import { useApprovalProcessingDetail } from '../hooks/useApprovalProcessingDetail';
import {
  ApprovalWeightedSumHoverTrigger,
  ApprovalWeightedSumTooltipPopup,
} from './ApprovalWeightedSumTooltip';

interface ApprovalDocumentDetailProps {
  documentId: number;
  canEdit: boolean;
}

const ApprovalDocumentDetail = ({
  documentId,
  canEdit,
}: ApprovalDocumentDetailProps) => {
  const {
    detail,
    outOfRangeRules,
    ruleScores,
    isEmergency,
    setIsEmergency,
    approverMemberId,
    setApproverMemberId,
    approverOptions,
    selectedApproverLabel,
    handleRuleReasonChange,
    getRuleReason,
    canEditRuleReason,
    showApproverSelect,
    showApproverLine,
    showEmergencyCheckbox,
    showEmergencySubmitButton,
    showSubmitButton,
    submitLabel,
    handleSubmit,
    handleEmergencySubmit,
    isSubmitPending,
    isEmergencyPending,
  } = useApprovalProcessingDetail({ documentId, canEdit });

  const degreeMeta = getApprovalDegreeMeta(detail?.degree);
  const approverBadge = getApproverBadgeDisplay(detail?.status);
  const totalRuleCount = detail?.totalRuleCount ?? 0;
  const outOfRangeRuleCount = detail?.outOfRangeRuleCount ?? 0;
  const weightedSumDisplay = formatApprovalWeightedSumDisplay(
    ruleScores.weightedSum,
  );
  const weightedSumTooltipId = `approval-weighted-sum-${documentId}`;

  return (
    <>
      <section className='contents_sec maxw-400px minw-300px'>
        <div className='contents_header'>
          <p className='c_header_title'>승인 문서 상세</p>
          {showEmergencyCheckbox && (
            <label className='checkbox_wrap'>
              <input
                type='checkbox'
                name='urgent'
                className='my_checkbox'
                checked={isEmergency}
                onChange={() => setIsEmergency(!isEmergency)}
              />
              <span>긴급 처리</span>
            </label>
          )}
        </div>
        <div className='contents_sec_main flex_col g-16px'>
          {isEmergency && (
            <div className='alert_red'>
              <p className='alert_text lh-140'>
                긴급 건으로 지정되었습니다.
                <br />
                결재 담당자에게 메일 알람이 발송됩니다.
                {detail?.status === 'REQUEST' && detail?.isEmergency && (
                  <>
                    <br />
                    승인 요청 후 지정된 긴급 건은 해제할 수 없습니다.
                  </>
                )}
              </p>
            </div>
          )}
          <article
            className={`approval-degree-card card ${degreeMeta?.cardClass ?? 'red'} flex_row_between h-63px`}
          >
            <div className='flex_col_between'>
              <div className='card_title'>
                Directive Level {detail?.degree ?? '-'}
              </div>
              <span className='f-500 f-10px t-ab pl-28px'>
                {degreeMeta?.title ?? '-'}
              </span>
            </div>
            <div className='flex_col_between align-items-end'>
              <div className='card_count w-fit'>
                <ApprovalWeightedSumHoverTrigger
                  tooltipId={weightedSumTooltipId}
                >
                  <b className='mr-0px'>{weightedSumDisplay}</b>
                </ApprovalWeightedSumHoverTrigger>
              </div>
              <span className='f-500 f-10px t-ab pl-28px'>가중 합산</span>
            </div>
          </article>

          <div className='info_list flex_col g-12px'>
            <div className='flex_row_between_center'>
              <span className='grid_label'>Invoice No</span>
              <span className='t-right'>{detail?.invoiceNo ?? '-'}</span>
            </div>
            <div className='flex_row_between_center'>
              <span className='grid_label'>B/L No</span>
              <span className='t-right'>
                {detail?.billOfLandingNumber ?? '-'}
              </span>
            </div>
            <div className='flex_row_between_center'>
              <span className='grid_label'>Risk Score</span>
              <span className='t-right'>
                {formatNumberComma(ruleScores.riskScoreSum)}점
              </span>
            </div>
            <div className='flex_row_between_center'>
              <span className='grid_label'>가중 합산</span>
              <ApprovalWeightedSumHoverTrigger
                tooltipId={weightedSumTooltipId}
                className='t-right'
              >
                {weightedSumDisplay}점
              </ApprovalWeightedSumHoverTrigger>
            </div>
            <div className='flex_row_between_center'>
              <span className='grid_label'>요청일자</span>
              <span className='t-right'>
                {formatApprovalRequestDateDetail(detail?.requestDate)}
              </span>
            </div>
            <div className='flex_row_between_center'>
              <span className='grid_label'>업로드 담당자</span>
              <span className='t-right'>{detail?.uploaderName ?? '-'}</span>
            </div>
          </div>

          <div className='flex_col g-14px'>
            <div className='flex_row_center g-8px'>
              <b className='f-14px'>이탈 Rule</b>
              <div className='tab_count br-50px ml-0px plr-6px'>
                <b>{formatNumberComma(outOfRangeRuleCount)}</b>/
                {formatNumberComma(totalRuleCount)}
              </div>
            </div>
            {outOfRangeRules.length > 0 ? (
              outOfRangeRules.map((item, index) => {
                const rule = item.rule;
                const reason = getRuleReason(item);
                const hasSavedReason = !!reason && !canEditRuleReason;

                return (
                  <article
                    key={rule?.id ?? index}
                    className='grey_line flex_col g-10px'
                  >
                    <div className='flex_row_between flex_wrap g-8px'>
                      <div className='flex_row_center g-11px'>
                        <div className='badge grey approval-out-of-range-rule-id'>
                          {rule?.ruleId ?? '-'}
                        </div>
                        <b>{rule?.condition ?? '-'}</b>
                      </div>
                      <div className='flex_row_center g-8px'>
                        <span className='f-14px t-red3'>
                          S: {formatNumberComma(rule?.riskScore ?? 0)}
                        </span>
                        <span className='f-14px t-555'>
                          W: {formatNumberComma(rule?.weight ?? 0)}
                        </span>
                      </div>
                    </div>
                    <p className='f-14px t-grey2'>{rule?.detail ?? '-'}</p>
                    {canEditRuleReason ? (
                      <textarea
                        className='my_textarea minh-68px'
                        placeholder='승인 사유를 입력하세요.'
                        value={reason}
                        onChange={(event) =>
                          handleRuleReasonChange(rule?.id, event.target.value)
                        }
                      />
                    ) : hasSavedReason ? (
                      <>
                        <hr className='hr1 color2' />
                        <p className='f-14px lh-140'>{reason}</p>
                      </>
                    ) : null}
                  </article>
                );
              })
            ) : (
              <article className='grey_line flex_col g-10px'>
                <p className='f-14px t-grey2'>이탈 Rule이 없습니다.</p>
              </article>
            )}
          </div>

          <div className='flex_col g-20px'>
            <b className='f-14px'>결재선 지정</b>
            <div className='flex_col g-10px'>
              <span className='grid_label'>결재자</span>
              {showApproverSelect && (
                <CustomSelectPublish
                  options={approverOptions}
                  value={approverMemberId}
                  onSelect={setApproverMemberId}
                  className='h-36px br-dc'
                />
              )}
              {(showApproverLine ||
                (showApproverSelect && approverMemberId)) && (
                <article className='line_item'>
                  <span>
                    {showApproverSelect
                      ? selectedApproverLabel
                      : formatApproverLabel(
                          detail?.approver?.name,
                          detail?.approver?.position,
                        )}
                  </span>
                  <div className={approverBadge.className}>
                    {approverBadge.label}
                  </div>
                </article>
              )}
            </div>
          </div>

          <div className='flex_end flex_row_center g-10px'>
            {showEmergencySubmitButton && (
              <TotalBtn
                btnText='긴급 처리'
                className='line mt-4px'
                onClick={handleEmergencySubmit}
                disabled={isEmergencyPending}
              />
            )}
            {showSubmitButton && (
              <TotalBtn
                btnText={submitLabel}
                className='color1 mt-4px'
                onClick={handleSubmit}
                disabled={isSubmitPending}
              />
            )}
          </div>
        </div>
      </section>

      <ApprovalWeightedSumTooltipPopup
        tooltipId={weightedSumTooltipId}
        weightedSum={ruleScores.weightedSum}
        lines={ruleScores.weightedSumLines}
      />
    </>
  );
};

export default ApprovalDocumentDetail;

import type { MouseEvent } from 'react';
import dayjs from 'dayjs';
import { OverlayTrigger, Popover } from 'react-bootstrap';
import { Tooltip } from 'react-tooltip';
import type { ServiceJourneyItemRes } from '../../hooks/serviceJourney/useGetServiceJourney';
import { canShowAiFailReason } from './policy/serviceJourneyAiFailReason';
import './service-journey-ai-fail-reason.css';
import './service-journey-auto-check.css';

type ServiceJourneyChecklistItemRowProps = {
  item: ServiceJourneyItemRes;
  /** 호출부 시그니처 유지. 툴팁 표시는 사유 유무만 본다. */
  stepNo: number;
  isDisabled: boolean;
  canOpenKaphabModal: boolean;
  onOpenKaphabModal: (e: MouseEvent<HTMLLabelElement>) => void;
  showPreviewButton: boolean;
  /** 기본 '보기' — 스텝7 전달 항목은 '문서 출력' */
  previewButtonLabel?: string;
  /** 기본 outline-primary — 테두리로 체크리스트 본문과 구분 */
  previewButtonClassName?: string;
  previewEnabled: boolean;
  previewDisabledReason?: string;
  onOpenPreview: (e: MouseEvent<HTMLButtonElement>) => void;
  onToggleChecklist: (checked: boolean) => void;
};

// 스텝 10~12 EMA 3개 항목의 규칙 종류(백엔드 rule_type). 라벨·스텝 번호 대신 이 값으로 분기한다.
const JOURNEY_RULE_HANACARE_APP_USAGE_RECORD_SYNC =
  'HANACARE_APP_USAGE_RECORD_SYNC';

/** GET latestAiFailJudgedAt → 툴팁 상단 시각. 스펙 예: 2026-10-25 15:02 */
function formatAiFailJudgedAt(value: string | null | undefined): string {
  if (!value || !dayjs(value).isValid()) {
    return '';
  }
  return dayjs(value).format('YYYY-MM-DD HH:mm');
}

// 체크리스트 단일 행(체크박스 + 라벨 + 필수표시) 렌더링
export default function ServiceJourneyChecklistItemRow({
  item,
  isDisabled,
  canOpenKaphabModal,
  onOpenKaphabModal,
  showPreviewButton,
  previewButtonLabel = '보기',
  previewButtonClassName = 'btn btn-outline-primary btn_xs px-10px',
  previewEnabled,
  previewDisabledReason,
  onOpenPreview,
  onToggleChecklist,
}: ServiceJourneyChecklistItemRowProps) {
  // 사유가 붙은 미체크 항목이면 스텝·라벨과 무관하게 동일 툴팁을 연다.
  const showAiFailReason = canShowAiFailReason(item);
  const judgedAtText = formatAiFailJudgedAt(item.latestAiFailJudgedAt);
  const failReasonText = item.latestAiFailReason?.trim() ?? '';
  // EMA 항목(스텝 10~12)에만 아이콘·배지·툴팁을 붙인다. 다른 자동 항목은 기존 체크박스 그대로.
  const isHanacareAppSync =
    item.ruleType === JOURNEY_RULE_HANACARE_APP_USAGE_RECORD_SYNC;
  // 수정 세션에서 풀린 항목은 원형 체크박스를 그대로 쓴다.
  const isAutoLocked = isHanacareAppSync && isDisabled;
  const autoCheckTooltipId = `auto-check-tooltip-${item.journeyStepItemId}`;

  return (
    <ul className="checklist_wrap">
      <li className="checklist_li">
        <label onClick={canOpenKaphabModal ? onOpenKaphabModal : undefined}>
          {/* 수동 변경이 막힌 자동 항목: 원형 체크박스 대신 사각 아이콘. 상태는 숨긴 input이 그대로 가진다 */}
          {isAutoLocked ? (
            <span
              className={`sj-auto-check${item.isChecked ? ' is-checked' : ''}`}
              aria-hidden="true"
            >
              {item.isChecked ? (
                <svg viewBox="0 0 10 10" focusable="false">
                  <path
                    d="M2 5.2 4 7 8 3"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : null}
            </span>
          ) : null}
          <input
            type="checkbox"
            className={
              isAutoLocked
                ? 'circle_checkbox visually-hidden'
                : 'circle_checkbox'
            }
            disabled={isDisabled}
            checked={item.isChecked}
            onChange={(e) => onToggleChecklist(e.target.checked)}
          />
          <span>
            {item.itemLabel}
            {item.requiredYn ? <span className="t-red ms-4px">*</span> : null}
          </span>
          {isHanacareAppSync ? (
            <span
              className="badge text-bg-light border f-12 f-regular"
              data-tooltip-id={autoCheckTooltipId}
              data-tooltip-content="수동변경금지 항목입니다. 하나케어 앱 사용 기록(스텝9)과 연동됩니다."
            >
              자동
            </span>
          ) : null}
          {/* 라벨 옆 알약 버튼. label 안이므로 클릭이 체크 토글로 가지 않게 막는다 */}
          {showAiFailReason ? (
            <OverlayTrigger
              placement="top"
              trigger={['hover', 'focus']}
              container={document.body}
              overlay={
                <Popover
                  id={`ai-fail-reason-${item.journeyStepItemId}`}
                  className="sj-ai-fail-reason-popover"
                  style={{ maxWidth: 560, minWidth: 480 }}
                >
                  <Popover.Body className="text-start">
                    {judgedAtText ? (
                      <div className="sj-ai-fail-reason-popover__time">
                        {judgedAtText}
                      </div>
                    ) : null}
                    <div className={judgedAtText ? 'mt-1' : undefined}>
                      {failReasonText}
                    </div>
                  </Popover.Body>
                </Popover>
              }
            >
              <button
                type="button"
                className="sj-ai-fail-reason-btn"
                aria-label="AI 미체크 사유"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
              >
                {/* 정보(i) 원형 아이콘 — 텍스트 왼쪽, 회색 톤 */}
                <svg
                  className="sj-ai-fail-reason-btn__icon"
                  viewBox="0 0 16 16"
                  aria-hidden
                  focusable="false"
                >
                  <circle
                    cx="8"
                    cy="8"
                    r="6.25"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.3"
                  />
                  <circle cx="8" cy="5.2" r="0.9" fill="currentColor" />
                  <path
                    d="M8 7.15v4.05"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                </svg>
                AI 미체크 사유
              </button>
            </OverlayTrigger>
          ) : null}
        </label>
        {isHanacareAppSync ? (
          <Tooltip id={autoCheckTooltipId} place="top-start" />
        ) : null}
        <div className="d-flex align-items-center gap-8px">
          {/* 설문·스텝7 전달 등 미리보기 가능 항목 */}
          {showPreviewButton ? (
            <button
              type="button"
              className={previewButtonClassName}
              // API 준비가 끝난 설문만 활성화하고, 미구현 설문은 안내 상태로 유지한다.
              disabled={!previewEnabled}
              onClick={onOpenPreview}
              title={previewDisabledReason}
            >
              {previewButtonLabel}
            </button>
          ) : null}
          {/* 체크리스트 항목별 점수를 우측 끝에 고정 표시 */}
          <span className="checklist_score_text">{item.points}</span>
        </div>
      </li>
    </ul>
  );
}

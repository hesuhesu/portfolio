import type { ReactNode } from 'react';
import CircularGauge from './CircularGauge';
import type { Audiogram } from './interface/audiogram';
import type { SpeechUnderstandingMetric } from '../utils/audiogramHearingMetrics';
import { formatSpeechImprovementLabel } from '../utils/emaSpeechMetrics';
import {
  buildSpeechCompareNarrative,
  buildSpeechCompareSummaryNarrative,
  computeSpeechCompareImprovement,
  extractAudiogramSpeechTable,
  formatLevelDbSubtitle,
  formatPercentMetric,
  isSpeechComparePositive,
  summarizeSpeechCompareImprovement,
  type AudiogramSpeechPhase,
  type HearingLevelMetric,
  type SpeechCompareImprovement,
  type SpeechTriplet,
} from '../utils/audiogramHearingMetrics';
import './myhearing-features-speech-cards.scss';

type HearingLevelCardsProps = {
  left: HearingLevelMetric;
  right: HearingLevelMetric;
  ready: boolean;
};

/** 좌·우 청력 수준 카드 */
export function HearingLevelCards({
  left,
  right,
  ready,
}: HearingLevelCardsProps) {
  return (
    <>
      <EarLevelCard earLabel="좌측" metric={left} ready={ready} variant="blue" />
      <EarLevelCard earLabel="우측" metric={right} ready={ready} variant="pink" />
    </>
  );
}

type EarLevelCardProps = {
  earLabel: string;
  metric: HearingLevelMetric;
  ready: boolean;
  variant: 'blue' | 'pink';
};

function EarLevelCard({ earLabel, metric, ready, variant }: EarLevelCardProps) {
  const dbText = formatPercentMetric(metric.db, ready);
  const labelText = ready ? metric.label : '-';

  return (
    <article
      className={`line_wrap pd-12px ${variant === 'blue' ? 'blue' : 'pink'} flex_col_center`}
    >
      <span className="fw-700 lh-140 mb-6px">{earLabel}</span>
      <b
        className={`f-28px lh-140 mb-4px ${variant === 'blue' ? 't-navy' : 't-orange4'}`}
      >
        {dbText}
      </b>
      <p className="f-14px lh-140 t-grey">
        {dbText === '-' ? '-' : `dB · ${labelText}`}
      </p>
    </article>
  );
}

type SpeechUnderstandingGaugesProps = {
  speech: SpeechUnderstandingMetric;
  ready: boolean;
};

type AudiogramSpeechEvaluationProps = {
  audiogram: Audiogram | null | undefined;
  ready: boolean;
  /** before=Unaided(r/l_), after=Aided(r/l_aided_) */
  phase: AudiogramSpeechPhase;
};

/** 말소리 이해 능력 평가 — 단음절·문장 카드 (좌/우/양쪽) */
export function AudiogramSpeechEvaluation({
  audiogram,
  ready,
  phase,
}: AudiogramSpeechEvaluationProps) {
  const table = extractAudiogramSpeechTable(audiogram, phase);

  return (
    <div className="myhearing-features-speech-cards">
      <SpeechCategoryCard
        title="단어"
        scores={table.wrsSpeechScore}
        levels={table.wrsSpeechLv}
        ready={ready}
      />
      <SpeechCategoryCard
        title="문장"
        scores={table.srs}
        levels={table.srsSpeechLv}
        ready={ready}
      />
    </div>
  );
}

type SpeechCategoryCardProps = {
  title: string;
  scores: SpeechTriplet;
  levels?: SpeechTriplet;
  ready: boolean;
};

const SPEECH_EAR_CHANNELS = [
  { key: 'left' as const, label: '좌측', tone: 'left' as const },
  { key: 'right' as const, label: '우측', tone: 'right' as const },
  { key: 'au' as const, label: '양쪽', tone: 'au' as const },
];

function tripletHasData(values: SpeechTriplet): boolean {
  return values.left != null || values.right != null || values.au != null;
}

function SpeechCategoryCard({
  title,
  scores,
  levels,
  ready,
}: SpeechCategoryCardProps) {
  const hasAnyScore = ready && tripletHasData(scores);
  const footerLines = hasAnyScore
    ? SPEECH_EAR_CHANNELS.flatMap(({ key, label }) => {
        const levelDb = levels?.[key];
        if (levelDb == null) {
          return [];
        }
        return [`${label} ${formatLevelDbSubtitle(levelDb, true)}`];
      })
    : [];

  return (
    <article className="line_wrap myhearing-features-speech-cards__card">
      <b className="myhearing-features-speech-cards__title">{title}</b>

      {/* % 막대·숫자는 아래 착용 전후 비교에서 dB+이해도로 표시 — 일단 숨김 */}
      {/*
      {hasAnyScore ? (
        <div className="myhearing-features-speech-cards__ears">
          {SPEECH_EAR_CHANNELS.map(({ key, label, tone }) => (
            <SpeechEarBar
              key={key}
              label={label}
              tone={tone}
              percent={scores[key]}
              ready={ready}
            />
          ))}
        </div>
      ) : (
        <div className="myhearing-features-speech-cards__card-empty">
          <p className="myhearing-features-speech-cards__footer-text">
            {ready ? '기록 없음' : '-'}
          </p>
        </div>
      )}
      */}
      {!hasAnyScore ? (
        <div className="myhearing-features-speech-cards__card-empty">
          <p className="myhearing-features-speech-cards__footer-text">
            {ready ? '기록 없음' : '-'}
          </p>
        </div>
      ) : null}

      {footerLines.length > 0 ? (
        <div className="myhearing-features-speech-cards__footer">
          {footerLines.map((line) => (
            <p
              key={line}
              className="myhearing-features-speech-cards__footer-text"
            >
              {line}
            </p>
          ))}
        </div>
      ) : null}
    </article>
  );
}

type SpeechEarBarProps = {
  label: string;
  tone: 'left' | 'right' | 'au';
  percent: number | null;
  ready: boolean;
};

function SpeechEarBar({ label, tone, percent, ready }: SpeechEarBarProps) {
  if (!ready) {
    return (
      <div className="myhearing-features-speech-cards__row">
        <span className="myhearing-features-speech-cards__label">{label}</span>
        <span className="myhearing-features-speech-cards__empty-row">-</span>
      </div>
    );
  }

  if (percent == null) {
    return (
      <div className="myhearing-features-speech-cards__row">
        <span className="myhearing-features-speech-cards__label">{label}</span>
        <span className="myhearing-features-speech-cards__empty-row">
          기록 없음
        </span>
      </div>
    );
  }

  const clamped = Math.min(100, Math.max(0, Math.round(percent)));

  return (
    <div className="myhearing-features-speech-cards__row">
      <span className="myhearing-features-speech-cards__label">{label}</span>
      <div
        className="myhearing-features-speech-cards__track"
        role="meter"
        aria-label={`${label} ${clamped}%`}
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className={`myhearing-features-speech-cards__fill myhearing-features-speech-cards__fill--${tone}`}
          style={{ width: `${clamped}%` }}
        />
      </div>
      <span className="myhearing-features-speech-cards__percent">
        {formatPercentMetric(percent, true)}%
      </span>
    </div>
  );
}

type AudiogramSpeechComparisonProps = {
  audiogram: Audiogram | null | undefined;
  ready: boolean;
};

function speechCompareTone(
  improvement: SpeechCompareImprovement,
): 'up' | 'down' | '' {
  const positive = isSpeechComparePositive(improvement);
  if (positive === true) {
    return 'up';
  }
  if (positive === false) {
    return 'down';
  }
  return '';
}

/** 착용 전후 단음절·문장 비교 (좌측/우측/양쪽) */
export function AudiogramSpeechComparison({
  audiogram,
  ready,
}: AudiogramSpeechComparisonProps) {
  const beforeTable = extractAudiogramSpeechTable(audiogram, 'before');
  const afterTable = extractAudiogramSpeechTable(audiogram, 'after');

  return (
    <div className="myhearing-features-speech-cards myhearing-features-speech-cards--compare">
      <SpeechCompareCard
        title="단어"
        beforeScores={beforeTable.wrsSpeechScore}
        afterScores={afterTable.wrsSpeechScore}
        beforeLevels={beforeTable.wrsSpeechLv}
        afterLevels={afterTable.wrsSpeechLv}
        ready={ready}
      />
      <SpeechCompareCard
        title="문장"
        beforeScores={beforeTable.srs}
        afterScores={afterTable.srs}
        beforeLevels={beforeTable.srsSpeechLv}
        afterLevels={afterTable.srsSpeechLv}
        ready={ready}
      />
      <p className="myhearing-features-speech-cards__compare-hint">
        제시 음량(dB)이 낮아질수록, 더 작은 소리에서도 말소리를 잘 이해한다는
        뜻입니다.
      </p>
    </div>
  );
}

type SpeechCompareCardProps = {
  title: string;
  beforeScores: SpeechTriplet;
  afterScores: SpeechTriplet;
  beforeLevels?: SpeechTriplet;
  afterLevels?: SpeechTriplet;
  ready: boolean;
};

function SpeechCompareCard({
  title,
  beforeScores,
  afterScores,
  beforeLevels,
  afterLevels,
  ready,
}: SpeechCompareCardProps) {
  const hasAnyData =
    ready &&
    (tripletHasData(beforeScores) || tripletHasData(afterScores));

  const summary = summarizeSpeechCompareImprovement(
    beforeScores,
    afterScores,
    beforeLevels,
    afterLevels,
  );
  const summaryNarrative = buildSpeechCompareSummaryNarrative(
    beforeScores,
    afterScores,
    beforeLevels,
    afterLevels,
  );
  const summaryTone = speechCompareTone(summary);

  return (
    <article className="line_wrap myhearing-features-speech-cards__card myhearing-features-speech-cards__card--compare">
      <div className="myhearing-features-speech-cards__compare-head">
        <div className="myhearing-features-speech-cards__compare-head-text">
          <b className="myhearing-features-speech-cards__title">{title}</b>
          {hasAnyData && summaryNarrative ? (
            <p
              className={`myhearing-features-speech-cards__compare-summary ${
                summaryTone === 'up'
                  ? 'myhearing-features-speech-cards__compare-summary--up'
                  : summaryTone === 'down'
                    ? 'myhearing-features-speech-cards__compare-summary--down'
                    : ''
              }`}
            >
              {summaryNarrative}
            </p>
          ) : null}
        </div>
      </div>

      {hasAnyData ? (
        <div className="myhearing-features-speech-cards__compare-grid">
          {SPEECH_EAR_CHANNELS.map(({ key, label, tone }) => (
            <SpeechCompareEarRow
              key={key}
              label={label}
              tone={tone}
              beforeScore={beforeScores[key]}
              afterScore={afterScores[key]}
              beforeLevel={beforeLevels?.[key]}
              afterLevel={afterLevels?.[key]}
              ready={ready}
            />
          ))}
        </div>
      ) : (
        <div className="myhearing-features-speech-cards__card-empty">
          <p className="myhearing-features-speech-cards__footer-text">
            {ready ? '기록 없음' : '-'}
          </p>
        </div>
      )}
    </article>
  );
}

function formatComparePercent(
  value: number | null,
  ready: boolean,
): string {
  if (!ready || value == null) {
    return '-';
  }
  return `${Math.round(value)}%`;
}

type SpeechCompareEarRowProps = {
  label: string;
  tone: 'left' | 'right' | 'au';
  beforeScore: number | null;
  afterScore: number | null;
  beforeLevel?: number | null;
  afterLevel?: number | null;
  ready: boolean;
};

function SpeechCompareEarRow({
  label,
  tone,
  beforeScore,
  afterScore,
  beforeLevel,
  afterLevel,
  ready,
}: SpeechCompareEarRowProps) {
  const improvement = computeSpeechCompareImprovement(
    beforeScore,
    afterScore,
    beforeLevel ?? null,
    afterLevel ?? null,
  );
  const hasAny = beforeScore != null || afterScore != null;
  const compareTone = speechCompareTone(improvement);
  const narrative = buildSpeechCompareNarrative(
    beforeScore,
    afterScore,
    beforeLevel ?? null,
    afterLevel ?? null,
  );

  if (!ready) {
    return (
      <div className="myhearing-features-speech-cards__compare-ear">
        <span
          className={`myhearing-features-speech-cards__compare-ear-label myhearing-features-speech-cards__compare-ear-label--${tone}`}
        >
          {label}
        </span>
        <p className="myhearing-features-speech-cards__compare-ear-empty">-</p>
      </div>
    );
  }

  if (!hasAny) {
    return (
      <div className="myhearing-features-speech-cards__compare-ear">
        <span
          className={`myhearing-features-speech-cards__compare-ear-label myhearing-features-speech-cards__compare-ear-label--${tone}`}
        >
          {label}
        </span>
        <p className="myhearing-features-speech-cards__compare-ear-empty">
          기록 없음
        </p>
      </div>
    );
  }

  const narrativeClassName =
    compareTone === 'up'
      ? 'myhearing-features-speech-cards__compare-narrative--up'
      : compareTone === 'down'
        ? 'myhearing-features-speech-cards__compare-narrative--down'
        : '';

  return (
    <div className="myhearing-features-speech-cards__compare-ear">
      <span
        className={`myhearing-features-speech-cards__compare-ear-label myhearing-features-speech-cards__compare-ear-label--${tone}`}
      >
        {label}
      </span>

      <div className="myhearing-features-speech-cards__compare-scores">
        <div className="myhearing-features-speech-cards__compare-score myhearing-features-speech-cards__compare-score--before">
          <span className="myhearing-features-speech-cards__compare-score-tag">
            착용{'\u00A0'}전
          </span>
          <b>{formatComparePercent(beforeScore, true)}</b>
          {beforeLevel != null ? (
            <span className="myhearing-features-speech-cards__compare-level">
              {formatLevelDbSubtitle(beforeLevel, true)}
            </span>
          ) : null}
        </div>
        <span
          className="myhearing-features-speech-cards__compare-arrow"
          aria-hidden="true"
        >
          →
        </span>
        <div
          className={`myhearing-features-speech-cards__compare-score myhearing-features-speech-cards__compare-score--after myhearing-features-speech-cards__compare-score--${tone}`}
        >
          <span className="myhearing-features-speech-cards__compare-score-tag">
            착용{'\u00A0'}후
          </span>
          <b>{formatComparePercent(afterScore, true)}</b>
          {afterLevel != null ? (
            <span className="myhearing-features-speech-cards__compare-level">
              {formatLevelDbSubtitle(afterLevel, true)}
            </span>
          ) : null}
        </div>
      </div>

      {narrative ? (
        <p
          className={`myhearing-features-speech-cards__compare-narrative ${narrativeClassName}`}
        >
          {narrative}
        </p>
      ) : null}
    </div>
  );
}

/** 말소리 이해 능력 — WRS/SRS 게이지 */
export function SpeechUnderstandingGauges({
  speech,
  ready,
}: SpeechUnderstandingGaugesProps) {
  return (
    <article className="shadow_wrap line col_span_2 pt-11px pb-16px flex_col_center g-14px">
      <b className="f-14px lh-140">💬 말소리 이해 능력</b>
      <div className="flex_row g-50px">
        <SpeechGauge
          ready={ready}
          percent={speech.quietPercent}
          levelDb={speech.quietLevelDb}
          caption={speech.quietCaption}
          label="일반 환경"
          color="#00577D"
          trackColor="#9AA3AF"
          hasRecords={speech.quietHasRecords}
          improvementPercent={speech.quietImprovementPercent}
        />
        <SpeechGauge
          ready={ready}
          percent={speech.noisePercent}
          levelDb={speech.noiseLevelDb}
          caption={speech.noiseCaption}
          label="소음 환경"
          color="#FD9000"
          trackColor="#FFD9A8"
          hasRecords={speech.noiseHasRecords}
          improvementPercent={speech.noiseImprovementPercent}
        />
      </div>
    </article>
  );
}

type SpeechGaugeProps = {
  ready: boolean;
  percent: number | null;
  levelDb: number | null;
  caption?: string | null;
  label: string;
  color: string;
  trackColor: string;
  hasRecords?: boolean;
  improvementPercent?: number | null;
};

function SpeechGauge({
  ready,
  percent,
  levelDb,
  caption,
  label,
  color,
  trackColor,
  hasRecords,
  improvementPercent,
}: SpeechGaugeProps) {
  const showNoRecords = ready && hasRecords === false;
  const hasData = ready && !showNoRecords && percent != null;
  const subtitle =
    ready && caption
      ? caption
      : formatLevelDbSubtitle(levelDb, ready);
  const improvementLabel = formatSpeechImprovementLabel(improvementPercent);

  return (
    <div className="flex_col_center g-1px">
      {showNoRecords ? (
        <NoRecordsGaugePlaceholder label={label} />
      ) : hasData ? (
        <CircularGauge
          percent={Math.round(percent)}
          label={label}
          color={color}
          trackColor={trackColor}
        />
      ) : (
        <EmptyGaugePlaceholder label={label} />
      )}
      <span className="fw-500 f-13px lh-400 t-grey">
        {showNoRecords ? '기록 없음' : subtitle}
      </span>
      {improvementLabel ? (
        <span className="fw-500 f-13px lh-140 t-green">{improvementLabel}</span>
      ) : null}
    </div>
  );
}

function NoRecordsGaugePlaceholder({ label }: { label: string }) {
  return (
    <div
      className="flex_col_center g-4px"
      style={{ width: 88, height: 88 }}
      aria-label={label}
    >
      <span className="f-13px lh-140 t-grey">-</span>
    </div>
  );
}

function EmptyGaugePlaceholder({ label }: { label: string }) {
  return (
    <div
      className="flex_col_center g-4px"
      style={{ width: 88, height: 88 }}
      aria-label={label}
    >
      <span className="f-13px lh-140 t-grey">-</span>
    </div>
  );
}

type MetricValueProps = {
  ready: boolean;
  value: ReactNode;
  className?: string;
};

export function MetricValue({ ready, value, className }: MetricValueProps) {
  return <b className={className}>{ready ? value : '-'}</b>;
}

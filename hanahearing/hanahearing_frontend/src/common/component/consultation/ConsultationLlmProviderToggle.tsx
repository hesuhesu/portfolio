/** 상담 CARP·보고서 LLM 토글 — 백엔드 consultation.cap 기본 모델(정적) */
export type ConsultationLlmProvider = 'gemini' | 'openai' | 'claude';

const CONSULTATION_LLM_OPTIONS: {
  id: ConsultationLlmProvider;
  label: string;
  model: string;
}[] = [
  { id: 'gemini', label: 'Gemini', model: 'gemini-3.5-flash' },
  { id: 'openai', label: 'GPT', model: 'gpt-4.1' },
  { id: 'claude', label: 'Claude', model: 'claude-sonnet-4-6' },
];

type Props = {
  llmProvider: ConsultationLlmProvider;
  onChange: (provider: ConsultationLlmProvider) => void;
  disabled?: boolean;
  className?: string;
  /** false면 클릭 시 onUnavailableSelect (DB 키 미등록 등) */
  isProviderAvailable?: (provider: ConsultationLlmProvider) => boolean;
  onUnavailableSelect?: (provider: ConsultationLlmProvider) => void;
};

export function ConsultationLlmProviderToggle({
  llmProvider,
  onChange,
  disabled = false,
  className = 'me-8px',
  isProviderAvailable,
  onUnavailableSelect,
}: Props) {
  return (
    <div
      className={`btn-group my_textsubs_btns consultation_llm_seg ${className}`.trim()}
      role="group"
      aria-label="상담 요약 LLM"
    >
      {CONSULTATION_LLM_OPTIONS.map((option) => {
        const available = isProviderAvailable
          ? isProviderAvailable(option.id)
          : true;
        const isActive = available && llmProvider === option.id;
        return (
          <button
            key={option.id}
            type="button"
            data-llm={option.id}
            className={[
              isActive ? 'active' : '',
              !available ? 'is-unavailable' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            title={
              available
                ? option.model
                : `${option.label} 키가 등록되어 있지 않습니다. 본사에 문의해주세요.`
            }
            aria-disabled={!available}
            onClick={() => {
              if (!available) {
                onUnavailableSelect?.(option.id);
                return;
              }
              onChange(option.id);
            }}
            disabled={disabled}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

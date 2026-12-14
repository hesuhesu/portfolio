CREATE TABLE IF NOT EXISTS consultation_journey_ai_evaluation (
    evaluation_id BIGSERIAL PRIMARY KEY,
    consultation_id BIGINT NOT NULL
        REFERENCES consultation (consultation_id) ON DELETE CASCADE,
    template_item_id BIGINT NOT NULL,
    step_no INTEGER NOT NULL,
    item_label VARCHAR(255) NOT NULL,
    is_passed BOOLEAN NOT NULL,
    reason TEXT NOT NULL DEFAULT '',
    judged_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS ix_cjae_consultation_judged
    ON consultation_journey_ai_evaluation (consultation_id, judged_at DESC, evaluation_id DESC);

COMMENT ON TABLE consultation_journey_ai_evaluation IS
    '여정 상담 AI 판정 이력';
COMMENT ON COLUMN consultation_journey_ai_evaluation.evaluation_id IS
    'AI 평가 결과 ID';
COMMENT ON COLUMN consultation_journey_ai_evaluation.consultation_id IS
    '상담ID';
COMMENT ON COLUMN consultation_journey_ai_evaluation.template_item_id IS
    '체크리스트 템플릿 항목 ID';
COMMENT ON COLUMN consultation_journey_ai_evaluation.step_no IS
    '스텝 번호';
COMMENT ON COLUMN consultation_journey_ai_evaluation.item_label IS
    '항목 라벨';
COMMENT ON COLUMN consultation_journey_ai_evaluation.is_passed IS
    '통과여부';
COMMENT ON COLUMN consultation_journey_ai_evaluation.reason IS
    '사유';
COMMENT ON COLUMN consultation_journey_ai_evaluation.judged_at IS
    '판정시각';
COMMENT ON COLUMN consultation_journey_ai_evaluation.created_at IS
    '등록시각';

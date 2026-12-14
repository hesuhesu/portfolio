-- =============================================================================
-- 교차청음체험(CROSS) 체험 구분 제거 (개발 단계 — 운영 데이터 없음 가정)
-- 1) 스텝6 「현장청음 선호도 확인」 자동 규칙을 ONSITE 기준으로 전환 (현장청음 체험 1건 이상이면 자동 체크)
-- 2) 개발 DB의 CROSS 체험 행 정리: 여정·대표 카드의 참조를 먼저 끊고 experience 행 삭제
--    - experience_detail 은 ON DELETE CASCADE 로 함께 삭제된다
--    - V202606290001 의 experience_detail 참조 FK 때문에 삭제가 실패할 수 있다. 개발 DB에서 먼저 확인할 것
-- 롤백: 1)은 역방향 UPDATE 로 CROSS_EXPERIENCE_EXISTS 를 복구한다. 2)는 복구 불가(삭제)
-- =============================================================================

UPDATE journey_checklist_item_template
SET rule_type = 'ONSITE_EXPERIENCE_EXISTS',
    updated_at = NOW()
WHERE step_no = 6
  AND item_label = '현장 청음 선호도 확인'
  AND rule_type = 'MANUAL_ONLY'
  AND deleted_at IS NULL;

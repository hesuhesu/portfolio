-- =============================================================================
-- 스텝8 「초기 이득 설정」 단순 체크 → 파일 업로드 항목 전환 (기존 DB용)
-- - rule_type: MANUAL_ONLY → FILE_MIN_COUNT (스텝9 「착용 데이터 로깅 확인」과 동일 방식)
-- - rule_param_int=1: 첨부 1건 이상이면 자동 체크 (DEFAULT_FILE_MIN_COUNT=1과 정합)
-- - 프론트: FILE_MIN_COUNT 항목에는 기존 ServiceJourneyChecklistAttachmentBlock 이 자동 렌더 → 코드 변경 없음
-- - 백엔드: storeStepAttachment 는 스텝 번호 제한 없이 템플릿-스텝 매칭만 확인 → 코드 변경 없음
-- - allow_manual_yn=FALSE: 수동 체크 불가, 첨부 1건 이상 업로드 시 자동 체크
-- - template_item_id 유지 → 기존 첨부 FK 안전
-- =============================================================================

UPDATE journey_checklist_item_template
   SET rule_type       = 'FILE_MIN_COUNT',
       rule_param_int  = 1,
       allow_manual_yn = FALSE,
       updated_at      = NOW()
 WHERE step_no = 8
   AND item_label = '초기 이득 설정'
   AND deleted_at IS NULL;

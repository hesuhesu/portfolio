-- =============================================================================
-- 스텝8 「하나케어앱 OTP 설정」· 「K-APHAB 청각편익 프로파일 (24문항 부록)」 필수옵션 해제
-- - 대상: journey_checklist_item_template.required_yn → FALSE (행은 유지, 물리 삭제 아님)
-- - journey_step_item 은 건드리지 않음 (required_yn 은 템플릿 JOIN 으로만 사용)
-- - 멱등: 재실행해도 결과 동일
-- =============================================================================

UPDATE journey_checklist_item_template
   SET required_yn = FALSE,
       updated_at  = NOW()
 WHERE step_no = 8
   AND item_label IN ('하나케어앱 OTP 설정', 'K-APHAB 청각편익 프로파일 (24문항 부록)')
   AND deleted_at IS NULL;

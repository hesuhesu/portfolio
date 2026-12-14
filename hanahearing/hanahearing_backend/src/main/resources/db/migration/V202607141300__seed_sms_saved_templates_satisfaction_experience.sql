-- 저장문구 관리(sms_templates)용 S/E 시드
-- V202607141200 은 가맹 예약문구(sms_franchise_templates)만 넣었음 → 목록 API 는 sms_templates 조회

INSERT INTO sms_templates (sms_type, title, content, franchise_id)
SELECT t.sms_type,
			 t.title,
			 t.content,
			 t.franchise_id
FROM sms_franchise_templates t
WHERE t.sms_type IN ('S', 'E')
	AND NOT EXISTS (SELECT 1
									FROM sms_templates s
									WHERE s.franchise_id = t.franchise_id
										AND s.sms_type = t.sms_type
										AND s.is_deleted = false);

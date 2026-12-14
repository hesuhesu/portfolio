-- FCM 등록 토큰 컬럼 추가 (PostgreSQL)

ALTER TABLE mo_app_code
    ADD COLUMN IF NOT EXISTS fcm_token VARCHAR(512);

COMMENT ON COLUMN mo_app_code.fcm_token IS 'FCM 등록 토큰 — 네이티브에서 등록, 푸시 발송 시 사용';

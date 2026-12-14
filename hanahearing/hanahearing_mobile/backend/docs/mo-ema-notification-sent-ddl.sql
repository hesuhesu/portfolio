ALTER TABLE mo_ema_daily_scheduled_send_time
    ADD COLUMN IF NOT EXISTS notification_sent_at TIMESTAMP;

COMMENT ON COLUMN mo_ema_daily_scheduled_send_time.notification_sent_at IS 'FCM 알림 발송 완료 시각 — NULL이면 미발송';

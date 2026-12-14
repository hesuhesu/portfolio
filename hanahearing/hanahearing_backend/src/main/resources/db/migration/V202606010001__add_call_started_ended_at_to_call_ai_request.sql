-- callManager GetRecord의 Begin/EndTime을 request에 저장한다.
ALTER TABLE call_ai_classification_request
    ADD COLUMN IF NOT EXISTS call_started_at TIMESTAMP NULL,
    ADD COLUMN IF NOT EXISTS call_ended_at TIMESTAMP NULL;

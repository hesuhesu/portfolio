-- 공지사항 팝업 메타 저장 컬럼 추가
-- popupYn, popupStartAt, popupEndAt, popupPriority 값을 인코딩해 저장
ALTER TABLE community
    ADD COLUMN IF NOT EXISTS content_temp TEXT NULL
    COMMENT '팝업 메타 정보 (popupYn/popupStartAt/popupEndAt/popupPriority)';


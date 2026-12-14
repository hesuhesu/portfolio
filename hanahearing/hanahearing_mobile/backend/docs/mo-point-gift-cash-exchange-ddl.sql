-- =============================================================================
-- 모바일 포인트·기프트·환전 — 운영 DB 반영 DDL (PostgreSQL)
-- =============================================================================
-- 선행 조건 (이미 존재해야 함):
--   - mo_app_code
--   - mo_point_balance, mo_point_history  → docs/mo-point-ddl.sql
--
-- 실행 순서: 본 파일 1회 실행 (섹션 1 → 2 → 3)
-- 재실행: CREATE IF NOT EXISTS / INSERT ON CONFLICT 로 멱등
-- =============================================================================

-- -----------------------------------------------------------------------------
-- 1. mo_gift — 포인트 교환 카탈로그
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS mo_gift (
    gift_id     BIGSERIAL PRIMARY KEY,
    code        VARCHAR(64)  NOT NULL,  -- UK, 예: POINT_CASH, REPAIR_COUPON
    name        VARCHAR(200) NOT NULL,  -- 노출명
    description VARCHAR(500),           -- 설명
    price       BIGINT       NOT NULL DEFAULT 0,  -- 교환 필요 포인트 (환전 카탈로그는 0)
    created_at  TIMESTAMP    NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMP    NOT NULL DEFAULT NOW(),
    CONSTRAINT uk_mo_gift_code UNIQUE (code)
);

COMMENT ON TABLE mo_gift IS '모바일 포인트 교환 카탈로그';
COMMENT ON COLUMN mo_gift.code IS '카탈로그 식별 코드 (UK)';
COMMENT ON COLUMN mo_gift.price IS '쿠폰 교환 차감 포인트. POINT_CASH는 0(환전 API 별도)';

-- -----------------------------------------------------------------------------
-- 2. mo_gift_coupon — 포인트 교환으로 발급된 쿠폰
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS mo_gift_coupon (
    gift_coupon_id BIGSERIAL PRIMARY KEY,
    app_code_id    BIGINT       NOT NULL,  -- FK mo_app_code
    gift_id        BIGINT       NOT NULL,  -- FK mo_gift
    code           VARCHAR(64)  NOT NULL,  -- UK, 발급 쿠폰 코드 (예: HH-XXXX-XXXX)
    used_at        TIMESTAMP,             -- 사용 완료 시각
    expired_at     TIMESTAMP,             -- 유효 종료 시각
    created_at     TIMESTAMP    NOT NULL DEFAULT NOW(),
    CONSTRAINT uk_mo_gift_coupon_code UNIQUE (code),
    CONSTRAINT fk_mo_gift_coupon_app_code
        FOREIGN KEY (app_code_id) REFERENCES mo_app_code (app_code_id),
    CONSTRAINT fk_mo_gift_coupon_gift
        FOREIGN KEY (gift_id) REFERENCES mo_gift (gift_id)
);

CREATE INDEX IF NOT EXISTS idx_mo_gift_coupon_app_code_id
    ON mo_gift_coupon (app_code_id, gift_coupon_id DESC);

COMMENT ON TABLE mo_gift_coupon IS '포인트 교환 발급 쿠폰';
COMMENT ON COLUMN mo_gift_coupon.code IS '고객 노출 쿠폰 코드 (UK)';
COMMENT ON COLUMN mo_gift_coupon.used_at IS 'NULL=미사용';

-- 카탈로그 초기 데이터
INSERT INTO mo_gift (code, name, description, price)
VALUES
    ('POINT_CASH', '포인트 환전', '보유 포인트를 현금으로 환전 (1P = 1원)', 0),
    ('REPAIR_COUPON', '무상 수리 쿠폰', '보청기 수리 1회 무상 제공', 1000),
    ('UPGRADE_COUPON', '업그레이드 할인 쿠폰', '보청기 업그레이드 시 10% 할인 적용', 2000)
ON CONFLICT (code) DO NOTHING;

-- -----------------------------------------------------------------------------
-- 3. mo_point_cash_exchange — 포인트 현금 환전 신청
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS mo_point_cash_exchange (
    point_cash_exchange_id BIGSERIAL PRIMARY KEY,
    app_code_id            BIGINT       NOT NULL,  -- FK mo_app_code
    point_history_id       BIGINT,                 -- FK mo_point_history (차감 이력)
    bank                   VARCHAR(100) NOT NULL,  -- 은행명
    account_name           VARCHAR(100) NOT NULL,  -- 예금주
    account_number         VARCHAR(64)  NOT NULL,  -- 계좌번호 (- 없이)
    exchange_points        BIGINT       NOT NULL,  -- 환전 신청 포인트 (1P=1원)
    requested_at           TIMESTAMP    NOT NULL DEFAULT NOW(),  -- 신청일시
    status                 VARCHAR(32)  NOT NULL DEFAULT 'REQUESTED',  -- REQUESTED 등
    CONSTRAINT fk_mo_point_cash_exchange_app_code
        FOREIGN KEY (app_code_id) REFERENCES mo_app_code (app_code_id),
    CONSTRAINT fk_mo_point_cash_exchange_history
        FOREIGN KEY (point_history_id) REFERENCES mo_point_history (point_history_id)
);

CREATE INDEX IF NOT EXISTS idx_mo_point_cash_exchange_app_code_id
    ON mo_point_cash_exchange (app_code_id, point_cash_exchange_id DESC);

CREATE INDEX IF NOT EXISTS idx_mo_point_cash_exchange_requested_at
    ON mo_point_cash_exchange (requested_at DESC);

COMMENT ON TABLE mo_point_cash_exchange IS '포인트 현금 환전 신청';
COMMENT ON COLUMN mo_point_cash_exchange.point_history_id IS 'mo_point_history 차감 row (purpose=EXCHANGE, detail=CASH_EXCHANGE)';
COMMENT ON COLUMN mo_point_cash_exchange.exchange_points IS '환전 신청 포인트. 최소 500P (애플리케이션 검증)';
COMMENT ON COLUMN mo_point_cash_exchange.requested_at IS '신청일시';
COMMENT ON COLUMN mo_point_cash_exchange.status IS '신청 상태. 기본 REQUESTED';

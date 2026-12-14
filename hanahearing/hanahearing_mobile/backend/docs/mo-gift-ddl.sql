-- mo_gift / mo_gift_coupon (PostgreSQL) — 기프트 카탈로그·발급 쿠폰
-- 운영 일괄 반영: mo-point-gift-cash-exchange-ddl.sql 사용 권장

CREATE TABLE IF NOT EXISTS mo_gift (
    gift_id     BIGSERIAL PRIMARY KEY,
    code        VARCHAR(64)  NOT NULL,
    name        VARCHAR(200) NOT NULL,
    description VARCHAR(500),
    price       BIGINT       NOT NULL DEFAULT 0,
    created_at  TIMESTAMP    NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMP    NOT NULL DEFAULT NOW(),
    CONSTRAINT uk_mo_gift_code UNIQUE (code)
);

CREATE TABLE IF NOT EXISTS mo_gift_coupon (
    gift_coupon_id BIGSERIAL PRIMARY KEY,
    app_code_id    BIGINT       NOT NULL,
    gift_id        BIGINT       NOT NULL,
    code           VARCHAR(64)  NOT NULL,
    used_at        TIMESTAMP,
    expired_at     TIMESTAMP,
    created_at     TIMESTAMP    NOT NULL DEFAULT NOW(),
    CONSTRAINT uk_mo_gift_coupon_code UNIQUE (code),
    CONSTRAINT fk_mo_gift_coupon_app_code
        FOREIGN KEY (app_code_id) REFERENCES mo_app_code (app_code_id),
    CONSTRAINT fk_mo_gift_coupon_gift
        FOREIGN KEY (gift_id) REFERENCES mo_gift (gift_id)
);

CREATE INDEX IF NOT EXISTS idx_mo_gift_coupon_app_code_id
    ON mo_gift_coupon (app_code_id, gift_coupon_id DESC);

INSERT INTO mo_gift (code, name, description, price)
VALUES
    ('POINT_CASH', '포인트 환전', '보유 포인트를 현금으로 환전 (1P = 1원)', 0),
    ('REPAIR_COUPON', '무상 수리 쿠폰', '보청기 수리 1회 무상 제공', 1000),
    ('UPGRADE_COUPON', '업그레이드 할인 쿠폰', '보청기 업그레이드 시 10% 할인 적용', 2000)
ON CONFLICT (code) DO NOTHING;

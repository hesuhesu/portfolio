-- ============================================================
-- UserTermsAgreement Extended Tracking Migration
-- 이용약관 동의 추적 기능 강화
-- ============================================================

-- 1. user_terms_agreement 테이블에 새로운 컬럼 추가
ALTER TABLE user_terms_agreement
    ADD COLUMN agreed BOOLEAN DEFAULT true,
    ADD COLUMN user_name VARCHAR(255),
    ADD COLUMN registration_number VARCHAR(100),
    ADD COLUMN sign TEXT,
    ADD COLUMN franchise_id INTEGER,
    ADD COLUMN franchise_name VARCHAR(100),
    ADD COLUMN login_id VARCHAR(50),
    ADD COLUMN email VARCHAR(100),
    ADD COLUMN ip VARCHAR(45),
    ADD COLUMN user_agent VARCHAR(500),
    ADD COLUMN terms_version VARCHAR(20),
    ADD COLUMN title VARCHAR(200),
    ADD COLUMN content TEXT,
    ADD COLUMN public_key TEXT,
    ADD COLUMN agreement_text_hash VARCHAR(64);

-- 2. 컬럼 설명 추가
COMMENT ON COLUMN user_terms_agreement.agreed IS '이용약관 동의 여부';
COMMENT ON COLUMN user_terms_agreement.user_name IS '동의 시 사용자 이름';
COMMENT ON COLUMN user_terms_agreement.registration_number IS '주민등록번호 또는 사업자등록번호';
COMMENT ON COLUMN user_terms_agreement.sign IS 'RSA 서명 데이터';
COMMENT ON COLUMN user_terms_agreement.franchise_id IS '동의 시 소속 가맹점 ID';
COMMENT ON COLUMN user_terms_agreement.franchise_name IS '동의 시 소속 가맹점명';
COMMENT ON COLUMN user_terms_agreement.login_id IS '동의 시 로그인 ID';
COMMENT ON COLUMN user_terms_agreement.email IS '동의 시 이메일';
COMMENT ON COLUMN user_terms_agreement.ip IS '동의 시 클라이언트 IP 주소';
COMMENT ON COLUMN user_terms_agreement.user_agent IS '동의 시 User-Agent 정보';
COMMENT ON COLUMN user_terms_agreement.terms_version IS '동의한 약관의 버전';
COMMENT ON COLUMN user_terms_agreement.title IS '동의 시점의 약관 제목';
COMMENT ON COLUMN user_terms_agreement.content IS '동의 시점의 약관 내용';
COMMENT ON COLUMN user_terms_agreement.public_key IS 'RSA 서명 검증용 공개키 (Base64 인코딩)';
COMMENT ON COLUMN user_terms_agreement.agreement_text_hash IS '약관 동의 JSON 데이터의 SHA256 해시값 (서명 검증용)';


-- 3. 기존 레코드의 agreed 값을 true로 업데이트 (이미 동의한 기록이므로)
UPDATE user_terms_agreement
SET agreed = true
WHERE agreed IS NULL;


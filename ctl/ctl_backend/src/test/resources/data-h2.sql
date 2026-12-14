-- 사용자 관리 테스트 데이터
-- 비밀번호: 1234 (BCrypt)

INSERT INTO department (id, name) VALUES
(1, '개발팀'),
(2, '경영지원팀');

INSERT INTO "position" (id, name) VALUES
(1, '팀장'),
(2, '대리'),
(3, '사원');

INSERT INTO menu (id, name) VALUES
(1, '대시보드'),
(2, '데일리 리포트'),
(3, '선적서류 관리'),
(4, '특이사항 관리'),
(5, '업무 진행 현황'),
(6, '승인 처리'),
(7, '사용자 관리'),
(8, '업체 관리'),
(9, 'Rule 관리');

INSERT INTO member_info (id, name, email, phone, join_date, position_id, department_id) VALUES
(1, '관리자', 'admin@example.com', '010-1111-1111', '2020-01-01', 1, 1),
(2, '홍길동', 'hong@example.com', '010-2222-2222', '2022-03-15', 3, 1),
(3, '김철수', 'kim@example.com', '010-3333-3333', '2023-06-01', 2, 2);

INSERT INTO member (
    id,
    login_id,
    password,
    auth_code,
    member_info_id,
    role,
    identify_key,
    status,
    last_login_time
) VALUES
(
    1,
    'admin01',
    '$2a$10$QaO/cDlb1ddZ389jZuhl/ul00Urf2EAzna9SdXe5Dt3pMI0e0K.Zm',
    '000000',
    1,
    '2',
    '11111111-1111-1111-1111-111111111111',
    '1',
    NULL
),
(
    2,
    'hong12',
    '$2a$10$QaO/cDlb1ddZ389jZuhl/ul00Urf2EAzna9SdXe5Dt3pMI0e0K.Zm',
    '000000',
    2,
    '1',
    '22222222-2222-2222-2222-222222222222',
    '1',
    TIMESTAMP '2026-06-18 09:00:00'
),
(
    3,
    'kim34',
    '$2a$10$QaO/cDlb1ddZ389jZuhl/ul00Urf2EAzna9SdXe5Dt3pMI0e0K.Zm',
    '000000',
    3,
    '1',
    '33333333-3333-3333-3333-333333333333',
    '2',
    NULL
);

INSERT INTO menu_role_list (id, member_id, menu_id, role) VALUES
(1, 2, 1, 7),
(2, 2, 2, 1),
(3, 2, 3, 0),
(4, 2, 7, 3);

ALTER TABLE department ALTER COLUMN id RESTART WITH 10;
ALTER TABLE "position" ALTER COLUMN id RESTART WITH 4;
ALTER TABLE menu ALTER COLUMN id RESTART WITH 10;
ALTER TABLE member_info ALTER COLUMN id RESTART WITH 4;
ALTER TABLE member ALTER COLUMN id RESTART WITH 4;
ALTER TABLE menu_role_list ALTER COLUMN id RESTART WITH 10;

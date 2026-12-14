-- EMA 청취기록 설문 마스터 (흐름도 정본, F1 자유기술 제외)
-- 실행 전: 기존 문항 데이터가 있으면 백업 후 적용
-- 로컬/개발 DB에서 psql 등으로 1회 실행

DELETE FROM mo_ema_question_branch_item;
DELETE FROM mo_ema_question_branch;
DELETE FROM mo_ema_question_item;
DELETE FROM mo_ema_question;

-- 질문 (code 정본: Q1~Q4 공통, N1~N2 미착용, Y1~Y3 착용)
INSERT INTO mo_ema_question (ema_question_id, code, text, is_start, is_multi_response) VALUES
(1, 'Q1', E'지금 보청기를\n착용하고 계신가요?', TRUE, FALSE),
(2, 'Q2', '지금 어디에 계세요?', FALSE, FALSE),
(3, 'Q3', '무엇을 하고 계세요?', FALSE, FALSE),
(4, 'Q4', '주변이 얼마나 시끄럽나요?', FALSE, FALSE),
(5, 'N1', '지금 착용하지 않은 이유는? (모두 선택)', FALSE, TRUE),
(6, 'N2', '착용하지 않아 듣는 데 불편한 정도는?', FALSE, FALSE),
(7, 'Y1', '듣고 싶은 소리가 얼마나 잘 들렸나요?', FALSE, FALSE),
(8, 'Y2', '그 소리를 듣는 데 노력이 얼마나 필요했나요?', FALSE, FALSE),
(9, 'Y3', '어떤 점이 불편했나요?', FALSE, TRUE);

SELECT setval(pg_get_serial_sequence('mo_ema_question', 'ema_question_id'), 9, TRUE);

-- Q1
INSERT INTO mo_ema_question_item (ema_question_item_id, ema_question_id, text) VALUES
(101, 1, '네, 착용 중이에요'),
(102, 1, '아니오');

-- Q2
INSERT INTO mo_ema_question_item (ema_question_item_id, ema_question_id, text) VALUES
(201, 2, '집 안'),
(202, 2, '식당/카페'),
(203, 2, '병원/관공서'),
(204, 2, '야외/거리'),
(205, 2, '직장/모임');

-- Q3
INSERT INTO mo_ema_question_item (ema_question_item_id, ema_question_id, text) VALUES
(301, 3, '아무것도 듣지 않음'),
(302, 3, 'TV/영상 시청'),
(303, 3, '1:1 대화'),
(304, 3, '여러 명 대화'),
(305, 3, '전화 통화');

-- Q4 · N2 · Y1 · Y2 (5점 척도 — 순서 1~5)
INSERT INTO mo_ema_question_item (ema_question_item_id, ema_question_id, text) VALUES
(401, 4, '1 (조용함)'),
(402, 4, '2'),
(403, 4, '3'),
(404, 4, '4'),
(405, 4, '5 (시끄러움)'),
(601, 6, '1 (불편 없음)'),
(602, 6, '2'),
(603, 6, '3'),
(604, 6, '4'),
(605, 6, '5 (매우 불편)'),
(701, 7, '1'),
(702, 7, '2'),
(703, 7, '3'),
(704, 7, '4'),
(705, 7, '5'),
(801, 8, '1'),
(802, 8, '2'),
(803, 8, '3'),
(804, 8, '4'),
(805, 8, '5');

-- N1 (복수)
INSERT INTO mo_ema_question_item (ema_question_item_id, ema_question_id, text) VALUES
(501, 5, '조용해서 필요 없음'),
(502, 5, '혼자 있어서'),
(503, 5, '휴식/수면'),
(504, 5, '착용감 불편'),
(505, 5, '소리가 거슬림'),
(506, 5, '충전/배터리/고장'),
(507, 5, '깜빡함'),
(508, 5, '방금 벗음'),
(509, 5, '외관/의식'),
(510, 5, '물/땀/운동'),
(511, 5, '기타');

-- Y3 (복수)
INSERT INTO mo_ema_question_item (ema_question_item_id, ema_question_id, text) VALUES
(901, 9, '소리가 너무 크거나 시끄러움'),
(902, 9, '소리 질감/울림'),
(903, 9, '말소리가 잘 안 들림'),
(904, 9, '울림/피드백/잡음'),
(905, 9, '내 목소리가 어색함'),
(906, 9, '착용감 불편'),
(907, 9, '연결/배터리 문제');

SELECT setval(pg_get_serial_sequence('mo_ema_question_item', 'ema_question_item_id'), 907, TRUE);

-- 분기: Q1~Q4 선형, Q4 이후·Y2 이후는 앱에서 code 게이트 처리
INSERT INTO mo_ema_question_branch
    (ema_question_branch_id, ema_question_id, next_ema_question_id, is_default, condition_type, priority)
VALUES
(1, 1, 2, TRUE, 'ANY', NULL),
(2, 2, 3, TRUE, 'ANY', NULL),
(3, 3, 4, TRUE, 'ANY', NULL),
(4, 4, NULL, TRUE, 'ANY', NULL),
(5, 5, 6, TRUE, 'ANY', NULL),
(6, 6, NULL, TRUE, 'ANY', NULL),
(7, 7, 8, TRUE, 'ANY', NULL),
(8, 8, NULL, TRUE, 'ANY', NULL),
(9, 9, NULL, TRUE, 'ANY', NULL);

SELECT setval(pg_get_serial_sequence('mo_ema_question_branch', 'ema_question_branch_id'), 9, TRUE);

-- 기존 DB에 시드 전체 재적용이 어려울 때: 복수 선택 플래그만 보정
-- UPDATE mo_ema_question SET is_multi_response = TRUE WHERE code IN ('N1', 'Y3');

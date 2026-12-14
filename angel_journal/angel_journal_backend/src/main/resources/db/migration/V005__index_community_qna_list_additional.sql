-- QnA 리스트 조회 추가 최적화 인덱스
-- 1) category + flag + regist_dt: 공개/비공개 필터 + 최신순 정렬 최적화
CREATE INDEX idx_community_category_flag_regist_dt
    ON community (category, flag, regist_dt);

-- 2) category + regist_memoid + regist_dt: "내 문의글만 보기" + 최신순 정렬 최적화
CREATE INDEX idx_community_category_regist_memoid_regist_dt
    ON community (category, regist_memoid, regist_dt);

-- 3) reply의 com_id + id: 게시글별 댓글 집계 및 admin 답변 존재 체크 최적화
CREATE INDEX idx_reply_com_id_id
    ON reply (com_id, id);

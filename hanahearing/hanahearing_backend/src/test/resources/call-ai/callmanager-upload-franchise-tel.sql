-- callManager 업로드 통합테스트: franchise_id=2 의 franchise_tel 을 callee(인바운드)·caller(아웃바운드) 매칭용으로 맞춤
UPDATE franchise
SET franchise_tel = '0232889305'
WHERE franchise_id = 2;

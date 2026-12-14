-- 만족도 조사(S) · T 기간 만료 안내(E) 가맹 예약문구 시드 (신규 타입, 기존 가맹 전수)

INSERT INTO sms_franchise_templates (sms_type, title, content, franchise_id, is_enable)
SELECT 'S',
			 '만족도 조사',
			 $s$[하나히어링 %센터명%]
						
%고객명%님 안녕하세요,
하나히어링 %센터명%입니다.
						
고객님의 방문이 더 맑은 소리와 편안한 일상을 회복하는 시작이 되었기를 바랍니다.
						
저희 센터의 상담 태도, 설명, 소리 만족도 등 전반적인 서비스는 어떠셨을까요?
한 줄로 짧게 남겨주셔도 좋고, 아래 중 하나를 선택해 회신해주셔도 됩니다.
						
[1] 매우 만족
[2] 보통이에요
[3] 아쉬움이 있어요
						
고객님의 솔직한 의견은 저희가 더 나은 센터로 성장 하는 데 큰 힘이 됩니다.
혹시 불편했던 점이나 추가로 궁금한 점이 있다면 언제든 답장 주세요.
						
하나히어링은 ‘잘 듣는 행복’을 위해 늘 고객 곁에 있습니다.
감사합니다.^^*
$s$,
			 f.franchise_id,
			 FALSE
FROM franchise f
WHERE NOT EXISTS (SELECT 1
									FROM sms_franchise_templates t
									WHERE t.franchise_id = f.franchise_id
										AND t.sms_type = 'S');

INSERT INTO sms_franchise_templates (sms_type, title, content, franchise_id, is_enable)
SELECT 'E',
			 'T 기간 만료 안내',
			 $e$[하나히어링 %센터명%]
						
%고객명%님 안녕하세요,
하나히어링 %센터명%입니다.
						
고객님의 체험(T) 기간이 %예정일시%에 종료됩니다.
체험 기기 반납·연장·구매 상담이 필요하시면 센터로 연락 부탁드립니다.
						
감사합니다. ^^*
						
☏ 대표 전화
%센터번호%
						
◈ 운영시간
평일
9:00~18:00
토요일
9:00~15:00
일,공휴일 휴무(별도예약 가능)
$e$,
			 f.franchise_id,
			 FALSE
FROM franchise f
WHERE NOT EXISTS (SELECT 1
									FROM sms_franchise_templates t
									WHERE t.franchise_id = f.franchise_id
										AND t.sms_type = 'E');

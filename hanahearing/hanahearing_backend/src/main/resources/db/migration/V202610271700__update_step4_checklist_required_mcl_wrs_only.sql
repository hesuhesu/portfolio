-- 스텝4: MCL·WRS만 필수, 나머지(SRT·UCL·SRS 등) 미필수
-- required_yn은 템플릿 JOIN으로만 사용하므로 journey_step_item 백필은 없다.

UPDATE journey_checklist_item_template
   SET required_yn = CASE
                         WHEN item_label IN ('MCL 검사', 'WRS 검사') THEN TRUE
                         ELSE FALSE
                     END,
       updated_at  = NOW()
 WHERE step_no = 4
   AND deleted_at IS NULL;

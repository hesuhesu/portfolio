# 선택적 연속 실행
/phase1 /phase2 /phase3는 독립 실행 가능. /pipeline만 여러 단계를 순서대로 실행한다.
기본 start=phase2로 phase2 -> phase3. start=phase1이면 phase1 -> phase2 -> phase3. 프로젝트/scope/버전을 전달.
연속 실행에서는 이전 단계 FAIL/BLOCKED/NOT_RUN의 원인이 다음 작업에 영향을 주는지 확인하고 영향 작업만 차단한다. 가능한 다음 작업은 수행하고 앞 단계 실패를 최종 보고에서 숨기지 않는다. 개별 명령에 이전 PASS 요구를 적용하지 않는다. 배포는 포함하지 않음.

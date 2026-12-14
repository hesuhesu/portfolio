# Figma Fidelity — v6

## v6 — Figma 충실 구현 최상위 원칙
Figma가 제공되면 DESIGN_MODE=FIGMA_STRICT를 선언하고 docs/figma-fidelity.md를 읽는다. Figma는 UI 시각 표현의 기준이다. 창작·미화·UX 개선·구현 편의를 이유로 재설계하지 않는다. 레이아웃, 위치, 크기, 간격, 폰트, 색상, border/radius/shadow, 아이콘/이미지, 버튼/테이블/폼, 정보 구조의 임의 변경 및 UI 추가/삭제를 금지한다. 정확한 값은 MCP에서 확인하며 추측으로 대체하지 않는다.
불명확한 반응형/상태/Variant, 누락된 에셋·폰트, 상충하는 디자인은 Design Decision Required로 대상·확인된 근거·미확정 내용·가능한 방법·추천안·영향을 먼저 보고하고 개발자 확인 후 해당 부분을 구현한다. 추천안 자동 적용 금지. 독립적으로 확인된 부분은 계속 진행한다.
Figma와 요구사항의 기능·권한·validation이 충돌하면 Figma를 이유로 기능을 삭제하지 않고 충돌을 보고한다. 사용자 명시 결정이 우선한다. Figma 미제공 시 DESIGN_MODE=DESIGN_ALLOWED로 기록하되 요청 범위/기존 디자인 체계를 따른다. Figma 접근 실패는 미제공으로 간주하지 않는다.

시각 기준: 사용자 승인 결정 → 해당 node의 직접 확인 값 및 Component/Variant/Token → 원본 Asset/render. 같은 Figma 자료가 서로 다르면 임의 우선 적용하지 않고 확인한다. 기존 디자인 시스템과 Agent 추론은 원본을 바꾸는 근거가 아니다.
CSS 구현 방법은 선택할 수 있지만 화면 결과를 변경할 권한은 없다. Auto Layout/Hug/Fill/Fixed/constraints를 확인하고 flex/grid/absolute를 원본 동작에 맞게 사용한다.

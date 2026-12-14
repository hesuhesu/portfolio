export interface ManufacturerSelectorProps {
  // 제어 Props (Controlled Component)
  value: (number | null)[]; // 선택된 제조사 ID 배열 (null = 미선택)
  onChange: (value: (number | null)[]) => void;

  // UI Props
  readOnly?: boolean; // 읽기 전용 모드 (기본: false)
  required?: boolean; // 필수 입력 표시 (기본: false)
  disabled?: boolean; // 비활성화 (기본: false)
  className?: string; // 추가 CSS 클래스
  label?: string; // 레이블 텍스트 (기본: "제조사")
}

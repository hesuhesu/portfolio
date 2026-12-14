interface ToggleProps {
  value?: boolean | null;
  onChange?: (value: boolean) => void;
  label?: string;
  disable?: boolean; // 선택적
}

export const Toggle: React.FC<ToggleProps> = ({
  value = false,
  onChange,
  label,
  disable = false,
}) => {
  const handleClick = () => {
    if (disable) return; // ✅ 비활성화 상태면 클릭 무시
    onChange?.(!value);
  };

  return (
    <div
      className={`d-flex align-items-center gap-2 ${disable ? 'opacity-50' : ''}`} // ✅ 비활성화 시 투명 처리
    >
      {label && <span className="default-font me-2">{label}</span>}
      <div
        className={`custom-toggle ${value ? 'on' : 'off'} ${disable ? 'disabled' : ''}`} // optional: CSS 클래스
        onClick={handleClick}
        style={{ pointerEvents: disable ? 'none' : 'auto' }} // 클릭 자체 방지
      >
        <div className="toggle-circle"></div>
      </div>
    </div>
  );
};

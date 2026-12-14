import { useState, type ReactNode } from 'react';

interface AccordionPublishProps {
  /** 헤더 영역에 들어갈 컨텐츠 */
  header?: ReactNode;
  /** 펼쳤을 때 보일 본문 컨텐츠 */
  children?: ReactNode;
  /** 처음에 열려있을지 여부 (비제어 모드 기본값) */
  defaultOpen?: boolean;
  /** 열림 상태 (이 값을 넘기면 제어 모드로 동작) */
  open?: boolean;
  /** 열림/닫힘이 토글될 때 호출 */
  onToggle?: (open: boolean) => void;
  /** step_accord_main에 추가할 클래스 */
  mainClassName?: string;
  /** true면 클릭/토글 비활성화, 화살표도 숨김 */
  disabled?: boolean;
}

const StepAccordion = ({
  header,
  children,
  defaultOpen = false,
  open,
  onToggle,
  mainClassName,
  disabled = false,
}: AccordionPublishProps) => {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);

  const isControlled = open !== undefined;
  const isOpen = isControlled ? open : internalOpen;

  const handleToggle = () => {
    if (disabled) return;

    const next = !isOpen;
    if (!isControlled) {
      setInternalOpen(next);
    }
    onToggle?.(next);
  };

  return (
    <section className="step_accord_wrap">
      <div
        className="step_accord_header pointer"
        role="button"
        tabIndex={disabled ? -1 : 0}
        onClick={handleToggle}
      >
        <div className="flex_row_between_center">
          {header}
          {!disabled && (
            <div
              className={`step_accord_arrow${isOpen ? ' open' : ''}`}
              aria-expanded={isOpen}
              aria-label={isOpen ? '내용 접기' : '내용 펼치기'}
            />
          )}
        </div>
      </div>
      {isOpen ? (
        <div
          className={`step_accord_main${mainClassName ? ` ${mainClassName}` : ''}`}
        >
          {children}
        </div>
      ) : null}
    </section>
  );
};

export default StepAccordion;

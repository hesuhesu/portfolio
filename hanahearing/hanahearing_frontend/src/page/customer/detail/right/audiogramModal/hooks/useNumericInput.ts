import { useCallback } from 'react';
import { FieldValues, Path, PathValue, UseFormSetValue } from 'react-hook-form';

interface Props<TFieldValues extends FieldValues = FieldValues> {
  setValue: UseFormSetValue<TFieldValues>;
}

/**
 * 숫자와 소수점만 입력 허용하는 훅
 * @description
 * - 숫자(0-9)와 소수점(.)만 입력 허용
 * - 소수점 중복 입력 방지
 * - 첫 번째 문자로 소수점 입력 방지
 * - 포커스 아웃 시 빈 값을 0으로 자동 설정
 */
export function useNumericInput<TFieldValues extends FieldValues = FieldValues>(
  props: Props<TFieldValues>,
) {
  const { setValue } = props;

  /**
   * 숫자와 소수점만 입력 허용하는 키다운 핸들러
   */
  const handleNumericKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      const allowedKeys = [
        'Backspace',
        'Delete',
        'Tab',
        'Escape',
        'Enter',
        'Home',
        'End',
        'ArrowLeft',
        'ArrowRight',
        'ArrowUp',
        'ArrowDown',
      ];

      const isNumber = e.key >= '0' && e.key <= '9';
      const isDecimal = e.key === '.';
      const isAllowedKey = allowedKeys.includes(e.key);
      const isCtrlA = e.ctrlKey && e.key === 'a';
      const isCtrlC = e.ctrlKey && e.key === 'c';
      const isCtrlV = e.ctrlKey && e.key === 'v';
      const isCtrlX = e.ctrlKey && e.key === 'x';

      // 기본 허용 키들 (숫자, 기능키, 단축키)
      if (
        isNumber ||
        isAllowedKey ||
        isCtrlA ||
        isCtrlC ||
        isCtrlV ||
        isCtrlX
      ) {
        return; // 입력 허용
      }

      // 소수점 입력 검증
      if (isDecimal) {
        const input = e.target as HTMLInputElement;
        const currentValue = input.value;
        const cursorPosition = input.selectionStart || 0;

        // 이미 소수점이 있는지 확인
        if (currentValue.includes('.')) {
          e.preventDefault(); // 소수점이 이미 있으면 입력 차단
          return;
        }

        // 빈 값이거나 첫 번째 문자가 소수점인 경우 차단
        if (currentValue === '' || cursorPosition === 0) {
          e.preventDefault();
          return;
        }
      } else {
        // 숫자도 소수점도 아닌 경우 입력 차단
        e.preventDefault();
      }
    },
    [],
  );

  /**
   * 포커스 아웃 시 빈 값을 0으로 처리하는 핸들러 생성
   */
  const createBlurHandler = useCallback(
    (fieldName: Path<TFieldValues>, emptyAsZero: boolean = true) => {
      return (e: React.FocusEvent<HTMLInputElement>) => {
        const value = e.target.value.trim();
        if (value === '') {
          setValue(
            fieldName,
            (emptyAsZero ? '0' : null) as PathValue<
              TFieldValues,
              Path<TFieldValues>
            >,
          );
        }
      };
    },
    [setValue],
  );

  return {
    handleNumericKeyDown,
    createBlurHandler,
  };
}

export default useNumericInput;

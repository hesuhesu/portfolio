import { useCallback } from 'react';

import { FieldValues, Path, PathValue, UseFormSetValue } from 'react-hook-form';
import { restoreCommaInputSelection } from '../../../../../../common/utils/audiogramCommaInputCursor';

interface Props<TFieldValues extends FieldValues = FieldValues> {
  setValue: UseFormSetValue<TFieldValues>;
}

/**

 * 숫자, 쉼표, x(NR 표시) 입력을 허용하고 쉼표 10개 고정 패턴을 유지하는 훅

 * @description

 * - 숫자(0-9), 쉼표(,), x/X(NR 표시용) 입력 허용

 * - 쉼표 개수는 정확히 10개로 고정

 * - 포커스 아웃 시 빈 값을 기본 패턴(,,,,,,,,,,)으로 설정

 */

export function useCommaInput<TFieldValues extends FieldValues = FieldValues>(
  props: Props<TFieldValues>,
) {
  const { setValue } = props;

  /**

   * 숫자, 쉼표, x(NR 표시) 입력을 허용하는 키다운 핸들러

   */

  const handleCommaKeyDown = useCallback(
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

      const isComma = e.key === ',';

      const isX = e.key === 'x' || e.key === 'X'; // NR 표시용

      const isAllowedKey = allowedKeys.includes(e.key);

      const isCtrlA = e.ctrlKey && e.key === 'a';

      const isCtrlC = e.ctrlKey && e.key === 'c';

      const isCtrlV = e.ctrlKey && e.key === 'v';

      const isCtrlX = e.ctrlKey && e.key === 'x';

      // 기본 허용 키들 (숫자, 쉼표, x, 기능키, 단축키)

      if (
        isNumber ||
        isComma ||
        isX ||
        isAllowedKey ||
        isCtrlA ||
        isCtrlC ||
        isCtrlV ||
        isCtrlX
      ) {
        return; // 입력 허용
      }

      // 숫자도 쉼표도 아닌 경우 입력 차단

      e.preventDefault();
    },

    [],
  );

  /**

   * 포커스 아웃 시 빈 값을 기본 패턴으로 처리하는 핸들러 생성

   */

  const createBlurHandler = useCallback(
    (fieldName: Path<TFieldValues>) => {
      return (e: React.FocusEvent<HTMLInputElement>) => {
        const value = e.target.value.trim();

        if (value === '') {
          setValue(
            fieldName,

            ',,,,,,,,,,' as PathValue<TFieldValues, Path<TFieldValues>>,
          );
        }
      };
    },

    [setValue],
  );

  /**

   * 쉼표 개수를 10개로 유지하는 입력 핸들러

   */

  const handleCommaInput = useCallback(
    (e: React.FormEvent<HTMLInputElement>) => {
      const input = e.target as HTMLInputElement;

      const value = input.value;

      const fieldName = input.name; // React Hook Form의 name 속성에서 필드명 가져오기
      const selectionStart = input.selectionStart ?? value.length;

      // 쉼표 개수 계산

      const commaCount = (value.match(/,/g) || []).length;

      // 쉼표가 10개가 아닌 경우 패턴 보정 (붙여넣기 시 쉼표 구분 값 단위로 처리)

      if (commaCount !== 10) {
        const segments = value

          .split(',')

          .map((s) => s.trim().replace(/[^0-9xX]/gi, ''))

          .slice(0, 11);

        // 11개 자리에 맞춰 빈 자리는 빈 문자열로 채움

        while (segments.length < 11) {
          segments.push('');
        }

        const correctedValue = segments.join(',');

        if (fieldName) {
          setValue(
            fieldName as Path<TFieldValues>,

            correctedValue as PathValue<TFieldValues, Path<TFieldValues>>,
          );
          restoreCommaInputSelection(
            input,
            value,
            correctedValue,
            selectionStart,
          );
        }
      }
    },

    [setValue],
  );

  return {
    handleCommaKeyDown,

    handleCommaInput,

    createBlurHandler,
  };
}

export default useCommaInput;

import { useEffect } from 'react';
import { UseFormWatch } from 'react-hook-form';

interface UseDynamicSearchParamsReturn {
  setSearchParams: (params: any) => void;
}

/**
 * Form의 특정 필드(size, limit 등) 변경 시 자동으로 searchParam을 동기화하는 훅
 *
 * @param fieldName - 감시할 필드명 (예: 'size', 'limit', 'pageSize')
 * @param watch - React Hook Form의 watch 함수
 * @param setSearchParams - useDynamicSearchParams의 setSearchParams 함수
 * @param resetPage - true일 때 필드 변경 시 page를 1로 초기화 (기본값: true)
 *
 * @example
 * ```typescript
 * const { searchParams, setSearchParams } = useDynamicSearchParams(...);
 * const { watch } = useFormContext();
 *
 * useFormSyncSearchParams('size', watch, setSearchParams, true);
 * ```
 */
export const useFormSyncSearchParams = (
  fieldName: string,
  watch: UseFormWatch<any>,
  setSearchParams: (params: any) => void,
  resetPage: boolean = true,
) => {
  useEffect(() => {
    const fieldValue = watch(fieldName);

    if (fieldValue !== undefined && fieldValue !== null) {
      const updateParams: Record<string, any> = {
        [fieldName]: fieldValue,
      };

      // 필드 변경 시 page를 1로 초기화 (기본값)
      if (resetPage) {
        updateParams.page = 1;
        updateParams.pageNo = 1;
      }

      setSearchParams((prev: any) => ({ ...prev, ...updateParams }));
    }
  }, [watch(fieldName)]);
};

/**
 * Form의 여러 필드를 한 번에 동기화하는 훅
 *
 * @param fieldNames - 감시할 필드명 배열 (예: ['size', 'limit'])
 * @param watch - React Hook Form의 watch 함수
 * @param setSearchParams - useDynamicSearchParams의 setSearchParams 함수
 * @param resetPageFields - page를 초기화할 필드명 배열 (기본값: 모든 필드)
 *
 * @example
 * ```typescript
 * useFormSyncSearchParamsMultiple(['size', 'limit'], watch, setSearchParams);
 * ```
 */
export const useFormSyncSearchParamsMultiple = (
  fieldNames: string[],
  watch: UseFormWatch<any>,
  setSearchParams: (params: any) => void,
  resetPageFields?: string[],
) => {
  useEffect(
    () => {
      const updateParams: Record<string, any> = {};
      let hasChanged = false;

      fieldNames.forEach((fieldName) => {
        const fieldValue = watch(fieldName);
        if (fieldValue !== undefined && fieldValue !== null) {
          updateParams[fieldName] = fieldValue;
          hasChanged = true;
        }
      });

      if (hasChanged) {
        // 지정된 필드 변경 시 page 초기화
        if (!resetPageFields || resetPageFields.length === 0) {
          updateParams.page = 1;
          updateParams.pageNo = 1;
        } else if (resetPageFields.some((field) => field in updateParams)) {
          updateParams.page = 1;
          updateParams.pageNo = 1;
        }

        setSearchParams((prev: any) => ({ ...prev, ...updateParams }));
      }
    },
    fieldNames.map((fieldName) => watch(fieldName)),
  );
};

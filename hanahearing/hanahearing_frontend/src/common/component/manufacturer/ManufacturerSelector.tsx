import { useGetProductManufacturer } from '../../../page/order/register/hooks/useGetProductManufacturer';
import type { ProductManagementListFilterManufacturerType } from '../../../page/product/management/interface/list';
import { ManufacturerSelectorProps } from './interface';

const ManufacturerSelector = ({
  value,
  onChange,
  readOnly = false,
  required = false,
  disabled = false,
  className = '',
  label = '제조사',
}: ManufacturerSelectorProps) => {
  // ⭐ 기존 훅 재사용
  const { data: manufacturerList = [], isLoading } =
    useGetProductManufacturer();

  // ⭐ deleteFlag 필터 및 한글 정렬 추가
  const filteredList = manufacturerList
    .filter((m: ProductManagementListFilterManufacturerType) => !m.deleteFlag)
    .sort(
      (
        a: ProductManagementListFilterManufacturerType,
        b: ProductManagementListFilterManufacturerType,
      ) => a.manufacturerName.localeCompare(b.manufacturerName, 'ko'),
    );

  // 읽기 전용 모드
  if (readOnly) {
    const selectedNames = value
      .filter((id): id is number => id !== null)
      .map((id) => {
        const m = filteredList.find(
          (m: ProductManagementListFilterManufacturerType) =>
            Number(m.manufacturerId) === id,
        );
        return m?.manufacturerName;
      })
      .filter(Boolean);

    return (
      <td colSpan={3}>
        {selectedNames.length > 0 ? selectedNames.join(', ') : '-'}
      </td>
    );
  }

  // 제조사 선택 핸들러
  const handleChange = (index: number, selectedId: string) => {
    const manufacturerId = selectedId ? Number(selectedId) : null;
    const newValue = [...value];
    newValue[index] = manufacturerId;

    // 마지막 셀렉트 선택 시 새 빈 셀렉트 추가
    if (index === value.length - 1 && manufacturerId !== null) {
      newValue.push(null);
    }

    onChange(newValue);
  };

  // 제조사 삭제 핸들러
  const handleRemove = (index: number) => {
    if (index === 0) return; // 첫 번째 항목 삭제 불가

    const newValue = value.filter((_, i) => i !== index);
    onChange(newValue.length === 0 ? [null] : newValue);
  };

  // 중복 제거된 선택 가능 목록
  const getAvailableManufacturers = (currentIndex: number) => {
    const selectedIds = value.filter(
      (id, idx): id is number => id !== null && idx !== currentIndex,
    );

    return filteredList.filter(
      (m: ProductManagementListFilterManufacturerType) =>
        !selectedIds.includes(Number(m.manufacturerId)),
    );
  };

  if (isLoading) {
    return (
      <td colSpan={3}>
        <div className="spinner-border spinner-border-sm" role="status">
          <span className="visually-hidden">로딩 중...</span>
        </div>
      </td>
    );
  }

  return (
    <td colSpan={3}>
      <div className="d-flex flex-column gap-2">
        {value.map((selectedId, index) => {
          const availableList = getAvailableManufacturers(index);

          return (
            <div key={index} className="d-flex gap-2 align-items-center">
              <select
                className={`form-select ${className}`}
                value={selectedId ?? ''}
                onChange={(e) => handleChange(index, e.target.value)}
                disabled={disabled}
              >
                <option value="">제조사 선택</option>
                {availableList.map(
                  (m: ProductManagementListFilterManufacturerType) => (
                    <option
                      key={m.manufacturerId}
                      value={Number(m.manufacturerId)}
                    >
                      {m.manufacturerName}
                    </option>
                  ),
                )}
              </select>

              {index > 0 && !disabled && (
                <button
                  type="button"
                  className="btn btn-sm btn-danger"
                  onClick={() => handleRemove(index)}
                >
                  삭제
                </button>
              )}
            </div>
          );
        })}
      </div>
    </td>
  );
};

export default ManufacturerSelector;

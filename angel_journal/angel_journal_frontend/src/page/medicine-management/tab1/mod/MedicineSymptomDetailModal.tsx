import { useEffect, useMemo, useState } from 'react';
import { useGetSymptom } from '../../../../hooks/symptom/useGetSymptom';
import { GetSymptomForm } from '../../../../interface/symptom-log';
import TotalBtn from '../../../../common/components/basic/TotalBtn';

const MedicineSymptomDetailModal = ({
  schoolOid,
  categoryCode,
  categoryName,
  initialSelectedOids,
  onSave,
}: {
  schoolOid: number | null;
  categoryCode: string;
  categoryName: string;
  initialSelectedOids: number[];
  onSave: (selectedOids: number[]) => void;
}) => {
  const { data: symptoms = [] } = useGetSymptom({
    schoolOid,
    symptomCategoryCode: categoryCode,
  });

  const allOids = useMemo(
    () => symptoms.map((s: GetSymptomForm) => s.oid),
    [symptoms],
  );

  const [selected, setSelected] = useState<number[]>([]);

  useEffect(() => {
    if (allOids.length === 0) return;
    if (initialSelectedOids.length > 0) {
      setSelected(initialSelectedOids);
      return;
    }
    setSelected(allOids);
  }, [allOids, initialSelectedOids]);

  const toggleOne = (oid: number) => {
    setSelected((prev) => {
      return prev.includes(oid)
        ? prev.filter((item) => item !== oid)
        : [...prev, oid];
    });
  };

  const allChecked = allOids.length > 0 && selected.length === allOids.length;

  const toggleAll = () => {
    if (allChecked) {
      setSelected([]);
      return;
    }
    setSelected(allOids);
  };

  return (
    <div className='modal_body'>
      <div className='mb-10px'>
        <strong>{categoryName}</strong> 상세 증상
      </div>
      <div
        className='bg_wwrap pd-15px'
        style={{ maxHeight: 320, overflowY: 'auto' }}
      >
        <div className='checkbox_group mb-10px'>
          <input
            type='checkbox'
            className='my_checkbox'
            id={`symptom-all-${categoryCode}`}
            checked={allChecked}
            onChange={toggleAll}
          />
          <label
            htmlFor={`symptom-all-${categoryCode}`}
            className='popup_check_label'
          >
            전체 선택
          </label>
        </div>
        {symptoms.map((item: GetSymptomForm) => (
          <div className='checkbox_group mb-8px' key={item.oid}>
            <input
              type='checkbox'
              className='my_checkbox'
              id={`symptom-${categoryCode}-${item.oid}`}
              checked={effectiveSelected.includes(item.oid)}
              onChange={() => toggleOne(item.oid)}
            />
            <label
              htmlFor={`symptom-${categoryCode}-${item.oid}`}
              className='popup_check_label'
            >
              {item.symptom}
            </label>
          </div>
        ))}
      </div>
      <div className='flex_row_end mt-15px'>
        <TotalBtn
          btnText='적용'
          className='color1 w-80px'
          onClick={() => onSave(selected)}
        />
      </div>
    </div>
  );
};

export default MedicineSymptomDetailModal;

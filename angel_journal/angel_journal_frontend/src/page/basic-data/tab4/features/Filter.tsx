import { useEffect, useState } from 'react';
import CheckBoxGroup from '../../../../common/components/basic/CheckboxGroup';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import { useAtomValue } from 'jotai';
import { scInfo } from '../../../../common/state';
import { GetMyTreatmentApiForm } from '../../../../interface/my-treatment';
import { useFormContext } from 'react-hook-form';

const Filter = ({
  onSubmit,
}: {
  onSubmit: (
    data: GetMyTreatmentApiForm,
    symptomItems: { id: number; label: string; code: string }[],
  ) => void;
}) => {
  const sc = useAtomValue(scInfo);
  const { handleSubmit, register, getValues, setValue } =
    useFormContext<GetMyTreatmentApiForm>();

  const [selectedSymptoms, setSelectedSymptoms] = useState<number[]>([]);
  const [initialized, setInitialized] = useState(false); // ✅ 초기 동기화 여부 플래그

  const symptomItems: { id: number; label: string; code: string }[] =
    sc?.map((symptom) => ({
      id: Number(symptom.oid),
      label: symptom.codeValue,
      code: symptom.code,
    })) ?? [];

  // ✅ 최초 한 번만 체크박스 상태 복원
  useEffect(() => {
    if (!initialized && symptomItems.length > 0) {
      const storedCodes = getValues('symptomCategoryCodeList');

      if (storedCodes) {
        const codeArray = storedCodes.split(',').map((c) => c.trim());
        const matchedIds = symptomItems
          .filter((item) => codeArray.includes(item.code))
          .map((item) => item.id);

        setSelectedSymptoms(matchedIds);
      } else {
        // ✅ 저장된 값이 없으면 전체 선택
        setSelectedSymptoms(symptomItems.map((item) => item.id));
      }

      setInitialized(true);
    }
  }, [symptomItems, initialized, getValues]);

  // ✅ 내부 onSubmit
  const handleFilterSubmit = handleSubmit((data) => {
    const selectedCodes = symptomItems
      .filter((item) => selectedSymptoms.includes(item.id))
      .map((item) => item.code)
      .join(',');
    setValue('symptomCategoryCodeList', selectedCodes);

    const updatedData = {
      ...data,
      symptomCategoryCodeList: selectedCodes,
    };

    onSubmit(updatedData, symptomItems);
  });

  const allIds = symptomItems.map((item) => item.id);
  const isAllChecked =
    allIds.length > 0 && allIds.every((id) => selectedSymptoms.includes(id));

  const handleToggleAll = () => {
    if (isAllChecked) {
      setSelectedSymptoms([]);
    } else {
      setSelectedSymptoms(allIds);
    }
  };

  useEffect(() => {
    if (!initialized) return;

    const selectedCodes = symptomItems
      .filter((item) => selectedSymptoms.includes(item.id))
      .map((item) => item.code)
      .join(',');
    const currentCodes = getValues('symptomCategoryCodeList') || '';
    if (currentCodes === selectedCodes) return;

    setValue('symptomCategoryCodeList', selectedCodes);

    const data = getValues();

    onSubmit(
      {
        ...data,
        symptomCategoryCodeList: selectedCodes,
      },
      symptomItems,
    );
  }, [selectedSymptoms, initialized]);

  return (
    <form onSubmit={handleFilterSubmit}>
      <section className='filter_wrap'>
        <div className='filter_contents'>
          <span className='filter_text'>검색</span>
          <input
            type='text'
            className='my_input w-230px'
            placeholder='검색할 증상, 처방을 입력해주세요.'
            {...register('symptom')}
          />
          <TotalBtn
            btnText='검색'
            type='submit'
            className='color2 w-70px filter_btn me-10px'
            onClick={handleFilterSubmit}
          />
        </div>

        <div className='filter_contents w-100'>
          <span className='filter_text'>계통</span>
          <div className='checkbox_wrap mt-0px'>
            {/* 전체 체크 */}
            <div className='checkbox_group'>
              <input
                type='checkbox'
                className='my_checkbox'
                checked={isAllChecked}
                onChange={handleToggleAll}
                id='all'
              />
              <label htmlFor='all'>전체</label>
            </div>

            {/* 개별 체크 */}
            <CheckBoxGroup
              items={symptomItems}
              selectedIds={selectedSymptoms}
              onChange={setSelectedSymptoms}
            />
          </div>
        </div>
      </section>
    </form>
  );
};

export default Filter;

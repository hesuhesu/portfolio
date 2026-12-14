import { useAtomValue } from 'jotai';
import { useEffect, useState } from 'react';
import { useModal } from '../../../../common/hooks/useModal';
import { schoolInfo, scInfo } from '../../../../common/state';
import DraggableWrapper from '../../../../common/wrapper/DraggableWrapper';
import { useGetSymptom } from '../../../../hooks/symptom/useGetSymptom';
import {
  GetStatisticsCategorySearchApiForm,
  GetStatisticsCategorySearchApiFormSelectedSymptoms,
} from '../../../../interface/statistics';
import { GetSymptomForm } from '../../../../interface/symptom-log';
import { useFormContext } from 'react-hook-form';

const Select3Detail = ({
  onClose,
  position,
  data,
  setRows,
}: {
  onClose: ({
    mode,
    pos,
  }: {
    mode: number;
    pos: { x: number; y: number };
  }) => void;
  position: { x: number; y: number };
  data: string;
  setRows?: React.Dispatch<
    React.SetStateAction<GetStatisticsCategorySearchApiFormSelectedSymptoms[]>
  >;
}) => {
  const sc = useAtomValue(scInfo);
  const school = useAtomValue(schoolInfo);
  const { handleModal } = useModal();

  const [pos, setPos] = useState<{ x: number; y: number }>({
    x: position.x,
    y: position.y,
  });
  // const [text, setText] = useState('');
  const [checkedMap, setCheckedMap] = useState<
    Record<number, GetSymptomForm | null>
  >({});
  // 값이 null이면 체크 해제, item이면 체크

  const { setValue, getValues } = useFormContext();
  useFormContext<GetStatisticsCategorySearchApiForm>();

  const { data: getSymptom } = useGetSymptom({
    schoolOid: school?.oid ?? null,
    symptomCategoryCode: data ?? '',
  });

  const handleSelectItem = (item: GetSymptomForm) => {
    const currentItem = checkedMap[item.oid];

    setCheckedMap((prev) => {
      const newMap = { ...prev };
      if (currentItem) delete newMap[item.oid];
      else newMap[item.oid] = item;
      return newMap;
    });
  };

  useEffect(() => {}, [data]);

  const handleClose = (mode: number) =>
    onClose({ mode, pos: { x: pos.x, y: pos.y } });

  const handleSubmit = () => {
    // 2. checkedMap을 서버 전송용 형식으로 변환
    const payloadList = Object.values(checkedMap).map((item: any) => item);

    // 3. 현재 선택된 증상 계통
    const selectedCategory: any = sc?.find((item) => item?.code === data);

    if (payloadList.length === 0) {
      handleModal({
        isOpen: true,
        contents: '선택된 증상이 없습니다.',
        type: 'alert',
      });
      return;
    }

    setValue('symptomCategoryCode', selectedCategory.code);
    // setValue(
    //   'symptomList',
    //   payloadList.map((e: GetSymptomForm) => e.symptom),
    // );
    setValue('symptomList', payloadList.map((e) => e.symptom).join(','));

    setRows &&
      setRows((prev) => [
        ...payloadList.map((item: GetSymptomForm) => ({
          oid: item.oid,
          commcodeOid: item.commcodeOid,
          schoolOid: Number(school?.oid) || 0,
          symptomCategoryCode: selectedCategory.code,
          symptomCategoryCodeName: selectedCategory.codeValue,
          symptom: item.symptom,
        })),
      ]);
    onClose({ mode: 2, pos: { x: pos.x, y: pos.y } });
  };

  return (
    <DraggableWrapper
      position={pos}
      onPositionChange={setPos}
      style={{ width: 600 }}
      cancel='input, button, label, textarea'
    >
      <div className='popup_wrap ver3 mw-410px'>
        <header className='popup_header'>
          <button className='popup_header_back' onClick={() => handleClose(1)}>
            뒤로
          </button>
          <button className='popup_closed' onClick={() => handleClose(2)}>
            <img
              alt='closed icon'
              src={`${import.meta.env.VITE_URL_PATH}/assets/icons/popup_closed-icon2.svg`}
            />
          </button>
        </header>
        <main className='popup_body'>
          <div className='bg_wwrap mt-20px'>
            <button className='color1 multiple_btn' onClick={handleSubmit}>
              다중선택 완료
            </button>
            <div className='checkbox_sec_grid'>
              {getSymptom?.map((item: GetSymptomForm, index: number) => (
                <div className='checkbox_group' key={item.oid}>
                  <input
                    type='checkbox'
                    className='my_checkbox'
                    id={`id${index + 1}`}
                    checked={!!checkedMap[item.oid]}
                    onChange={() => handleSelectItem(item)}
                  />
                  <label
                    htmlFor={`id${index + 1}`}
                    className='popup_check_label'
                  >
                    {item.symptom}
                  </label>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </DraggableWrapper>
  );
};

export default Select3Detail;

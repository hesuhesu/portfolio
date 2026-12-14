import { useAtomValue, useSetAtom } from 'jotai';
import { useLayoutEffect, useRef, useState, useEffect } from 'react';
import { useModal } from '../../../../common/hooks/useModal';
import { basicTab4Boolean, schoolInfo, scInfo } from '../../../../common/state';
import DraggableWrapper from '../../../../common/wrapper/DraggableWrapper';
import { useGetSymptom } from '../../../../hooks/symptom/useGetSymptom';
import { GetMyTreatmentForm } from '../../../../interface/my-treatment';
import { GetSymptomForm } from '../../../../interface/symptom-log';
import { setY } from '../../../../common/utils/setY';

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
  data: Partial<GetMyTreatmentForm>;
  setRows?: React.Dispatch<React.SetStateAction<GetMyTreatmentForm[]>>;
}) => {
  const sc = useAtomValue(scInfo);
  const setBasicTab4Boolean = useSetAtom(basicTab4Boolean);
  const school = useAtomValue(schoolInfo);
  const { handleModal } = useModal();

  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [pos, setPos] = useState<{ x: number; y: number }>({
    x: position.x,
    y: setY(position.y, 315),
  });
  const [text, setText] = useState('');
  const [checkedMap, setCheckedMap] = useState<
    Record<number, GetSymptomForm | null>
  >({});
  // 값이 null이면 체크 해제, item이면 체크

  const { data: getSymptom } = useGetSymptom({
    schoolOid: school?.oid ?? null,
    symptomCategoryCode:
      sc?.find((item) => item?.codeValue === data?.selectSymptom)?.code ?? '',
  });

  const handleSelectItem = (
    item: GetSymptomForm,
    source: 'input' | 'label',
  ) => {
    const currentItem = checkedMap[item.oid];

    if (source === 'label') {
      onSubmitFunction([item]);
      return;
    }
    setCheckedMap((prev) => {
      const newMap = { ...prev };
      if (currentItem) delete newMap[item.oid];
      else newMap[item.oid] = item;
      return newMap;
    });
  };

  // 🚀 전체 선택 핸들러 - "OO계통전체" 텍스트로 바로 입력
  const handleSelectAll = () => {
    if (!data?.selectSymptom) return;

    // 현재 선택된 증상 계통 이름 가져오기
    const symptomCategoryName =
      sc?.find((item) => item?.codeValue === data?.selectSymptom)?.codeValue ??
      '';

    if (!symptomCategoryName) {
      handleModal({
        isOpen: true,
        contents: '증상 계통 정보를 찾을 수 없습니다.',
        type: 'alert',
      });
      return;
    }

    // "OO계통전체" 형태의 가상 증상 객체 생성
    const allSymptomsItem = {
      oid: -1, // 가상 ID (음수로 구분)
      symptom: `${symptomCategoryName}계통전체`,
      symptomCategoryCode: data?.selectSymptomCategoryCode || '',
      schoolOid: school?.oid || 0,
      registDt: new Date().toISOString(),
      updateDt: new Date().toISOString(),
      registMemoid: 0,
      updateMemoid: 0,
      dbsts: 'A',
    };

    // 바로 제출 처리
    onSubmitFunction([allSymptomsItem]);
  };

  const handleClose = (mode: number) =>
    onClose({ mode, pos: { x: pos.x, y: pos.y } });

  const handleSubmit = () => {
    if (!data?.mid) return;

    const payloadList = Object.values(checkedMap).map((item: any) => item);
    onSubmitFunction(payloadList);
  };

  const onSubmitFunction = (payload: any) => {
    const prevList = data.symptomList ?? [];

    // 현재 선택된 증상 계통 이름
    const selectedValue =
      sc?.find((item) => item?.codeValue === data?.selectSymptom)?.codeValue ??
      '';

    // 현재 선택된 증상 계통 코드
    const selectedCode =
      sc?.find((item) => item?.code === data?.selectSymptomCategoryCode)
        ?.code ?? '';

    if (payload.length === 0) {
      handleModal({
        isOpen: true,
        contents: '선택된 증상이 없습니다.',
        type: 'alert',
      });
      return;
    }

    setRows &&
      setRows((prev) => {
        return prev.map((symptom) => {
          if (symptom.mid !== data.mid) return symptom;

          // ✅ symptomCategory가 배열 형태일 때 중복 추가 방지
          const updatedCategory = Array.isArray(symptom.symptomCategory)
            ? symptom.symptomCategory.includes(selectedValue)
              ? symptom.symptomCategory // 이미 있으면 그대로 유지
              : [...symptom.symptomCategory, selectedValue] // 없으면 추가
            : [selectedValue]; // 혹시 null/undefined면 새 배열로 초기화

          // symptomCategoryCode 업데이트
          const updateCategoryCode = Array.isArray(symptom.symptomCategoryCode)
            ? symptom.symptomCategoryCode.includes(selectedCode)
              ? symptom.symptomCategoryCode // 이미 있으면 그대로 유지
              : [...symptom.symptomCategoryCode, selectedCode] // 없으면 추가
            : [selectedCode]; // 혹시 null/undefined면 새 배열로 초기화

          return {
            ...symptom,
            symptomList: [...prevList, ...payload],
            symptomCategory: updatedCategory,
            symptomCategoryCode: updateCategoryCode,
            modify: true,
          };
        });
      });
    setBasicTab4Boolean(true);
    onClose({ mode: 2, pos: { x: pos.x, y: pos.y } });
  };

  const getLineCount = (value: string) => {
    return value.split('\n').length;
  };
  const lineCount = getLineCount(text);

  useLayoutEffect(() => {
    if (wrapperRef.current) {
      const height = wrapperRef.current.getBoundingClientRect().height;
      setPos((prev) => ({
        x: prev.x,
        y: setY(position.y, height),
      }));
    }
  }, []);

  return (
    <DraggableWrapper
      position={pos}
      onPositionChange={setPos}
      style={{ width: 600 }}
      cancel='input, button, label, textarea'
    >
      <div className='popup_wrap ver3 mw-410px fade-in-1' ref={wrapperRef}>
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
            {/* <div className='popup_textarea_wrap mb-15px h-80px'>
              <textarea
                className='my_textarea popup_textarea h-80px'
                placeholder='다중선택 또는 직접 입력해주세요.'
                value={text}
                onChange={(e) => setText(e.target.value)}
                maxLength={1000}
              />
              {lineCount >= 2 && (
                <div className='text_count_wrap'>
                  <span className='text_count'>{text.length}/1000</span>
                </div>
              )}
            </div> */}

            <div className='flex_row_between mb-15px'>
              <button
                className='color2 multiple_btn'
                onClick={handleSelectAll}
                style={{ marginRight: '10px' }}
              >
                계통전체 선택
              </button>
              <button className='color1 multiple_btn' onClick={handleSubmit}>
                다중선택 완료
              </button>
            </div>
            <div className='checkbox_sec_grid'>
              {getSymptom?.map((item: GetSymptomForm, index: number) => (
                <div className='checkbox_group' key={item.oid}>
                  <input
                    type='checkbox'
                    className='my_checkbox'
                    id={`id${index + 1}`}
                    checked={!!checkedMap[item.oid]}
                    onChange={() => handleSelectItem(item, 'input')}
                  />
                  <label
                    htmlFor={`id${index + 1}`}
                    className='popup_check_label'
                    onClick={(e) => {
                      e.stopPropagation;
                      handleSelectItem(item, 'label');
                    }}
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

import { useAtomValue } from 'jotai';
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useModal } from '../../../../common/hooks/useModal';
import { schoolInfo } from '../../../../common/state';
import DraggableWrapper from '../../../../common/wrapper/DraggableWrapper';
import { useGetSymptom } from '../../../../hooks/symptom/useGetSymptom';
import { GetSymptomForm } from '../../../../interface/symptom-log';
import { Row } from '../features/Right/TabContainer';
import BodyModal from '../mod/BodyModal';
import ToothModal from '../mod/ToothModal';
import { usePostSymptomLog } from '../../../../hooks/symptom/usePostSymptomLog';
import { useQueryClient } from '@tanstack/react-query';
import { setY } from '../../../../common/utils/setY';

const Select3Detail = ({
  onClose,
  position,
  data,
  setRows,
  bodyMode = true,
}: {
  onClose: ({
    mode,
    pos,
  }: {
    mode: number;
    pos: { x: number; y: number };
  }) => void;
  position: { x: number; y: number };
  data: Partial<Row>;
  setRows?: React.Dispatch<React.SetStateAction<Row[]>>;
  bodyMode?: boolean;
}) => {
  const qc = useQueryClient();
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

  useEffect(() => {
    if (wrapperRef.current) {
      const height = wrapperRef.current.getBoundingClientRect().height;
      setPos((prev) => ({
        x: prev.x,
        y: setY(position.y, height),
      }));
    }
  }, [position]);

  const { data: getSymptom } = useGetSymptom({
    schoolOid: school?.oid ?? null,
    symptomCategoryCode: data?.symptomCategory?.code ?? '',
  });
  const { mutate: postSymptomLog } = usePostSymptomLog();

  const sortedData = useMemo(() => {
    if (!getSymptom) return [];
    return getSymptom.sort(
      (a: GetSymptomForm, b: GetSymptomForm) => a.orderNum - b.orderNum,
    );
  }, [getSymptom]);

  const handleSelectItem = (
    item: GetSymptomForm,
    source: 'input' | 'label',
  ) => {
    const currentItem = checkedMap[item.oid];

    if (currentItem && source === 'input') {
      // 이미 체크되어 있으면 해제 → key 삭제
      setCheckedMap((prev) => {
        const newMap = { ...prev };
        delete newMap[item.oid];
        return newMap;
      });
    } else {
      // 체크 + 모달
      // setCheckedMap((prev) => ({ ...prev, [item.oid]: item }));

      if (
        ['A', 'H', 'G'].includes(data?.symptomCategory?.code || '') &&
        bodyMode &&
        source === 'label'
      ) {
        handleModal({
          isOpen: true,
          width: '1070px',
          className: 'humanbody_modal',
          title: '인체도',
          contents: (
            <BodyModal
              data={data}
              item={item}
              // onSelectComplete={(selectedBody) => {
              //   setCheckedMap((prev) => ({
              //     ...prev,
              //     [item.oid]: {
              //       ...item,
              //       symptom:
              //         selectedBody.length > 0
              //           ? item.symptom + '(' + selectedBody.join(',') + ')'
              //           : item.symptom,
              //     },
              //   }));
              // }}
              onClose={onClose}
              pos={pos}
              setRows={setRows}
            />
          ),
          type: '',
          depth: 1,
        });
      } else if (data?.symptomCategory?.code === 'J' && source === 'label') {
        if (
          item.symptom === '치통' ||
          item.symptom === '치아파절' ||
          item.symptom === '치아흔들' ||
          item.symptom === '치아흔들림' ||
          item.symptom === '이빠짐' ||
          item.symptom === '치주질환'
        ) {
          handleModal({
            isOpen: true,
            width: '486px',
            title: '구강치아',
            contents: (
              <ToothModal
                data={data}
                item={item}
                // onSelectComplete={(selectedTeeth) => {
                //   // 체크맵에 저장하거나 symptom 필드 업데이트
                //   setCheckedMap((prev) => ({
                //     ...prev,
                //     [item.oid]: {
                //       ...item,
                //       symptom:
                //         selectedTeeth.length > 0
                //           ? item.symptom + '(' + selectedTeeth.join(',') + ')'
                //           : item.symptom,
                //     },
                //   }));
                // }}
                onClose={onClose}
                pos={pos}
                setRows={setRows}
              />
            ),
            type: '',
            depth: 1,
          });
          return;
        }
        const payload = [
          {
            oid: item.commcodeOid,
            code: item.symptomCategoryCode,
            name: item.symptom,
            symptomBaseOid: item.oid,
            handwritingYn: 'N',
          },
        ] as any;
        onSubmitFunction(payload);
      } else if (source === 'label') {
        const payload = [
          {
            oid: item.commcodeOid,
            code: item.symptomCategoryCode,
            name: item.symptom,
            symptomBaseOid: item.oid,
            handwritingYn: 'N',
          },
        ] as any;
        onSubmitFunction(payload);
      } else if (source === 'input') {
        // 일반 토글 동작
        setCheckedMap((prev) => {
          const newMap = { ...prev };
          if (currentItem) delete newMap[item.oid];
          else newMap[item.oid] = item;
          return newMap;
        });
      }
    }
  };

  const handleClose = (mode: number) =>
    onClose({ mode, pos: { x: pos.x, y: pos.y } });

  const handleSubmit = () => {
    if (!data?.mid) return;

    // checkedMap을 서버 전송용 형식으로 변환
    const payloadList = Object.values(checkedMap).map((item: any) => ({
      oid: item.commcodeOid,
      code: item.symptomCategoryCode,
      name: item.symptom,
      symptomBaseOid: item.oid,
      handwritingYn: 'N',
    }));

    if (text.trim()) {
      payloadList.push({
        oid: data?.symptomCategory?.oid ?? '',
        code: data?.symptomCategory?.code ?? '',
        name: text.trim(),
        symptomBaseOid: null,
        handwritingYn: 'Y',
      });
    }
    onSubmitFunction(payloadList);
  };

  // 공통 onSubmit 함수
  const onSubmitFunction = (payload: any) => {
    postSymptomLog(
      {
        schoolOid: school?.oid ?? null,
        diaryLogOid: data?.diaryLogOid ?? null,
        symptomList: payload,
      },
      {
        onSuccess: (res) => {
          if (String(res?.data?.code) === '0000' && res?.status === 200) {
            qc.invalidateQueries({
              queryKey: ['getDiaryDiaryOidDailyReport'],
            });
            const resultList: {
              name: string;
              oid: number;
              symptomOid: number;
              symptomBaseOid: number;
              handwritingYn: string;
            }[] = res.data.result?.symptomList ?? [];

            const prevList = data.symptomList ?? [];

            // 3. 서버에서 받은 oid로 newList 구성
            // 서버에서 받은 oid로 newList 구성
            const baseCount = Object.keys(payload).length;

            const newList = [
              // 1) 체크된 항목들(checkedMap)
              ...Object.values(payload).map((item: any, idx) => ({
                symptomCommcodeOid: item.oid,
                symptomLogOid: resultList[idx]?.oid ?? item.oid,
                symptomOid: resultList[idx]?.symptomOid ?? null,
                symptomBaseOid: resultList[idx]?.symptomBaseOid ?? null,
                code: item.code,
                name: item.name,
                symptomHandwritingYn: item.handwritingYn,
              })),

              // 2) text 입력한 항목 추가
              // ...(text.trim()
              //   ? [
              //       {
              //         symptomCommcodeOid: data?.symptomCategory?.oid ?? null,
              //         symptomLogOid: resultList[baseCount]?.oid ?? null,
              //         symptomOid: resultList[baseCount]?.symptomOid ?? null,
              //         symptomBaseOid:
              //           resultList[baseCount]?.symptomBaseOid ?? null,
              //         code: data?.symptomCategory?.code ?? '',
              //         name: text.trim(),
              //         symptomHandwritingYn: 'Y',
              //       },
              //     ]
              //   : []),
            ];

            // 4. 기존 리스트와 병합 (중복 제거)
            const mergedList = [
              ...prevList,
              ...newList.filter(
                (newItem) =>
                  !prevList.some(
                    (prevItem) =>
                      prevItem.symptomLogOid === newItem.symptomLogOid,
                  ),
              ),
            ];

            if (data.mid === undefined || !setRows) return;
            // 5. 최종 onSelect 호출 및 모달 닫기
            setRows((prev: Row[]) =>
              prev.map((row: Row) =>
                row.mid === data.mid
                  ? {
                      ...row,
                      symptomList: mergedList,
                    }
                  : row,
              ),
            );
            onClose({ mode: 2, pos: { x: pos.x, y: pos.y } });
          }
        },
      },
    );
  };

  const getLineCount = (value: string) => {
    return value.split('\n').length;
  };
  const [lineCount, setLineCount] = useState(1);

  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const adjustTextareaHeight = () => {
    const textarea = textareaRef.current;
    if (textarea) {
      // 높이를 최소 높이로 초기화
      textarea.style.height = '20px';
      // 텍스트 높이에 맞춰 높이 조절 (최대 높이 제한)
      const newHeight = Math.min(textarea.scrollHeight, 65);
      textarea.style.height = `${newHeight}px`;

      // 120px를 초과하면 overflow-y 스크롤 활성화
      if (textarea.scrollHeight > 65) {
        textarea.style.overflowY = 'auto';
      } else {
        textarea.style.overflowY = 'hidden';
      }

      // 실제 줄 수 계산 (텍스트 영역의 높이와 줄 높이를 기준으로)
      const lineHeight = parseInt(getComputedStyle(textarea).lineHeight) || 20;
      const actualLineCount = Math.floor(newHeight / lineHeight);
      setLineCount(actualLineCount);
    }
  };

  // text가 변경될 때마다 높이 조절
  useEffect(() => {
    adjustTextareaHeight();
  }, [text]);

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
            <div className='popup_textarea_wrap main_popup_textarea mb-15px'>
              <textarea
                className='my_textarea popup_textarea'
                placeholder='직접입력 또는 증상을 선택해주세요.'
                value={text}
                onChange={(e) => {
                  setText(e.target.value);
                  setTimeout(adjustTextareaHeight, 0);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleSubmit();
                  }
                }}
                maxLength={1000}
                ref={textareaRef}
                style={{
                  resize: 'none',
                  minHeight: '20px',
                  maxHeight: '65px',
                }}
              />
              {lineCount >= 2 && (
                <div className='text_count_wrap'>
                  <span className='text_count'>{text.length}/1000</span>
                </div>
              )}
            </div>
            <div className='flex_row'>
              <button className='color1 multiple_btn' onClick={handleSubmit}>
                입력완료 ↵
              </button>{' '}
              {['A', 'H', 'G'].includes(data?.symptomCategory?.code || '') && (
                <>
                  <span
                    style={{
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}
                    className='ml-20px mr-5px mt-2px color-18afba bold'
                  >
                    *
                  </span>
                  <span
                    style={{
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}
                    className='bold'
                  >
                    글자를 선택하면 인체도가 뜹니다.
                  </span>
                </>
              )}
              {['J'].includes(data?.symptomCategory?.code || '') && (
                <>
                  <span
                    style={{
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}
                    className='ml-20px mr-5px mt-2px color-18afba bold'
                  >
                    *
                  </span>
                  <span
                    style={{
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}
                    className='bold'
                  >
                    글자를 선택하면 치아 번호 차트가 뜹니다.
                    <br />
                    (치통, 치아파절, 치아흔들, 이빠짐, 치주질환)
                  </span>
                </>
              )}
            </div>
            <div className='checkbox_sec_grid'>
              {sortedData?.map((item: GetSymptomForm, index: number) => (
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
                      e.preventDefault();
                      e.stopPropagation();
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

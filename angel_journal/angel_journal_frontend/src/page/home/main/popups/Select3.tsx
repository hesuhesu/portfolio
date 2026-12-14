import { useAtomValue } from 'jotai';
import { useState } from 'react';
import { schoolInfo, scInfo } from '../../../../common/state';
import DraggableWrapper from '../../../../common/wrapper/DraggableWrapper';
import { GetCommcodeForm } from '../../../../interface/commcode';
import { Row } from '../features/Right/TabContainer';
import { setY } from '../../../../common/utils/setY';
import { useGetSymptomAll } from '../../../../hooks/symptom/useGetSymptomAll';
import { useGetSymptom } from '../../../../hooks/symptom/useGetSymptom';
import { usePostSymptomLog } from '../../../../hooks/symptom/usePostSymptomLog';
import { useQueryClient } from '@tanstack/react-query';

const Select3 = ({
  onClose,
  position,
  data,
  onSelect,
  setRows,
}: {
  onClose: (mode: number, rowId?: number) => void;
  position: { x: number; y: number };
  data: Partial<Row>;
  onSelect: (
    rowOid: number,
    value: Partial<Row>,
    selectNumber: number,
    pos: { x: number; y: number },
  ) => void;
  setRows?: React.Dispatch<React.SetStateAction<Row[]>>;
}) => {
  const qc = useQueryClient();

  const school = useAtomValue(schoolInfo);
  const sc = useAtomValue(scInfo);

  const [keyword, setKeyword] = useState<string>('');

  const { data: getSymptomAll } = useGetSymptomAll(Number(school?.oid), false);
  const { mutate: postSymptomLog } = usePostSymptomLog();

  const filteredSymptoms = (() => {
    if (!keyword || !getSymptomAll) return [];

    const result: {
      symptomCategory: string;
      symptomCategoryCode: string;
      list: any[];
    }[] = [];

    getSymptomAll.forEach((category: any) => {
      const matchedList = category.list.filter((item: any) =>
        item.symptom.includes(keyword),
      );

      if (matchedList.length > 0) {
        result.push({
          symptomCategory: category.symptomCategory,
          symptomCategoryCode: category.symptomCategoryCode,
          list: matchedList,
        });
      }
    });

    return result;
  })();

  const [pos, setPos] = useState<{ x: number; y: number }>({
    x: position.x,
    y: setY(position.y, 315),
  });

  const handleClickItem = (item: GetCommcodeForm) => {
    if (data?.mid !== undefined) {
      onSelect(
        data?.mid,
        {
          symptomCategory: item,
        },
        3,
        { x: pos.x, y: pos.y },
      );
    }
    onClose(1, data?.mid ?? 0);
  };

  const handleClickSymptom = (category: any, symptom: any) => {
    const payload = [
      {
        oid:
          sc.find((c) => c.code === category.symptomCategoryCode)?.oid ?? null,
        code: category.symptomCategoryCode,
        name: symptom.symptom,
        symptomBaseOid: symptom.oid,
        handwritingYn: 'N',
      },
    ] as any;
    onSubmitFunction(payload);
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
            onClose(1, data?.mid ?? 0);
          }
        },
      },
    );
  };

  return (
    <>
      <DraggableWrapper
        position={pos}
        onPositionChange={setPos}
        style={{ width: 410 }}
        cancel='input, button' // ✅ input, button 클릭 시 드래그 안됨
      >
        <div className='popup_wrap ver3 fade-in-1'>
          <header className='popup_header'>
            <div className='input_btn_group popup_input_group'>
              <input
                type='text'
                className='my_input'
                placeholder='검색할 증상을 입력해주세요.'
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
              />
              {/* <button
                className='input_btn color2'
                onClick={() => setSearchResults(keyword)}
              >
                검색
              </button> */}
            </div>

            <button className='popup_closed' onClick={() => onClose(2)}>
              <img
                alt='closed icon'
                src={`${import.meta.env.VITE_URL_PATH}/assets/icons/popup_closed-icon2.svg`}
                className=''
              />
            </button>
          </header>
          <main className='popup_body'>
            <div className='popup-scroll-container'>
              <div className='grid-container2'>
                {/* <button className='item active'>
                  <div className='body'>외상</div>
                </button> */}
                {keyword === ''
                  ? // ✅ 기존 sc 리스트
                    sc?.map((item) => {
                      if (
                        item.code === 'A' ||
                        item.code === 'H' ||
                        item.code === 'G'
                      ) {
                        return (
                          <button
                            className='item'
                            onClick={() => handleClickItem(item)}
                          >
                            <div className='body'>{item.codeValue}</div>
                          </button>
                        );
                      } else if (item.code === 'J') {
                        return (
                          <button
                            className='item'
                            onClick={() => handleClickItem(item)}
                          >
                            <div className='tooth'>{item.codeValue}</div>
                          </button>
                        );
                      }
                      return (
                        <button
                          className='item'
                          onClick={() => handleClickItem(item)}
                        >
                          <div>{item.codeValue}</div>
                        </button>
                      );
                    })
                  : // ✅ 검색 결과 (getSymptomAll 기반)
                    filteredSymptoms.flatMap((category) =>
                      category.list.map((symptom: any) => (
                        <button
                          key={symptom.oid}
                          className='item'
                          onClick={() => handleClickSymptom(category, symptom)}
                        >
                          <div>
                            {category.symptomCategory} {'>'} {symptom.symptom}
                          </div>
                        </button>
                      )),
                    )}
              </div>
            </div>
          </main>
        </div>
      </DraggableWrapper>
    </>
  );
};

export default Select3;

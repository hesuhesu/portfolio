import { useAtomValue, useSetAtom } from 'jotai';
import { useEffect, useState } from 'react';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import EmptyTr from '../../../../common/components/EmptyTr';
import { useModal } from '../../../../common/hooks/useModal';
import {
  basicTab5Boolean,
  basicTab5Data,
  basicTab5SelectedCategory,
  schoolInfo,
} from '../../../../common/state';
import { useListSave } from '../../../../common/utils/ListSaveContext';
import { usePostSymptom } from '../../../../hooks/symptom/usePostSymptom';
import {
  GetSymptomAllForm,
  GetSymptomAllFormList,
} from '../../../../interface/symptom-log';

const MAX_ROWS = 300;

const List = ({
  data,
  setData,
  keyword,
}: {
  data: GetSymptomAllForm[];
  setData: React.Dispatch<React.SetStateAction<GetSymptomAllForm[]>>;
  keyword: string;
}) => {
  const setBasicTab5Boolean = useSetAtom(basicTab5Boolean);
  const setTab5 = useSetAtom(basicTab5Data);
  const setTab5Category = useSetAtom(basicTab5SelectedCategory);
  const school = useAtomValue(schoolInfo);

  const { handleModal } = useModal();

  const { saveRef } = useListSave();

  const [sortMode, setSortMode] = useState(false);
  const [addCount, setAddCount] = useState(1);

  const [defaultData, setDefaultData] = useState<GetSymptomAllForm[]>([]);
  const [touchCol, setTouchCol] = useState<number[]>([]);

  /** 현재 행 개수 (가장 긴 리스트 기준) */
  const [rowCount, setRowCount] = useState(() => {
    // 초기 데이터 기준 가장 긴 리스트 길이
    return Math.max(...data.map((d) => d.list.length));
  });

  // 각 input별 값 저장용
  const [inputValues, setInputValues] = useState<Record<number, string>>({});

  const { mutateAsync: postSymptom } = usePostSymptom();

  useEffect(() => {
    saveRef.current = async () => {
      await handleSave();
    };
  }, [saveRef]);

  useEffect(() => {
    if (data && defaultData.length === 0) {
      // 최초 데이터가 들어왔을 때만 복사
      setDefaultData(JSON.parse(JSON.stringify(data)));
    }
    setRowCount(Math.max(...data.map((d) => d.list.length), rowCount));
    setTab5(data);
  }, [data]);

  useEffect(() => {
    setTab5Category(touchCol);
  }, [touchCol]);

  /** orderNum 재정렬 (oid가 null 가능하도록 제네릭으로 확장) */
  const reorder = <T extends { oid: number | null; symptom: string }>(
    list: T[],
  ) => list.map((item, idx) => ({ ...item, orderNum: idx }));

  /** 데이터 초기화 */
  const handleResetData = () => {
    setData(JSON.parse(JSON.stringify(defaultData)));
  };

  /** 위/아래 이동 */
  const handleMove = (
    categoryIdx: number,
    rowIdx: number,
    direction: 'up' | 'down',
  ) => {
    markTouched(categoryIdx);
    setData((prev) =>
      prev.map((category, idx) => {
        if (idx !== categoryIdx) return category;

        const list = [...category.list];
        const targetIdx = direction === 'up' ? rowIdx - 1 : rowIdx + 1;

        // 경계 조건: 첫 행 or 마지막 행
        if (targetIdx < 0 || targetIdx >= list.length) return category;

        // 위치 교환
        [list[rowIdx], list[targetIdx]] = [list[targetIdx], list[rowIdx]];

        return { ...category, list: reorder(list) };
      }),
    );
    setBasicTab5Boolean(true);
  };

  // 입력 중 상태 업데이트
  const handleInputChange = (colIndex: number, value: string) => {
    setInputValues((prev) => ({ ...prev, [colIndex]: value }));
  };

  // onBlur 시 데이터 추가 + 입력창 초기화
  const handleBlur = (colIndex: number, value: string) => {
    if (value.trim() === '') {
      // 아무것도 입력 안 하면 추가 안 함
      return;
    }
    markTouched(colIndex);

    setData((prevData) =>
      prevData.map((category, idx) => {
        if (idx !== colIndex) return category;

        const updatedList = [
          ...category.list,
          {
            oid: null,
            orderNum: category.list.length,
            symptom: value,
          },
        ];

        return { ...category, list: updatedList };
      }),
    );
    setBasicTab5Boolean(true);

    // ✅ 입력창 초기화
    setInputValues((prev) => ({ ...prev, [colIndex]: '' }));
  };

  // 행 추가 (빈 칸만 추가)
  const handleAddRows = () => {
    setRowCount((prev) => prev + addCount);
  };

  /** 항목 삭제 */
  const handleDelete = (categoryIdx: number, rowIdx: number) => {
    markTouched(categoryIdx);
    setData((prev) =>
      prev.map((category, idx) => {
        if (idx !== categoryIdx) return category;

        const newList = category.list.filter((_, i) => i !== rowIdx);
        return { ...category, list: reorder(newList) };
      }),
    );
    setBasicTab5Boolean(true);
  };

  /** 변경된 열 기록 */
  const markTouched = (colIndex: number) => {
    setTouchCol((prev) =>
      prev.includes(colIndex) ? prev : [...prev, colIndex],
    );
  };

  const handleSave = async () => {
    if (touchCol.length === 0) {
      handleModal({
        isOpen: true,
        title: '확인',
        contents: '변경된 내용이 없습니다.',
        type: 'alert',
      });
      return;
    }
    handleModal({
      isOpen: true,
      title: '확인',
      contents: '저장하시겠습니까?',
      type: 'select',
      callback: async () => {
        setDefaultData(JSON.parse(JSON.stringify(data)));
        try {
          await Promise.all(
            touchCol.map((colIndex) => {
              const category = data[colIndex];
              return postSymptom({
                schoolOid: school?.oid ?? null,
                symptomCategoryCode: category.symptomCategoryCode,
                list: category.list?.map(
                  (e: GetSymptomAllFormList, idx: number) => ({
                    ...e,
                    orderNum: idx + 1,
                  }),
                ),
              });
            }),
          );
          handleModal({
            isOpen: true,
            title: '확인',
            contents: '저장이 완료되었습니다.',
            type: 'alert',
          });
          setBasicTab5Boolean(false);
        } catch (err) {
          console.error('저장 중 오류 발생:', err);
        } finally {
          setTouchCol([]);
        }
      },
    });
  };

  return (
    <section className='page_contents_wrap'>
      <h3 className='title mb-25px'>병명등록 목록</h3>

      <div className='my_table_wrap disease_table'>
        <table className='my_table basic_table pd-6'>
          <colgroup>
            {data.map((_, i) => (
              <col key={i} style={{ width: `${100 / data.length}%` }} />
            ))}
          </colgroup>

          <thead>
            <tr>
              {data.map((item) => (
                <th key={item.symptomCategoryCode}>{item.symptomCategory}</th>
              ))}
            </tr>
          </thead>

          <tbody>
            {rowCount > 0 ? (
              Array.from({ length: rowCount }).map((_, rowIndex) => (
                <tr key={rowIndex}>
                  {data.map((category, colIndex) => {
                    const symptomItem = category.list[rowIndex];
                    return (
                      <td
                        key={`${colIndex}-${rowIndex}`}
                        className={
                          symptomItem && symptomItem.symptom === keyword
                            ? 'highlight'
                            : ''
                        }
                      >
                        {symptomItem ? (
                          <div className='disease_order'>
                            <div className='flex-center'>
                              <span>{symptomItem.symptom || '-'}</span>
                              <button
                                className='delete_icon ml-5px'
                                onClick={() => handleDelete(colIndex, rowIndex)}
                              />
                            </div>
                            {sortMode && (
                              <div className='order_btns'>
                                <button
                                  className='up'
                                  onClick={() =>
                                    handleMove(colIndex, rowIndex, 'up')
                                  }
                                />
                                <button
                                  className='down'
                                  onClick={() =>
                                    handleMove(colIndex, rowIndex, 'down')
                                  }
                                />
                              </div>
                            )}
                          </div>
                        ) : (
                          <span className='empty-cell'>-</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))
            ) : (
              <EmptyTr colSpan={data.length} />
            )}
          </tbody>

          <tfoot>
            <tr>
              {data.map((_, colIndex) => (
                <td key={colIndex}>
                  <input
                    type='text'
                    className='my_input table_input t-center'
                    placeholder='내용 입력'
                    value={inputValues[colIndex] || ''}
                    onChange={(e) =>
                      handleInputChange(colIndex, e.target.value)
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault(); // 폼 제출 방지
                        handleBlur(colIndex, e.currentTarget.value);
                      }
                    }}
                  />
                </td>
              ))}
            </tr>
          </tfoot>
        </table>
      </div>

      <div className='table_row_add_sec font-color-18afba-2'>
        {/* <span>
          하단에
          <div className='add_btns_wrap'>
            <button onClick={() => setAddCount((c) => Math.max(1, c - 1))}>
              -
            </button>
            <input
              type='number'
              value={addCount}
              onChange={(e) => {
                let value = Number(e.target.value);

                // 숫자가 아니거나 1보다 작으면 1로 고정
                if (isNaN(value) || value < 1) {
                  value = 1;
                }

                // 50보다 크면 50으로 제한
                if (value > 100) {
                  value = 100;
                }

                setAddCount(value);
              }}
              min={1}
              max={100}
              onBlur={(e) => {
                // 빈값으로 포커스아웃될 때도 1로 복원
                if (!e.target.value) setAddCount(1);
              }}
            />
            <button onClick={handleAddRows}>+</button>
          </div>
          개씩 행을 추가합니다.
        </span>
        <button
          className={`color1 ${addCount >= MAX_ROWS ? 'disabled' : ''}`}
          onClick={handleAddRows}
        >
          + 추가
        </button> */}
        내용 입력 후 ↵ 엔터하세요. {/** ↲  ⤶ */}
      </div>

      <div className='flex_row_between mt-30px'>
        <div className='flex_row g-8px'>
          <TotalBtn
            btnText='초기화'
            className='line w-95px h-46px'
            onClick={handleResetData}
          />
          <TotalBtn
            btnText={sortMode ? '정렬 종료' : '순서정렬'}
            className='line filter h-46px'
            onClick={() => setSortMode((prev) => !prev)}
          />
        </div>

        <TotalBtn
          btnText='저장'
          className='color1 w-92px h-46px'
          onClick={handleSave}
        />
      </div>
    </section>
  );
};

export default List;

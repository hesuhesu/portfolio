import { useAtomValue, useSetAtom } from 'jotai';
import { useCallback, useEffect, useState } from 'react';
import {
  DragDropContext,
  Draggable,
  DragStart,
  Droppable,
} from 'react-beautiful-dnd';
import { useFormContext } from 'react-hook-form';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import EmptyTr from '../../../../common/components/EmptyTr';
import { useExcelDownload } from '../../../../common/hooks/useExcelDownload';
import { useModal } from '../../../../common/hooks/useModal';
import { usePrint } from '../../../../common/hooks/usePrint';
import {
  basicTab3Boolean,
  basicTab3Data,
  basicTab4Boolean,
  basicTab4Data,
  scInfo,
} from '../../../../common/state';
import { useDeleteMyTreatment } from '../../../../hooks/my-treatment/useDeleteMYTreatment';
import { usePostMyTreatmentPage } from '../../../../hooks/my-treatment/usePostMyTreatmentPage';
import {
  GetMyTreatmentApiForm,
  GetMyTreatmentForm,
} from '../../../../interface/my-treatment';
import { usePopup } from '../../../home/main/hooks/usePopup';
import Select3 from '../popups/Select3';
import Select3Detail from '../popups/Select3Detail';
import Select4 from '../popups/Select4';

const List = ({ getMyTreatment }: { getMyTreatment: GetMyTreatmentForm[] }) => {
  const sc = useAtomValue(scInfo);
  const setBasicTab4Boolean = useSetAtom(basicTab4Boolean);
  const setBasicTab4 = useSetAtom(basicTab4Data);
  const setBasicTab3Boolean = useSetAtom(basicTab3Boolean);
  const setBasicTab3 = useSetAtom(basicTab3Data);

  const { printRef, handlePrint: runPrint } = usePrint();

  const { popups, openPopup, closePopup } = usePopup();
  const { handleModal } = useModal();

  const { getValues } = useFormContext<GetMyTreatmentApiForm>();

  const [rows, setRows] = useState<any[]>([]);
  const [printRows, setPrintRows] = useState<any[]>([]);

  useEffect(() => {
    if (getMyTreatment) {
      setRows(
        getMyTreatment.map((item: GetMyTreatmentForm, index: number) => ({
          ...item,
          mid: index + 1, // ✅ 들어오는 순서대로 1부터 증가
          select: false,
        })),
      );
    }
  }, [getMyTreatment]);

  // 엑셀 다운로드
  const { mutate: excelDownload } = useExcelDownload({
    apiName: 'getMytreatmentExcelApi',
    name: '맞춤처방관리_목록',
    depth: 2,
    format: 'xlsx',
  });
  /** 나의 처방 목록 삭제 */
  const { mutate: deleteMyTreatment } = useDeleteMyTreatment();
  /** 맞춤처방 저장 */
  const { mutate: postMyTreatmentPage } = usePostMyTreatmentPage();

  // 전체 선택 체크박스 상태
  const [allSelected, setAllSelected] = useState(false);

  /** 헤더 체크박스 클릭 */
  const handleToggleAll = () => {
    const newValue = !allSelected;
    setAllSelected(newValue);
    setRows(rows.map((row) => ({ ...row, select: newValue })));
  };

  /** 개별 row 체크박스 클릭 */
  const handleToggleRow = (mid: number) => {
    const newRows = rows.map((row: any) =>
      row.mid === mid ? { ...row, select: !row.select } : row,
    );
    setRows(newRows);

    // 모든 row가 선택되었는지 확인 후 header 체크박스 업데이트
    const allChecked = newRows.every((row: any) => row.select);
    setAllSelected(allChecked);
  };

  // rows가 변경될 때, allSelected 자동 동기화
  useEffect(() => {
    const allChecked = rows.length > 0 && rows.every((row: any) => row.select);
    setAllSelected(allChecked);
  }, [rows]);

  const handlePrintClick = useCallback(() => {
    setPrintRows(
      (rows ?? []).map((row, index) => ({
        no: index + 1,
        symptomCategory: (row?.symptomCategory ?? []).join(', ') || '-',
        symptomText:
          (row?.symptomList ?? [])
            .map((sym: any) => String(sym?.symptom ?? sym ?? '').trim())
            .filter(Boolean)
            .join(', ') || '-',
        treatmentText:
          (row?.treatmentList ?? [])
            .map((treat: any) => String(treat?.treatment ?? '').trim())
            .filter(Boolean)
            .join(', ') || '-',
      })),
    );
    setTimeout(() => {
      runPrint();
    }, 0);
  }, [rows, runPrint]);

  // 🔥 rows 변경 시 basicTab3Data 업데이트 (Header에서 사용)
  useEffect(() => {
    const hasModified = rows.some((row: any) => row.modify);
    if (hasModified) {
      setBasicTab4(rows);
      setBasicTab4Boolean(true);
    } else {
      setBasicTab4(null);
      setBasicTab4Boolean(false);
    }
  }, [rows, setBasicTab4, setBasicTab4Boolean]);

  /** ✅ 증상 삭제 + symptomCategory 자동 갱신 */
  const handleDeleteSymptom = (mid: number, symptomRow: string) => {
    // 드래그가 한 번이라도 일어나면 내용 수정 방지
    if (rows.some((r: any) => r.reorderModified)) {
      handleModal({
        isOpen: true,
        title: '알림',
        contents:
          '순서 변경 이후에는 추가/수정을 할 수 없습니다.\n저장 또는 새로고침 후 진행해주세요.',
        type: 'alert',
        depth: 2,
      });
      return;
    }
    setRows((prev) => {
      const next = prev.map((row) => {
        if (row.mid !== mid) return row;

        const updatedSymptomList = row.symptomList.filter(
          (symptom: any) => symptom !== symptomRow,
        );

        const newCategoryCodeList: Set<string> = new Set();
        const newCategoryList: string[] = [];
        updatedSymptomList.forEach((symptom: any) => {
          const found = sc?.find(
            (item) => item.code === symptom.symptomCategoryCode,
          );

          console.log(found);

          if (found?.codeValue && !newCategoryList.includes(found.codeValue)) {
            newCategoryList.push(found.codeValue);
            newCategoryCodeList.add(found.code);
          }
        });

        return {
          ...row,
          symptomList: updatedSymptomList,
          symptomCategory: row.newData ? newCategoryList : row.symptomCategory,
          symptomCategoryCode: newCategoryCodeList?.size
            ? [...newCategoryCodeList]
            : row.symptomCategoryCode,
          modify: true,
        };
      });

      setBasicTab4(next); // 🔥 여기
      setBasicTab4Boolean(true);

      return next;
    });
  };

  /** ✅ 처방 삭제 */
  const handleDeleteTreatment = (mid: number, treatmentToDelete: string) => {
    // 드래그가 한 번이라도 일어나면 내용 수정 방지
    if (rows.some((r: any) => r.reorderModified)) {
      handleModal({
        isOpen: true,
        title: '알림',
        contents:
          '순서 변경 이후에는 추가/수정을 할 수 없습니다.\n저장 또는 새로고침 후 진행해주세요.',
        type: 'alert',
        depth: 2,
      });
      return;
    }
    setRows((prev) => {
      const next = prev.map((row) =>
        row.mid === mid
          ? {
              ...row,
              treatmentList: row.treatmentList.filter(
                (t: any) => t.treatment !== treatmentToDelete,
              ),
              modify: true,
            }
          : row,
      );

      setBasicTab4(next);
      setBasicTab4Boolean(true);

      return next;
    });
  };

  /** ✅ 행 드래그 & 드롭 (순서 변경) */
  const handleDragEnd = (result: any) => {
    if (!getMyTreatment?.[0]?.isAllFilter) {
      handleModal({
        isOpen: true,
        contents: '모든 계통을 조회한 경우에만\n순서 변경이 가능합니다.',
        type: 'alert',
        depth: 2,
      });
      return;
    }

    if (!result.destination) return;
    setBasicTab4Boolean(true);

    // 재배치 전 스냅샷
    const prevRows = rows;
    // 재배치
    const reordered = Array.from(rows);
    const [movedItem] = reordered.splice(result.source.index, 1);
    reordered.splice(result.destination.index, 0, movedItem);

    // 드래그가 발생했음을 모든 행에 표시
    const newRows = reordered.map((row) => ({
      ...row,
      modify: true,
      reorderModified: true,
    }));

    setRows(newRows);
    setBasicTab4(newRows);
  };

  const handleRowUpdate = (
    rowMid: number,
    updatedFields: Partial<GetMyTreatmentForm>,
    selectNumber: number,
    pos: { x: number; y: number },
  ) => {
    // 드래그가 한 번이라도 일어나면 내용 수정 방지
    if (rows.some((r: any) => r.reorderModified)) {
      handleModal({
        isOpen: true,
        title: '알림',
        contents:
          '순서 변경 이후에는 추가/수정을 할 수 없습니다.\n저장 또는 새로고침 후 진행해주세요.',
        type: 'alert',
        depth: 2,
      });
      return;
    }
    // 3. 증상 선택
    if (selectNumber === 3) {
      setRows((prev) =>
        prev.map((row) =>
          row.mid === rowMid ? { ...row, ...updatedFields } : row,
        ),
      );
      openPopup(
        'select3Detail',
        {
          x: pos.x,
          y: pos.y,
        },
        { ...rows?.find((row) => row.mid === rowMid), ...updatedFields },
      );
    }
  };

  const handleClosePopup = (
    str:
      | 'healthRecord'
      | 'picture'
      | 'select1'
      | 'select2'
      | 'select3'
      | 'select3Detail'
      | 'select4',
    mode: number = 0,
  ) => {
    closePopup(str);
    // mode 0 => 닫기, 나머지 열기
    if (mode === 0) return;
  };

  const handleExcelDownload = () => excelDownload(getValues());

  const handleDelete = () => {
    const filterData = rows?.filter((item: any) => item.select);
    if (filterData.length === 0) {
      handleModal({
        isOpen: true,
        title: '알림',
        contents: '삭제할 맞춤처방을 선택해주세요.',
        type: 'alert',
      });
      return;
    }
    handleModal({
      isOpen: true,
      title: '맞춤처방 삭제',
      contents: '선택한 맞춤처방을 삭제하시겠습니까?',
      type: 'select',
      callback: () => {
        const deleteFileter = filterData
          .filter((item: any) => item.treatNo !== undefined)
          .map((item: any) => item.treatNo);
        if (deleteFileter?.length !== 0) {
          deleteMyTreatment({
            schoolOid: getValues().schoolOid ?? null,
            treatmentNumber: filterData
              .filter((item: any) => item.treatNo !== undefined)
              .map((item: any) => item.treatNo),
          });
        }
        setBasicTab4Boolean(false);
        setBasicTab4(null);
        setRows((prev) => prev.filter((item: any) => !item.select));
      },
    });
  };

  const handleSave = () => {
    const modified = rows?.filter((item: any) => item.modify);
    if (modified.length === 0) {
      handleModal({
        isOpen: true,
        title: '알림',
        contents: '수정된 내용이 없습니다.',
        type: 'alert',
      });
      return;
    }

    if (
      modified?.some(
        (item: any) =>
          item.symptomList.length === 0 || item.treatmentList.length === 0,
      )
    ) {
      handleModal({
        isOpen: true,
        title: '저장 실패',
        contents:
          '증상 또는 처방이 누락되어 저장할 수 없습니다.\n수정된 내용 중 누락된 항목을 확인해주세요.',
        type: 'alert',
      });
      return;
    }

    // 저장 요청 시작 시점에 dirty 플래그를 즉시 내립니다.
    // (요청이 진행 중인 동안 헤더에서 "이동하시겠습니까"가 뜨는 타이밍 이슈 방지)
    const prevRows = rows;
    setBasicTab4Boolean(false);
    setBasicTab4(null);
    // tab4 팝업에서 basicTab3Boolean을 함께 건드리는 케이스가 있어,
    // tab4 저장 시에는 basicTab3도 함께 정리합니다.
    setBasicTab3Boolean(false);
    setBasicTab3(null);

    postMyTreatmentPage(
      {
        schoolOid: getValues().schoolOid ?? null,
        list: modified,
      },
      {
        onSuccess: (res) => {
          if (String(res?.data?.code) === '0000' && res?.status === 200) {
            setRows((prev) =>
              prev.map((row) => ({
                ...row,
                modify: false,
                reorderModified: false,
              })),
            );
            setBasicTab4Boolean(false);
            setBasicTab4(null);
            setBasicTab3Boolean(false);
            setBasicTab3(null);
          }
        },
        onError: () => {
          // 저장 실패 시 dirty 상태 원복
          setBasicTab4(prevRows);
          setBasicTab4Boolean(true);
          setBasicTab3Boolean(true);
        },
      },
    );
  };

  // 행 추가 관련 상태
  const [addRowCount, setAddRowCount] = useState(1);

  /** 숫자 입력 제어 (1~300 사이 숫자만 허용) */
  const handleRowCountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value === '') {
      setAddRowCount(1);
      return;
    }

    // 숫자만 허용
    if (!/^\d+$/.test(value)) return;

    const num = Math.max(1, Math.min(300, Number(value)));
    setAddRowCount(num);
  };

  /** 행 추가 (+ 버튼) */
  const handleAddRows = () => {
    // 드래그가 한 번이라도 일어나면 행 추가 방지
    if (rows.some((r: any) => r.reorderModified)) {
      handleModal({
        isOpen: true,
        title: '알림',
        contents:
          '순서 변경 이후에는 추가/수정을 할 수 없습니다.\n저장 또는 새로고침 후 진행해주세요.',
        type: 'alert',
        depth: 2,
      });
      return;
    }
    // 현재 rows 중 가장 큰 mid 찾기 (없으면 0부터 시작)
    const maxMid = rows.length > 0 ? Math.max(...rows.map((r) => r.mid)) : 0;

    const newRows: any[] = Array.from({
      length: addRowCount,
    }).map((_, i) => ({
      mid: maxMid + i + 1, // 기존 maxMid 다음 번호부터 순차 증가
      select: false,
      treatmentNumber: '' as any,
      schoolOid: (getValues().schoolOid ?? null) as any,
      selectSymptom: '' as any,
      symptomCategory: [] as any,
      symptomCategoryCode: [] as any,
      symptomList: [] as any,
      treatmentList: [] as any,
      newData: true,
      modify: false,
    }));

    setRows((prev) => [...prev, ...newRows]);
  };

  /** ✅ 행 삭제 후 mid 재정렬 */
  useEffect(() => {
    // mid가 1부터 순차적으로 정렬되도록 보정
    setRows((prev) =>
      prev.map((r, idx) => ({
        ...r,
        mid: idx + 1,
      })),
    );
  }, [rows.length]);

  const [colWidths, setColWidths] = useState<number[]>([]);
  const isAllFilter = !!getMyTreatment?.[0]?.isAllFilter;
  // 사용자 편집 여부(드래그로 인한 modify는 제외) 또는 신규 행 존재 여부
  const hasUserEdits = rows.some(
    (row: any) => (row.modify && !row.reorderModified) || row.newData,
  );
  // 드래그가 발생했는지 여부
  const dragLocked = rows.some((row: any) => row.reorderModified);
  const canReorder = isAllFilter && !hasUserEdits;

  const handleDragStart = (start: DragStart) => {
    if (!isAllFilter) {
      handleModal({
        isOpen: true,
        contents: '모든 계통을 조회한 경우에만\n순서 변경이 가능합니다.',
        type: 'alert',
        depth: 2,
      });
      return;
    }
    if (hasUserEdits) {
      handleModal({
        isOpen: true,
        title: '알림',
        contents:
          '추가 또는 수정된 항목이 있습니다.\n순서 변경 전 먼저 저장해주세요.',
        type: 'alert',
        depth: 2,
      });
      return;
    }
    const rowElement = document.querySelector(
      `tr[data-rbd-draggable-id="${start.draggableId}"]`,
    );

    if (!rowElement) return;

    const widths = Array.from(rowElement.children).map(
      (td) => (td as HTMLElement).offsetWidth,
    );

    setColWidths(widths);
  };

  return (
    <>
      {popups.select3.show && popups.select3.position && (
        <Select3
          onClose={() => handleClosePopup('select3')}
          position={popups.select3.position}
          data={popups.select3.data || {}}
          onSelect={handleRowUpdate}
        />
      )}
      {popups.select3Detail.show && popups.select3Detail.position && (
        <Select3Detail
          onClose={({
            mode,
            pos,
          }: {
            mode: number;
            pos: { x: number; y: number };
          }) => {
            // mode 1 => 이전으로 가기, mode 2 => 정상 선택
            if (mode === 1) {
              openPopup(
                'select3',
                {
                  x: pos.x,
                  y: pos.y,
                },
                { ...popups.select3Detail.data },
              );
              return;
            }
            handleClosePopup('select3Detail');
          }}
          position={popups.select3Detail.position}
          data={popups.select3Detail.data || {}}
          setRows={setRows}
        />
      )}
      {popups.select4.show && popups.select4.position && (
        <Select4
          onClose={() => handleClosePopup('select4')}
          position={popups.select4.position}
          data={popups.select4.data || {}}
          setRows={setRows}
        />
      )}

      <section className='page_contents_wrap'>
        <div className='flex_row_between mb-25px'>
          <h3 className='title'>
            맞춤처방관리 목록
            <div className='result_count'>
              <span className='point'>{rows?.length ?? 0}</span>건
            </div>
          </h3>
          <div className='guide_text_wrap'>
            <div className='guide_icon' />
            <p>
              맞춤처방으로 등록하면 일지 작성 시, 처방 입력란에 등록 처방이 자동
              표시되어 한번의 클릭으로 빠르게 입력 가능
            </p>
          </div>
        </div>

        <div
          ref={printRef}
          className='print-area my-treatment-print'
          style={{
            position: 'fixed',
            left: '-99999px',
            top: 0,
            width: 0,
            height: 0,
            overflow: 'hidden',
            visibility: 'hidden',
            pointerEvents: 'none',
          }}
        >
          <div style={{ marginBottom: '8px' }}>
            <h3
              style={{
                fontSize: '14px',
                fontWeight: 700,
                textAlign: 'center',
                marginBottom: '6px',
              }}
            >
              맞춤처방관리 목록
            </h3>
            <div style={{ fontSize: '10px', textAlign: 'right' }}>
              전체 {printRows.length}건
            </div>
          </div>
          <table className='my_table basic_table pd-0'>
            <colgroup>
              <col style={{ width: '60px' }} />
              <col style={{ width: '22%' }} />
              <col style={{ width: '39%' }} />
              <col style={{ width: '39%' }} />
            </colgroup>
            <thead>
              <tr>
                <th>No.</th>
                <th>계통</th>
                <th>상세증상</th>
                <th>맞춤처방관리</th>
              </tr>
            </thead>
            <tbody>
              {printRows.length > 0 ? (
                printRows.map((item) => (
                  <tr
                    key={`print-${item.symptomCategory}-${item.symptomText}-${item.treatmentText}`}
                  >
                    <td>{item.no}</td>
                    <td>{item.symptomCategory}</td>
                    <td>{item.symptomText}</td>
                    <td>{item.treatmentText}</td>
                  </tr>
                ))
              ) : (
                <EmptyTr colSpan={4} />
              )}
            </tbody>
          </table>
        </div>

        <div className='my_table_wrap setting_table dragable_table'>
          <div>
            <table
              className='my_table basic_table pd-0'
              style={{ tableLayout: 'fixed' }}
            >
              <colgroup>
                <col style={{ width: '60px' }} />
                <col style={{ width: '45px' }} />
                <col style={{ width: '55px' }} />
                <col style={{ width: '200px' }} />
                <col style={{ width: 'auto' }} />
                <col style={{ width: 'auto' }} />
              </colgroup>
              <thead>
                <tr>
                  <th className='flex-center padding plr-7px ptb-12px'></th>
                  <th>
                    <input
                      type='checkbox'
                      className='my_checkbox'
                      checked={allSelected}
                      onChange={handleToggleAll}
                    />
                  </th>
                  <th>No.</th>
                  <th>계통</th>
                  <th>상세증상</th>
                  <th>맞춤처방관리</th>
                </tr>
              </thead>
              <DragDropContext
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
              >
                <Droppable
                  droppableId='treatment-list'
                  isDropDisabled={!canReorder}
                  isCombineEnabled={false} // ✅ 반드시 명시
                >
                  {(provided) => (
                    <tbody {...provided.droppableProps} ref={provided.innerRef}>
                      {rows?.length > 0 ? (
                        rows.map((item: any, index) => (
                          <Draggable
                            key={item.mid}
                            draggableId={item.mid.toString()}
                            index={index}
                            isDragDisabled={!canReorder}
                          >
                            {(provided, snapshot) => (
                              <tr
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                style={{
                                  ...provided.draggableProps.style,
                                  ...(snapshot.isDragging && {
                                    display: 'table',
                                    tableLayout: 'fixed',
                                    width: '100%',
                                    background: '#fff',
                                  }),
                                }}
                                className='placeholder-row'
                              >
                                <td
                                  className='cursor-move'
                                  {...provided.dragHandleProps}
                                  aria-disabled={!canReorder}
                                  tabIndex={!canReorder ? -1 : 0}
                                  onMouseDown={(e) => {
                                    if (!canReorder) {
                                      e.preventDefault();
                                      e.stopPropagation();
                                      if (!isAllFilter) {
                                        handleModal({
                                          isOpen: true,
                                          contents:
                                            '모든 계통을 조회한 경우에만\n순서 변경이 가능합니다.',
                                          type: 'alert',
                                          depth: 2,
                                        });
                                      } else if (hasUserEdits) {
                                        handleModal({
                                          isOpen: true,
                                          title: '알림',
                                          contents:
                                            '추가 또는 수정된 항목이 있습니다.\n순서 변경 전 먼저 저장해주세요.',
                                          type: 'alert',
                                          depth: 2,
                                        });
                                      }
                                    }
                                  }}
                                  onKeyDown={(e) => {
                                    if (!canReorder) {
                                      e.preventDefault();
                                      e.stopPropagation();
                                      if (!isAllFilter) {
                                        handleModal({
                                          isOpen: true,
                                          contents:
                                            '모든 계통을 조회한 경우에만\n순서 변경이 가능합니다.',
                                          type: 'alert',
                                          depth: 2,
                                        });
                                      } else if (hasUserEdits) {
                                        handleModal({
                                          isOpen: true,
                                          title: '알림',
                                          contents:
                                            '추가 또는 수정된 항목이 있습니다.\n순서 변경 전 먼저 저장해주세요.',
                                          type: 'alert',
                                          depth: 2,
                                        });
                                      }
                                    }
                                  }}
                                >
                                  <div className='table_move_icon' />
                                </td>
                                <td>
                                  <input
                                    type='checkbox'
                                    className='my_checkbox'
                                    checked={!!item.select}
                                    onChange={() => handleToggleRow(item.mid)}
                                  />
                                </td>
                                <td>{index + 1}</td>
                                <td
                                  className='t-left pe-14px'
                                  title={
                                    item?.symptomCategory?.length > 0
                                      ? item?.symptomCategory?.join(', ')
                                      : ''
                                  }
                                  style={{
                                    whiteSpace: 'normal',
                                    wordBreak: 'break-word',
                                    lineHeight: '1.3',
                                  }}
                                >
                                  {item?.symptomCategory?.length > 0
                                    ? item?.symptomCategory?.join(', ')
                                    : '-'}
                                </td>

                                <td
                                  className='t-left pe-14px'
                                  onClick={(e) => {
                                    if (dragLocked) {
                                      handleModal({
                                        isOpen: true,
                                        title: '알림',
                                        contents:
                                          '순서 변경 이후에는 추가/수정을 할 수 없습니다.\n저장 또는 새로고침 후 진행해주세요.',
                                        type: 'alert',
                                      });
                                      return;
                                    }
                                    openPopup(
                                      'select3',
                                      { x: e.clientX, y: e.clientY },
                                      item,
                                    );
                                  }}
                                >
                                  <div className='flex_row_center_wrap'>
                                    {!item?.symptomList?.length ? (
                                      <span key={-1} className='add_text'>
                                        {item?.treatNo &&
                                          `${item?.symptomCategory?.[0] || ''}계통전체`}
                                      </span>
                                    ) : (
                                      item?.symptomList?.map((symptom: any) => (
                                        <span
                                          key={symptom}
                                          className='add_text'
                                        >
                                          {symptom?.symptom}
                                          <button
                                            type='button'
                                            className='delete_icon'
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              if (
                                                item.treatmentList?.length >
                                                  0 &&
                                                item?.symptomList?.length === 1
                                              ) {
                                                handleModal({
                                                  isOpen: true,
                                                  title: '알림',
                                                  contents:
                                                    '처치 및 처방을 모두 삭제해야\n마지막 증상 삭제가 가능합니다.',
                                                  type: 'alert',
                                                });
                                                return;
                                              }
                                              handleDeleteSymptom(
                                                item.mid,
                                                symptom,
                                              );
                                            }}
                                          />
                                        </span>
                                      ))
                                    )}
                                  </div>
                                </td>

                                <td
                                  className='t-left pe-14px'
                                  onClick={(e) => {
                                    if (dragLocked) {
                                      handleModal({
                                        isOpen: true,
                                        title: '알림',
                                        contents:
                                          '순서 변경 이후에는 추가/수정을 할 수 없습니다.\n저장 또는 새로고침 후 진행해주세요.',
                                        type: 'alert',
                                      });
                                      return;
                                    }
                                    if (item.symptomList?.length === 0) {
                                      handleModal({
                                        isOpen: true,
                                        title: '알림',
                                        contents: '증상을 먼저 선택해주세요.',
                                        type: 'alert',
                                      });
                                      return;
                                    }
                                    openPopup(
                                      'select4',
                                      { x: e.clientX, y: e.clientY },
                                      item,
                                    );
                                  }}
                                >
                                  <div className='flex_row_center_wrap'>
                                    {item.treatmentList?.map(
                                      (treatment: any) => (
                                        <span
                                          key={treatment.treatment}
                                          className='add_text'
                                        >
                                          {treatment.treatment}
                                          <button
                                            type='button'
                                            className='delete_icon'
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              handleDeleteTreatment(
                                                item.mid,
                                                treatment.treatment,
                                              );
                                            }}
                                          />
                                          {treatment?.medicineOid && (
                                            <button
                                              className='pill_icon'
                                              onClick={(e) => {
                                                e.stopPropagation();
                                              }}
                                            />
                                          )}
                                        </span>
                                      ),
                                    )}
                                  </div>
                                </td>
                              </tr>
                            )}
                          </Draggable>
                        ))
                      ) : (
                        <EmptyTr colSpan={6} />
                      )}
                      {/* {colWidths.length > 0 && (
                        <tr className='drag-placeholder'>
                          {colWidths.map((w, i) => (
                            <td
                              key={i}
                              style={{ width: w, padding: 0, border: 0 }}
                            />
                          ))}
                        </tr>
                      )} */}
                      {provided.placeholder}
                    </tbody>
                  )}
                </Droppable>
              </DragDropContext>
            </table>
          </div>
        </div>
        <div className='table_row_add_sec'>
          <span>
            하단에
            <div className='add_btns_wrap'>
              <button onClick={() => setAddRowCount((c) => Math.max(1, c - 1))}>
                -
              </button>
              <input
                type='text'
                value={addRowCount}
                onChange={handleRowCountChange}
              />
              <button
                onClick={() => setAddRowCount((c) => Math.min(100, c + 1))}
              >
                +
              </button>
            </div>
            개씩 행을 추가합니다.
          </span>
          <button className='color1' onClick={handleAddRows}>
            + 추가
          </button>
        </div>

        <div className='flex_row_between'>
          <TotalBtn
            btnText='선택 삭제'
            className='line w-92px h-46px'
            onClick={handleDelete}
          />

          <div className='flex_row g-8px'>
            <TotalBtn
              btnText='엑셀 다운로드'
              className='excel w-123px h-46px'
              onClick={handleExcelDownload}
            />
            <TotalBtn
              btnText='인쇄'
              className='line w-92px h-46px'
              onClick={handlePrintClick}
            />
            <TotalBtn
              btnText='저장'
              className='color1 w-92px h-46px'
              onClick={handleSave}
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default List;

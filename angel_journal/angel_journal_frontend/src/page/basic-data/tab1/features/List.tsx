import { useQueryClient } from '@tanstack/react-query';
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  Control,
  Controller,
  useFieldArray,
  useForm,
  useFormContext,
  UseFormRegister,
  UseFormSetValue,
  useWatch,
} from 'react-hook-form';
import Select from 'react-select';
import { Tooltip } from 'react-tooltip';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import EmptyTr from '../../../../common/components/EmptyTr';
import { useExcelDownload } from '../../../../common/hooks/useExcelDownload';
import { useFilterParams } from '../../../../common/hooks/useFilterParams';
import { useModal } from '../../../../common/hooks/useModal';
import { usePrint } from '../../../../common/hooks/usePrint';
import { useDeleteStudent } from '../../../../hooks/student/useDeleteStudent';
import { usePatchStudentSafe } from '../../../../hooks/student/usePatchStudentSafe';
import { usePatchStudentTransfer } from '../../../../hooks/student/usePatchStudentTransfer';
import { usePostStudentSafe } from '../../../../hooks/student/usePostStudentSafe';
import {
  defaultGetStudentForm,
  defaultPatchStudentApiForm,
  defaultPostStudentApiForm,
  GetStudentApiForm,
  GetStudentCountForm,
  GetStudentForm,
} from '../../../../interface/student';
import BatchRegisterModal from '../mod/BatchRegisterStudentModal';
import TocareSpecialRegisterModal from '../mod/TocareSpecialRegisterSpecialStudentModal';
import { useGetStudentRemoveCheck } from '../../../../hooks/student/useGetStudentRemoveCheck';
import { useGetStudentCount } from '../../../../hooks/student/useGetStudentCount';
import { useSetAtom } from 'jotai/index';
import { basicTab1Boolean, basicTab1Data } from '../../../../common/state';
import { List as VirtualList } from 'react-window';
import CustomSelectUc from '../../../../common/components/select/CustomSelectUc';

const genderOptions = [
  { label: '남성', value: 'M' },
  { label: '여성', value: 'F' },
  // { label: '기타', value: 'E' },
];

const VirtualListAny = VirtualList as any;

interface StudentRowProps {
  index: number;
  control: Control<any>;
  transferedYn: string;
  newRow: boolean;
  register: UseFormRegister<any>;
  markModify: (index: number) => void;
  isSelected: boolean;
  setSelectedSet: React.Dispatch<React.SetStateAction<Set<number>>>;
}

const StudentRow: React.FC<StudentRowProps> = React.memo(
  ({
    index,
    control,
    transferedYn,
    newRow,
    register,
    markModify,
    isSelected,
    setSelectedSet,
  }) => {
    // const { register } = useFormContext();
    // const genderSelectStyles = useMemo(
    //   () => ({
    //     menuList: (provided: any) => ({
    //       ...provided,
    //       overflowY: 'auto',
    //     }),
    //   }),
    //   [],
    // );

    // const modifiedRef = useRef(new Set<number>());

    const markModifyRow = useCallback(() => {
      markModify(index);
    }, [index, markModify]);

    return (
      <tr
        className={`${transferedYn === 'Y' ? 'highlight' : ''} ${
          newRow ? 'yellow-bg' : ''
        }`}
      >
        <td>
          <input
            type='checkbox'
            className='my_checkbox'
            // {...register(`students.${index}.selected`, {
            //   onChange: () => markModifyRow(),
            // })}
            checked={isSelected}
            onChange={(e) => {
              setSelectedSet((prev) => {
                const next = new Set(prev);

                if (e.target.checked) next.add(index);
                else next.delete(index);

                return next;
              });

              markModifyRow();
            }}
          />
        </td>
        <td style={{ lineHeight: '1.4', minWidth: '60px' }}>
          <div>{index + 1}</div>
          {transferedYn === 'Y' && (
            <div style={{ fontSize: '12px', color: '#999', marginTop: '2px' }}>
              (전출)
            </div>
          )}
        </td>
        <td>
          <input
            {...register(`students.${index}.stdidfyNo`, {
              onChange: () => markModifyRow(),
            })}
            className='my_input w-100 h-34px'
            disabled={transferedYn === 'Y'}
          />
        </td>
        <td>
          <input
            {...register(`students.${index}.grade`, {
              onChange: () => markModifyRow(),
            })}
            className='my_input w-100 h-34px'
            disabled={transferedYn === 'Y'}
          />
        </td>
        <td>
          <input
            {...register(`students.${index}.class`, {
              onChange: () => markModifyRow(),
            })}
            className='my_input w-100 h-34px'
            disabled={transferedYn === 'Y'}
          />
        </td>
        <td>
          <input
            {...register(`students.${index}.stdNo`, {
              onChange: () => markModifyRow(),
            })}
            className='my_input w-100 h-34px'
            disabled={transferedYn === 'Y'}
          />
        </td>
        <td>
          <input
            {...register(`students.${index}.name`, {
              onChange: () => markModifyRow(),
            })}
            className='my_input w-100 h-34px'
            disabled={transferedYn === 'Y'}
          />
        </td>
        <td>
          {/* <Controller
                      name={`students.${index}.gender`}
                      control={control}
                      render={({ field }) => (
                        <SelectBox
                          {...field}
                          list={[
                            { label: '남', value: 'M' },
                            { label: '여', value: 'F' },
                          ]}
                          className='h-34px'
                        />
                      )}
                    /> */}
          <CustomSelectUc
            name={`students.${index}.gender`}
            control={control}
            options={genderOptions.map((opt) => ({
              label: opt.label,
              value: opt.value,
            }))}
            className='my_custom_select w-100 h-34px'
            disabled={transferedYn === 'Y'}
            onChange={() => markModifyRow()}
          />
          {/* <Controller
            name={`students.${index}.gender`}
            control={control}
            render={({ field }) => (
              <Select
                {...field}
                classNamePrefix='my_custom_select'
                className={`table_select`}
                isClearable={false}
                isSearchable={false}
                isDisabled={transferedYn === 'Y'}
                options={genderOptions}
                value={
                  genderOptions
                    ? genderOptions.find((opt) => opt.value === field.value)
                    : null
                }
                onChange={(option) => {
                  field.onChange((option as any)?.value ?? '');
                  markModifyRow();
                }}
                noOptionsMessage={() => ''}
                components={{
                  DropdownIndicator: () => (
                    <svg
                      width='18'
                      height='18'
                      viewBox='0 0 18 18'
                      fill='none'
                      xmlns='http://www.w3.org/2000/svg'
                      style={{ width: '18px', marginRight: '13px' }}
                    >
                      <path
                        d='M14.5 6.53711L9 12.0371L3.5 6.53711'
                        stroke='#666666'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                      />
                    </svg>
                  ),
                  IndicatorSeparator: () => null,
                }}
                styles={genderSelectStyles}
                menuPlacement='auto' // 화면 공간에 따라 위/아래 자동 선택
                menuPosition='fixed' // 스크롤 영역에 영향을 받지 않도록 고정
              />
            )}
          /> */}
        </td>
        <td>
          <Controller
            control={control}
            name={`students.${index}.tocareYn`}
            render={({ field: { value, onChange } }) => (
              <input
                type='checkbox'
                className='my_checkbox'
                checked={value === 'Y'}
                disabled={transferedYn === 'Y'}
                onChange={(e) => {
                  onChange(e.target.checked ? 'Y' : 'N');
                  markModifyRow();
                }}
              />
            )}
          />
        </td>
        <td>
          <Controller
            control={control}
            name={`students.${index}.specialYn`}
            render={({ field: { value, onChange } }) => (
              <input
                type='checkbox'
                className='my_checkbox'
                checked={value === 'Y'}
                disabled={transferedYn === 'Y'}
                onChange={(e) => {
                  onChange(e.target.checked ? 'Y' : 'N');
                  markModifyRow();
                }}
              />
            )}
          />
        </td>
        <td>
          <input
            {...register(`students.${index}.healthMemo`, {
              onChange: () => markModifyRow(),
            })}
            className='my_input w-100 h-34px'
            disabled={transferedYn === 'Y'}
          />
        </td>
        <td>
          <input
            {...register(`students.${index}.caution`, {
              onChange: () => markModifyRow(),
            })}
            className='my_input w-100 h-34px'
            disabled={transferedYn === 'Y'}
          />
        </td>
      </tr>
    );
  },
  (prev, next) => {
    return (
      prev.index === next.index &&
      prev.transferedYn === next.transferedYn &&
      prev.newRow === next.newRow &&
      prev.isSelected === next.isSelected
    );
  },
);

const StudentColGroup = () => (
  <colgroup>
    <col style={{ width: '40px' }} />
    <col style={{ width: '50px' }} />
    <col style={{ width: '120px' }} />
    <col style={{ width: '70px' }} />
    <col style={{ width: '140px' }} />
    <col style={{ width: '70px' }} />
    <col style={{ width: '180px' }} />
    <col style={{ width: '95px' }} />
    <col style={{ width: '65px' }} />
    <col style={{ width: '65px' }} />
    <col />
    <col />
  </colgroup>
);

const RowRenderer = React.memo(
  ({
    index,
    style,
    rows,
    control,
    register,
    markModify,
    selectedSet,
    setSelectedSet,
  }: any) => {
    const row = rows[index];

    const isSelected = selectedSet.has(row.originalIndex);

    return (
      <div style={{ ...style, height: 45 }}>
        <table className='my_table basic_table pd-0'>
          <StudentColGroup />
          <tbody>
            <StudentRow
              key={row.f.id}
              index={row.originalIndex}
              control={control}
              transferedYn={row.f.transferedYn}
              newRow={Boolean(row.f.newRow)}
              register={register}
              markModify={markModify}
              isSelected={isSelected}
              setSelectedSet={setSelectedSet}
            />
          </tbody>
        </table>
      </div>
    );
  },
);

const List = ({
  getStudent,
  searchParams,
}: {
  getStudent: GetStudentForm[];
  searchParams: GetStudentApiForm;
}) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();

  const setBasicTab1Boolean = useSetAtom(basicTab1Boolean);
  const setBasicTab1 = useSetAtom(basicTab1Data);

  const { printRef, handlePrint: runPrint } = usePrint();
  const [printStudents, setPrintStudents] = useState<any[]>([]);

  // react window 용 위치
  const listRef = useRef<any>(null);

  const { getValues } = useFormContext<GetStudentApiForm>();

  const {
    control,
    register,
    setValue,
    getValues: getFormValues,
    reset,
  } = useForm<{
    students: (GetStudentForm & {
      selected?: boolean;
      class?: string;
      newRow?: boolean;
      modify?: boolean;
    })[];
  }>({
    defaultValues: {
      students: getStudent?.map((s) => ({
        ...s,
        studentOid: s.oid,
        selected: false, // 기본값 false
        newRow: false, // ✅ 기본값 false
        modify: false, // ✅ 기본값 false
      })),
    },
  });

  const { fields, append } = useFieldArray({
    control: control,
    name: 'students',
  });

  // const updated = useWatch({ control: control, name: 'students' });

  useEffect(() => {
    return () => {
      qc.removeQueries({ queryKey: ['getStudent'] });
      setBasicTab1Boolean(false);
      setBasicTab1(null);
    };
  }, []);

  const handleMarkModify = useCallback(
    (index: number) => {
      const students = getFormValues().students;

      if (!students[index].modify) {
        setValue(`students.${index}.modify`, true, { shouldDirty: false });
      }

      const updated = [...students];
      updated[index] = { ...updated[index], modify: true };

      setBasicTab1(updated);
      setBasicTab1Boolean(true);
    },
    [getFormValues, setValue],
  );

  const markModifyRef = useRef(handleMarkModify);
  markModifyRef.current = handleMarkModify;

  // useEffect(() => {
  //   if (!isDirty) return;
  //   setBasicTab1(updated);
  //   setBasicTab1Boolean(true);
  // }, [updated]);

  // 🚀 성능 최적화: 대용량 데이터에서는 watch 최소화
  // const selectedNames = useMemo(() => {
  //   // 표시되는 데이터만 watch (성능 최적화) - 기본 200개로 제한
  //   const limit = Math.min(200, fields.length);
  //   return fields
  //     .slice(0, limit)
  //     .map((_, i) => `students.${i}.selected` as const);
  // }, [fields]);

  const [selectedSet, setSelectedSet] = useState<Set<number>>(new Set());

  // const selectedNames = useMemo(
  //   () => fields.map((_, i) => `students.${i}.selected`),
  //   [fields],
  // );

  // const selectedMap = watch(selectedNames as any);

  // 🚀 선택 카운트 최적화 (전체 데이터 확인)
  // const selectedCount = useMemo(() => {
  //   if (fields.length <= 500) {
  //     // 작은 데이터셋은 정확한 카운트
  //     return selectedMap.filter(Boolean).length;
  //   } else {
  //     // 큰 데이터셋은 표시된 부분만 카운트 (근사치)
  //     const visibleSelected = selectedMap.filter(Boolean).length;
  //     console.log(`📊 선택된 항목 (표시 중): ${visibleSelected}/200`);
  //     return visibleSelected;
  //   }
  // }, [selectedMap, fields.length]);

  // const allSelected = selectedCount === fields.length && fields.length > 0;
  // const someSelected = selectedCount > 0 && !allSelected;
  const allSelected = fields.length > 0 && selectedSet.size === fields.length;

  const someSelected = selectedSet.size > 0 && selectedSet.size < fields.length;

  // const handleRowSelect = useCallback((index: number, checked: boolean) => {
  //   setSelectedSet((prev) => {
  //     const next = new Set(prev);
  //     if (checked) next.add(index);
  //     else next.delete(index);
  //     return next;
  //   });
  // }, []);

  // 학생 체크
  const { mutate: getStudentRemoveCheck } = useGetStudentRemoveCheck();
  // 학생 삭제
  const { mutate: deleteStudent } = useDeleteStudent();
  // 테이블 내용 엑셀 다운로드
  const { mutate: excelDownload } = useExcelDownload({
    apiName: 'getStudentExcelApi',
    depth: 2,
    name: '학생_등록_및_현황',
    format: 'xlsx',
  });
  // 학생 등록
  const { mutate: postStudent } = usePostStudentSafe();
  const { filterParams: postFilterParams } = useFilterParams(
    defaultPostStudentApiForm,
  );
  // 학생 정보 수정
  const { mutate: patchStudent } = usePatchStudentSafe();
  const { filterParams: patchFilterParams } = useFilterParams(
    defaultPatchStudentApiForm,
  );
  // 학생 전출/취소
  const { mutate: patchStudentTransfer } = usePatchStudentTransfer();

  useEffect(() => {
    if (!getStudent) return;

    setValue(
      'students',
      getStudent.map((s) => ({
        ...s,
        studentOid: s.oid,
        selected: false,
        newRow: false,
        modify: false,
      })),
    );

    // 초기 상태도 함께 초기화
    setBasicTab1Boolean(false);
    setBasicTab1(null);

    // 🚀 새 데이터 로드 시 visibleCount 초기화
    setVisibleCount(10000);
  }, [getStudent]);

  const [sortStates, setSortStates] = useState({
    sort1: null,
    sort2: null,
    sort3: null,
    sort4: null,
  });
  // 🚀 성능 최적화: 대용량 데이터에서는 정렬 최소화
  const sortedData = useMemo(() => {
    const fieldsWithIndex = fields.map((f, idx) => ({ f, originalIndex: idx }));
    if (!fields.length) return [];

    // 데이터 크기와 무관하게 정렬 토글이 항상 동작하도록 정렬을 적용
    return fieldsWithIndex.sort((a, b) => {
      if (sortStates.sort1) {
        const n1 = a.f.name ?? '';
        const n2 = b.f.name ?? '';
        return sortStates.sort1 === 'up'
          ? n1.localeCompare(n2)
          : n2.localeCompare(n1);
      }
      if (sortStates.sort2) {
        const n1 = a.f.gender ?? '';
        const n2 = b.f.gender ?? '';
        return sortStates.sort2 === 'up'
          ? n1.localeCompare(n2)
          : n2.localeCompare(n1);
      }
      if (sortStates.sort3) {
        const n1 = a.f.tocareYn ?? '';
        const n2 = b.f.tocareYn ?? '';
        return sortStates.sort3 === 'up'
          ? n1.localeCompare(n2)
          : n2.localeCompare(n1);
      }
      if (sortStates.sort4) {
        const n1 = a.f.specialYn ?? '';
        const n2 = b.f.specialYn ?? '';
        return sortStates.sort4 === 'up'
          ? n1.localeCompare(n2)
          : n2.localeCompare(n1);
      }
      return 0;
    });
  }, [fields, sortStates]);

  const buildSortedStudentsForPrint = useCallback(() => {
    const students = [...(getFormValues().students ?? [])];
    if (!students.length) return students;

    // 화면 정렬 기준과 동일하게 인쇄 데이터도 정렬
    if (sortStates.sort1) {
      students.sort((a, b) => {
        const n1 = a?.name ?? '';
        const n2 = b?.name ?? '';
        return sortStates.sort1 === 'up'
          ? String(n1).localeCompare(String(n2))
          : String(n2).localeCompare(String(n1));
      });
      return students;
    }
    if (sortStates.sort2) {
      students.sort((a, b) => {
        const n1 = a?.gender ?? '';
        const n2 = b?.gender ?? '';
        return sortStates.sort2 === 'up'
          ? String(n1).localeCompare(String(n2))
          : String(n2).localeCompare(String(n1));
      });
      return students;
    }
    if (sortStates.sort3) {
      students.sort((a, b) => {
        const n1 = a?.tocareYn ?? '';
        const n2 = b?.tocareYn ?? '';
        return sortStates.sort3 === 'up'
          ? String(n1).localeCompare(String(n2))
          : String(n2).localeCompare(String(n1));
      });
      return students;
    }
    if (sortStates.sort4) {
      students.sort((a, b) => {
        const n1 = a?.specialYn ?? '';
        const n2 = b?.specialYn ?? '';
        return sortStates.sort4 === 'up'
          ? String(n1).localeCompare(String(n2))
          : String(n2).localeCompare(String(n1));
      });
      return students;
    }
    return students;
  }, [getFormValues, sortStates]);

  const handlePrintClick = useCallback(() => {
    setPrintStudents(buildSortedStudentsForPrint());
    setTimeout(() => {
      runPrint();
    }, 0);
  }, [buildSortedStudentsForPrint, runPrint]);

  const toggleSort = (column: keyof typeof sortStates) => {
    setSortStates((prev) => {
      // 정렬 토글: 오름차순(up) -> 내림차순(down) -> 해제(null)
      const next =
        prev[column] === null
          ? 'up'
          : prev[column] === 'up'
            ? 'down'
            : null;
      return {
        sort1: null,
        sort2: null,
        sort3: null,
        sort4: null,
        [column]: next,
      };
    });
  };
  const getSortClass = (column: keyof typeof sortStates) => {
    const state = sortStates[column];
    return state ? `sort sort_${state}_red` : 'sort sort_down';
  };

  // const handleToggleAll = useCallback(() => {
  //   const newValue = !allSelected;
  //   const list = getFormValues().students;

  //   // list.forEach((_, i) => {
  //   //   setValue(`students.${i}.selected`, newValue, { shouldDirty: false });
  //   // });

  //   list.forEach((_, i) => {
  //     setValue(`students.${i}.selected`, newValue);
  //   });
  // }, [allSelected]);
  const handleToggleAll = () => {
    setSelectedSet(
      selectedSet.size === fields.length
        ? new Set()
        : new Set(fields.map((_, i) => i)),
    );
  };

  // 학생 삭제 처리
  const handleDelete = useCallback(() => {
    // const selected = getFormValues().students?.filter((s) => s.selected);
    const selected = getFormValues().students.filter((_, i) =>
      selectedSet.has(i),
    );
    if (!selected.length) {
      handleModal({
        isOpen: true,
        title: '학생 삭제',
        contents: '삭제할 학생을 선택해주세요.',
        type: 'alert',
      });
      return;
    }

    handleModal({
      isOpen: true,
      title: '확인',
      contents:
        '선택한 학생 명단을 삭제합니다.\n 증상, 처치 기록이 있는 학생은\n 삭제되지 않습니다.',
      type: 'select',
      callback: () => {
        // 전체 선택 항목
        const selectedOids = selected.map((s) => s);

        // 새로운 row 아닌 학생들만 따로 처리
        const existingStudents = selected
          .filter((s) => !s.newRow)
          .map((s) => s.oid);

        const notExistingStudents = selected
          .filter((s) => s.newRow)
          .map((s) => s.oid);

        if (existingStudents.length > 0) {
          getStudentRemoveCheck(existingStudents, {
            onSuccess: (res) => {
              if (String(res?.data?.code) === '0000' && res?.status === 200) {
                const removeOids: number[] = res?.data?.result?.oid ?? [];

                const filteredStudents =
                  removeOids.length > 0
                    ? existingStudents.filter(
                        (oid) => !removeOids.includes(Number(oid)),
                      )
                    : existingStudents;

                if (res?.data?.result?.isPossible === 'N') {
                  handleModal({
                    isOpen: true,
                    contents:
                      res?.data?.result?.message ??
                      '일지 기록이 있는 학생이 존재합니다.',
                    type: 'select',
                    depth: 2,
                    callback: () => {
                      if (filteredStudents.length > 0) {
                        deleteStudent(filteredStudents, {
                          onSuccess: (res) => {
                            if (
                              String(res?.data?.code) === '0000' &&
                              res?.status === 200
                            ) {
                              const removableOids = [
                                ...filteredStudents,
                                ...notExistingStudents,
                              ];

                              const remaining = getFormValues().students.filter(
                                (s) => !removableOids.includes(s.oid),
                              );
                              setValue('students', remaining, {
                                shouldDirty: false,
                              });

                              // ✅ count API 다시 호출하여 통계 업데이트
                              qc.invalidateQueries({
                                queryKey: ['getStudentCount'],
                              });

                              handleModal({
                                isOpen: true,
                                title: '학생 삭제',
                                contents: `삭제가 완료되었습니다.`,
                                type: 'alert',
                                depth: 3,
                              });
                            }

                            // 🔥 저장 후 상태 완전 초기화
                            const resetData = getFormValues().students.map(
                              (s) => ({
                                ...s,
                                modify: false,
                                selected: false,
                              }),
                            );
                            reset({ students: resetData });
                            setBasicTab1Boolean(false);
                            setBasicTab1(null);
                          },
                        });
                        return;
                      }
                      handleModal({
                        isOpen: true,
                        title: '학생 삭제',
                        contents: `삭제 가능한 학생이 없습니다.`,
                        type: 'alert',
                        depth: 3,
                      });
                    },
                  });
                } else {
                  deleteStudent(filteredStudents, {
                    onSuccess: (res) => {
                      if (
                        String(res?.data?.code) === '0000' &&
                        res?.status === 200
                      ) {
                        // ✅ 삭제 성공 시 students 상태에서 제거
                        const removableOids = [
                          ...filteredStudents,
                          ...notExistingStudents,
                        ];
                        const remaining = getFormValues()
                          .students.filter(
                            (s) => !removableOids.includes(s.oid),
                          )
                          .map((s) => ({ ...s, selected: false })); // 🔥 체크박스 초기화

                        setValue('students', remaining, {
                          shouldDirty: false,
                        });

                        // ✅ count API 다시 호출하여 통계 업데이트
                        qc.invalidateQueries({ queryKey: ['getStudentCount'] });

                        handleModal({
                          isOpen: true,
                          title: '학생 삭제',
                          contents: `삭제가 완료되었습니다.`,
                          type: 'alert',
                          depth: 3,
                        });

                        // 🔥 저장 후 상태 완전 초기화
                        const resetData = getFormValues().students.map((s) => ({
                          ...s,
                          modify: false,
                          selected: false,
                        }));
                        reset({ students: resetData });
                        setBasicTab1Boolean(false);
                        setBasicTab1(null);
                      }
                    },
                  });
                }
                setSelectedSet(new Set()); // 삭제 후 선택 초기화
                return;
              }
            },
          });
        } else if (existingStudents.length === 0) {
          const remaining = getFormValues()
            .students.filter((s) => !selectedOids.includes(s))
            .map((s) => ({ ...s, selected: false })); // 🔥 체크박스 초기화

          setValue('students', remaining, { shouldDirty: false });
          // 🔥 저장 후 상태 완전 초기화
          const resetData = getFormValues().students.map((s) => ({
            ...s,
            modify: false,
            selected: false,
          }));
          setSelectedSet(new Set()); // 삭제 후 선택 초기화
          reset({ students: resetData });
          setBasicTab1Boolean(false);
          setBasicTab1(null);
        }
        setSelectedSet(new Set()); // 삭제 후 선택 초기화
        // handleModal({
        //   isOpen: true,
        //   title: '학생 삭제',
        //   contents: `삭제가 완료되었습니다.`,
        //   type: 'alert',
        //   depth: 2,
        // });
        // 없을 땐 그냥 삭제
      },
    });
  }, [deleteStudent, getFormValues, handleModal, setValue]);

  // 저장하기
  const handleSave = useCallback(() => {
    const modified = getFormValues().students?.filter((s) => !!s.modify);
    if (modified.length === 0) {
      handleModal({
        isOpen: true,
        title: '학생 정보 저장',
        contents: '수정된 정보가 없습니다.',
        type: 'alert',
      });
      return;
    }

    // 🚀 대량 수정 시 자동 성능 최적화
    if (modified.length > 50 && visibleCount > 200) {
      // console.log(
      //   `⚡ 대량 수정 감지 (${modified.length}명) - 성능 모드 자동 활성화`,
      // );
      setVisibleCount(200);
    }

    const existingStudents = modified
      .filter((s) => !s.newRow)
      .map((s) =>
        patchFilterParams({
          ...s,
          className: s.class ?? '', // className 새로 추가 (class 값 복사)
          학생개인번호: s.stdidfyNo,
          stdidfyNo: s.stdidfyNo,
        }),
      );

    const newStudents = modified
      .filter((s) => s.newRow)
      .map((s) =>
        postFilterParams({
          ...s,
          className: s.class ?? '', // className 새로 추가 (class 값 복사)
          tocareYn: s.tocareYn === 'Y' ? true : false,
          specialYn: s.specialYn === 'Y' ? true : false,
        }),
      );

    handleModal({
      isOpen: true,
      title: '확인',
      contents: '저장하시겠습니까?',
      type: 'select',
      callback: () => {
        console.log('🚀 안전한 저장 시작');

        try {
          // 상태 초기화 함수 (안전한 방식)
          const completeReset = () => {
            try {
              const resetData = getFormValues().students.map((s) => ({
                ...s,
                modify: false,
                selected: false,
                newRow: false, // 저장 후에는 newRow도 초기화
              }));
              reset({ students: resetData });
              setBasicTab1Boolean(false);
              setBasicTab1(null);

              // 🚀 수정 완료 후 전체 보기 복원 (선택사항)
              if (sortedData && sortedData.length > visibleCount) {
                setTimeout(() => {
                  console.log('📋 수정 완료 - 전체 데이터 보기로 복원');
                  setVisibleCount(sortedData.length);
                }, 1000); // 1초 후 복원
              }

              console.log('✅ UI 상태 초기화 완료');
            } catch (error) {
              console.error('❌ UI 초기화 중 오류:', error);
            }
          };

          // 🚀 안전한 방법: 순차 처리
          if (existingStudents.length > 0) {
            console.log('🔄 학생 수정 시작:', existingStudents.length, '명');
            patchStudent(existingStudents, {
              onSuccess: (res) => {
                try {
                  if (
                    String(res?.data?.code) === '0000' &&
                    res?.status === 200
                  ) {
                    console.log('✅ 학생 수정 완료');

                    // 새 학생이 있으면 등록
                    if (newStudents.length > 0) {
                      console.log(
                        '🔄 새 학생 등록 시작:',
                        newStudents.length,
                        '명',
                      );
                      postStudent(
                        { list: newStudents, type: 'INSERT' },
                        {
                          onSuccess: (res) => {
                            try {
                              if (
                                String(res?.data?.code) === '0000' &&
                                res?.status === 200
                              ) {
                                console.log('✅ 새 학생 등록 완료');
                                completeReset();
                              }
                            } catch (error) {
                              console.error(
                                '❌ 새 학생 등록 후 처리 오류:',
                                error,
                              );
                            }
                          },
                          onError: (error) => {
                            console.error('❌ 새 학생 등록 실패:', error);
                            completeReset();
                          },
                        },
                      );
                    } else {
                      completeReset();
                    }
                  }
                } catch (error) {
                  console.error('❌ 학생 수정 후 처리 오류:', error);
                  completeReset();
                }
              },
              onError: (error) => {
                console.error('❌ 학생 수정 실패:', error);
                completeReset();
              },
            });
          } else if (newStudents.length > 0) {
            console.log('🔄 새 학생만 등록 시작:', newStudents.length, '명');
            postStudent(
              { list: newStudents, type: 'INSERT' },
              {
                onSuccess: (res) => {
                  try {
                    if (
                      String(res?.data?.code) === '0000' &&
                      res?.status === 200
                    ) {
                      console.log('✅ 새 학생 등록 완료');
                      completeReset();
                    }
                  } catch (error) {
                    console.error('❌ 새 학생 등록 후 처리 오류:', error);
                    completeReset();
                  }
                },
                onError: (error) => {
                  console.error('❌ 새 학생 등록 실패:', error);
                  completeReset();
                },
              },
            );
          } else {
            console.log('ℹ️ 저장할 데이터가 없음');
            completeReset();
          }
        } catch (error) {
          console.error('❌ 저장 과정에서 예외 발생:', error);
          // 예외 발생 시에도 UI 초기화
          try {
            const resetData = getFormValues().students.map((s) => ({
              ...s,
              modify: false,
              selected: false,
            }));
            reset({ students: resetData });
            setBasicTab1Boolean(false);
            setBasicTab1(null);
          } catch (resetError) {
            console.error('❌ 예외 처리 중 UI 초기화 실패:', resetError);
          }
        }
      },
    });
  }, [getFormValues, handleModal, patchStudent, postStudent, qc, setValue]);

  // 전출 / 전출 취소
  const handleTransferStudent = useCallback(
    (status: 'Y' | 'N') => {
      const students = getFormValues().students;

      // selectedSet 기반으로 선택된 학생 추출
      const selected = students.filter((_, i) => selectedSet.has(i));
      if (!selected.length) {
        handleModal({
          isOpen: true,
          title: '학생 전출/취소',
          contents: '전출/취소할 학생을 선택해주세요.',
          type: 'alert',
        });
        return;
      }

      const transferList = selected.map((s) => ({
        studentOid: s.oid,
        transferedYn: status,
      }));

      handleModal({
        isOpen: true,
        title: '확인',
        contents: `선택한 항목을\n ${status === 'Y' ? '전출' : '전출취소'}하시겠습니까?`,
        type: 'select',
        callback: () => {
          patchStudentTransfer(transferList, {
            onSuccess: (res) => {
              if (String(res?.data?.code) === '0000' && res?.status === 200) {
                // ✅ 전출 상태 업데이트 및 체크박스 초기화
                const updatedStudents = getFormValues().students.map((s) => {
                  if (selectedSet.has(students.indexOf(s))) {
                    return {
                      ...s,
                      transferedYn: status,
                    };
                  }
                  return s;
                });
                setSelectedSet(new Set()); // 전출 후 선택 초기화
                setValue('students', updatedStudents, { shouldDirty: false });
              }
            },
          });
        },
      });
    },
    [getFormValues, handleModal, patchStudentTransfer],
  );

  const handleAddStudent = () => {
    append({
      ...defaultGetStudentForm,
      newRow: true,
      selected: false,
      modify: false,
      schoolOid: Number(getValues().schoolOid),
      schoolSub: getValues().schoolSub,
      year: getValues().year,
    });

    setBasicTab1Boolean(true);

    console.log(
      '🚀 학생 추가 - 자동으로 새 항목이 추가되고 수정 모드로 전환됩니다.',
      listRef.current,
    );
    // requestAnimationFrame(() => {
    //   listRef.current?.scrollToRow({
    //     index: getFormValues().students.length - 1,
    //     align: 'end',
    //   });
    // });
    setTimeout(() => {
      listRef.current?.scrollToRow({
        index: fields.length,
        align: 'end',
      });
    });
  };

  // 테이블 데이터 엑셀 다운로드
  const handleDownloadExcel = () => {
    excelDownload(getValues());
  };

  const { data: getStudentCount } = useGetStudentCount(searchParams);

  // 학년/성별 통계 계산 (필드 변경 시만)
  const studentStats = useMemo(() => {
    const stats: Record<string, { M: number; F: number; ETC: number }> = {};

    getStudentCount?.forEach((s: GetStudentCountForm) => {
      const grade = s.grade || 'ETC';

      // ⭐ 학년 초기화 (M/F 모두 0 보장)
      if (!stats[grade]) {
        stats[grade] = { M: 0, F: 0, ETC: 0 };
      }

      // ⭐ cnt 누적 (없는 gender는 자동 0 유지)
      stats[grade][s.gender as 'M' | 'F' | 'ETC'] += s.cnt;
    });

    /** 전체 합계 */
    const total = Object.values(stats).reduce(
      (acc, cur) => ({
        M: acc.M + cur.M,
        F: acc.F + cur.F,
        ETC: acc.ETC + cur.ETC,
      }),
      { M: 0, F: 0, ETC: 0 },
    );

    /** 기본 화면용: 학년별 총원 */
    const simpleNodes = Object.entries(stats)
      .sort(([a], [b]) => Number(a) - Number(b))
      .map(([grade, { M, F, ETC }]) => (
        <>
          {grade}학년
          <span key={grade} className='me-8px'>
            {' '}
            {M + F + ETC}
          </span>
        </>
      ));

    /** Tooltip용: 학년별 남·여만 */
    const detailNodes = Object.entries(stats)
      .sort(([a], [b]) => Number(a) - Number(b))
      .map(([grade, { M, F }], idx, arr) => (
        <>
          {grade}학년 남<span className='me-4px'>{M}</span> 여{' '}
          <span className='me-4px'>{F}</span>
          {idx !== arr.length - 1 && ' / '}
        </>
      ));

    return { stats, total, simpleNodes, detailNodes };
  }, [getStudentCount]);

  const [batchRegisterModal, setBatchRegisterModal] = useState<boolean>(false);
  const [tocareRegisterModal, setTocareRegisterModal] =
    useState<boolean>(false);
  const [specialRegisterModal, setSpecialRegisterModal] =
    useState<boolean>(false);

  // 🚀 브라우저 렌더링 최적화: 전체 표시
  const [visibleCount, setVisibleCount] = useState(10000); // 전체 표시

  return (
    <>
      <Tooltip
        id='my-tooltip'
        place='top'
        opacity={1}
        noArrow={true}
        offset={8}
        className='tooltip_wrap2'
      >
        <div className='stu_count_tooltip'>
          <p>
            {studentStats.detailNodes}
            {' / 전체 남'}
            <span className='me-4px'>{studentStats.total.M}</span> 여{' '}
            <span className='me-4px'>{studentStats.total.F}</span>
          </p>
        </div>
      </Tooltip>
      {batchRegisterModal && (
        <BatchRegisterModal
          schoolSub={getValues()?.schoolSub}
          isOpen={batchRegisterModal}
          onClose={() => setBatchRegisterModal(false)}
        />
      )}
      {tocareRegisterModal && (
        <TocareSpecialRegisterModal
          mode={'tocare'}
          isOpen={tocareRegisterModal}
          onClose={() => setTocareRegisterModal(false)}
        />
      )}
      {specialRegisterModal && (
        <TocareSpecialRegisterModal
          mode={'special'}
          isOpen={specialRegisterModal}
          onClose={() => setSpecialRegisterModal(false)}
        />
      )}
      <div className='flex_row_between mb-15px'>
        <h3 className='title'>
          학생/요보호자 등록 목록
          <div className='stu_count' data-tooltip-id='my-tooltip'>
            {studentStats?.simpleNodes?.map((node, idx) => (
              <p className='simple' key={idx}>
                {node}명
              </p>
            ))}

            <p className='total'>
              전체{' '}
              <span className='me-4px'>
                {studentStats.total.M + studentStats.total.F}
              </span>
              명
            </p>
          </div>
        </h3>
        <div className='flex_row g-6px'>
          <TotalBtn
            btnText='일괄 등록'
            className='line h-36px'
            onClick={() => setBatchRegisterModal(true)}
          />
          <TotalBtn
            btnText='개별 등록'
            className='line h-36px'
            onClick={handleAddStudent}
          />
          <TotalBtn
            btnText='요보호 등록'
            className='line h-36px'
            onClick={() => setTocareRegisterModal(true)}
          />
          <TotalBtn
            btnText='특수반 등록'
            className='line h-36px'
            onClick={() => setSpecialRegisterModal(true)}
          />
        </div>
      </div>
      <div
        className='my_table_wrap setting_table mb-25px'
        style={{ maxHeight: '680px', overflowY: 'hidden' }}
      >
        <div className='student-guardian-print'>
          <table className='my_table basic_table pd-0'>
            <colgroup>
              <col style={{ width: '40px' }} />
              <col style={{ width: '50px' }} />
              <col style={{ width: '120px' }} />
              <col style={{ width: '70px' }} />
              <col style={{ width: '140px' }} />
              <col style={{ width: '70px' }} />
              <col style={{ width: '180px' }} />
              <col style={{ width: '95px' }} />
              <col style={{ width: '65px' }} />
              <col style={{ width: '65px' }} />
              <col />
              <col />
            </colgroup>
            <thead>
              <tr>
                <th>
                  <input
                    type='checkbox'
                    className='my_checkbox'
                    checked={allSelected}
                    ref={(el) => {
                      if (el) el.indeterminate = !allSelected && someSelected; // 일부 선택 상태 표시
                    }}
                    onChange={handleToggleAll}
                  />
                </th>
                <th>No.</th>
                <th>
                  {getValues()?.schoolSub === 'K' ? '유아' : '학생'}개인번호
                </th>
                <th>학년</th>
                <th>반</th>
                <th>번호</th>
                <th
                  className={getSortClass('sort1')}
                  onClick={() => toggleSort('sort1')}
                >
                  <span>이름</span>
                </th>
                <th
                  className={getSortClass('sort2')}
                  onClick={() => toggleSort('sort2')}
                >
                  <span>성별</span>
                </th>
                <th
                  className={getSortClass('sort3')}
                  onClick={() => toggleSort('sort3')}
                >
                  <span>요보호</span>
                </th>
                <th
                  className={getSortClass('sort4')}
                  onClick={() => toggleSort('sort4')}
                >
                  <span>특수반</span>
                </th>
                <th>건강상태</th>
                <th>주의사항</th>
              </tr>
            </thead>
            {/* <tbody>
              {(() => {
                if (!sortedData?.length) {
                  return <EmptyTr colSpan={12} />;
                }

                // 🚀 무한 스크롤로 렌더링 최적화
                const visibleData = sortedData.slice(0, visibleCount);

                return visibleData.map(({ f, originalIndex }) => (
                  <StudentRow
                    key={f.id}
                    index={originalIndex}
                    control={control}
                    transferedYn={f.transferedYn}
                    newRow={Boolean(f.newRow)}
                    register={register}
                    setValue={setValue}
                    getValues={getValues}
                    markModify={handleMarkModify}
                  />
                ));
              })()}
            </tbody> */}
            <tbody>
              {!sortedData?.length ? (
                <EmptyTr colSpan={12} />
              ) : (
                <tr>
                  <td colSpan={12} style={{ padding: 0 }}>
                    <VirtualListAny
                      listRef={listRef}
                      style={{
                        maxHeight: 630,
                        minHeight: 160,
                        width: '100%',
                      }}
                      rowCount={sortedData.length}
                      rowHeight={() => 45}
                      rowComponent={RowRenderer}
                      rowProps={{
                        rows: sortedData,
                        control,
                        register,
                        setValue,
                        getValues,
                        markModify: markModifyRef.current,
                        selectedSet: selectedSet,
                        setSelectedSet: setSelectedSet,
                      }}
                    />
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div
        ref={printRef}
        className='print-area student-guardian-print'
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
            학생/요보호자 등록 목록
          </h3>
          <div
            style={{
              fontSize: '10px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <div>
              {Object.entries(studentStats?.stats ?? {})
                .sort(([a], [b]) => Number(a) - Number(b))
                .map(([grade, count], idx) => (
                  <span key={`print-grade-${grade}`}>
                    {idx > 0 ? ' / ' : ''}
                    {grade}학년 {count.M + count.F + count.ETC}명
                  </span>
                ))}
            </div>
            <div style={{ whiteSpace: 'nowrap' }}>
              전체{' '}
              {studentStats.total.M +
                studentStats.total.F +
                studentStats.total.ETC}
              명
            </div>
          </div>
        </div>

        <table className='my_table basic_table pd-0'>
          <colgroup>
            <col style={{ width: '50px' }} />
            <col style={{ width: '120px' }} />
            <col style={{ width: '70px' }} />
            <col style={{ width: '140px' }} />
            <col style={{ width: '70px' }} />
            <col style={{ width: '180px' }} />
            <col style={{ width: '95px' }} />
            <col style={{ width: '65px' }} />
            <col style={{ width: '65px' }} />
            <col />
            <col />
          </colgroup>
          <thead>
            <tr>
              <th>No.</th>
              <th>
                {getValues()?.schoolSub === 'K' ? '유아' : '학생'}개인번호
              </th>
              <th>학년</th>
              <th>반</th>
              <th>번호</th>
              <th>이름</th>
              <th>성별</th>
              <th>요보호</th>
              <th>특수반</th>
              <th>건강상태</th>
              <th>주의사항</th>
            </tr>
          </thead>
          <tbody>
            {printStudents.length === 0 ? (
              <EmptyTr colSpan={11} />
            ) : (
              printStudents.map((s, i) => (
                <tr key={`${s?.studentOid ?? 'print'}-${i}`}>
                  <td>{i + 1}</td>
                  <td>{s?.stdidfyNo ?? ''}</td>
                  <td>{s?.grade ?? ''}</td>
                  <td>{s?.class ?? ''}</td>
                  <td>{s?.stdNo ?? ''}</td>
                  <td>{s?.name ?? ''}</td>
                  <td>
                    {s?.gender === 'M'
                      ? '남성'
                      : s?.gender === 'F'
                        ? '여성'
                        : ''}
                  </td>
                  <td>{s?.tocareYn === 'Y' ? 'Y' : ''}</td>
                  <td>{s?.specialYn === 'Y' ? 'Y' : ''}</td>
                  <td>{s?.healthMemo ?? ''}</td>
                  <td>{s?.caution ?? ''}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className='flex_row_between'>
        <div className='flex_row g-8px'>
          <TotalBtn
            btnText='선택 삭제'
            className='line w-92px h-46px'
            onClick={handleDelete}
          />
          <TotalBtn
            btnText='전출'
            className='color1 w-92px h-46px'
            onClick={() => handleTransferStudent('Y')}
          />
          <TotalBtn
            btnText='전출 취소'
            className='line w-92px h-46px'
            onClick={() => handleTransferStudent('N')}
          />
        </div>
        <div className='flex_row g-8px'>
          <TotalBtn
            btnText='엑셀 다운로드'
            className='excel w-123px h-46px'
            onClick={handleDownloadExcel}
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
    </>
  );
};

export default List;

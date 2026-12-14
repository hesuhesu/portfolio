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
import { usePatchStudentOptimized } from '../../../../hooks/student/usePatchStudentOptimized';
import { usePatchStudentTransfer } from '../../../../hooks/student/usePatchStudentTransfer';
import { usePostStudent } from '../../../../hooks/student/usePostStudent';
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

const genderOptions = [
  { label: '남성', value: 'M' },
  { label: '여성', value: 'F' },
  // { label: '기타', value: 'E' },
];

interface StudentRowProps {
  index: number;
  control: Control<any>;
  transferedYn: string;
  newRow: boolean;
  register: UseFormRegister<any>;
  setValue: UseFormSetValue<any>;
  getValues: any;
}

const StudentRow: React.FC<StudentRowProps> = React.memo(
  ({ index, control, transferedYn, newRow, register, setValue, getValues }) => {
    const genderSelectStyles = useMemo(
      () => ({
        menuList: (provided: any) => ({
          ...provided,
          overflowY: 'auto',
        }),
      }),
      [],
    );

    const markModify = () => {
      if (!getValues(`students.${index}.modify`)) {
        setValue(`students.${index}.modify`, true, { shouldDirty: false });
      }
    };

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
            {...register(`students.${index}.selected`, {
              onChange: () => markModify(),
            })}
          />
        </td>
        <td>{`${index + 1}${transferedYn === 'Y' ? '\n(전출)' : ''}`}</td>
        <td>
          <input
            {...register(`students.${index}.stdidfyNo`, {
              onChange: () => markModify(),
            })}
            className='my_input w-100 h-34px'
            disabled={transferedYn === 'Y'}
          />
        </td>
        <td>
          <input
            {...register(`students.${index}.grade`, {
              onChange: () => markModify(),
            })}
            className='my_input w-100 h-34px'
            disabled={transferedYn === 'Y'}
          />
        </td>
        <td>
          <input
            {...register(`students.${index}.class`, {
              onChange: () => markModify(),
            })}
            className='my_input w-100 h-34px'
            disabled={transferedYn === 'Y'}
          />
        </td>
        <td>
          <input
            {...register(`students.${index}.stdNo`, {
              onChange: () => markModify(),
            })}
            className='my_input w-100 h-34px'
            disabled={transferedYn === 'Y'}
          />
        </td>
        <td>
          <input
            {...register(`students.${index}.name`, {
              onChange: () => markModify(),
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
          <Controller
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
                  markModify();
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
          />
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
                  markModify();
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
                  markModify();
                }}
              />
            )}
          />
        </td>
        <td>
          <input
            {...register(`students.${index}.healthMemo`, {
              onChange: () => markModify(),
            })}
            className='my_input w-100 h-34px'
            disabled={transferedYn === 'Y'}
          />
        </td>
        <td>
          <input
            {...register(`students.${index}.caution`, {
              onChange: () => markModify(),
            })}
            className='my_input w-100 h-34px'
            disabled={transferedYn === 'Y'}
          />
        </td>
      </tr>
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

  const { printRef, handlePrint } = usePrint();

  const { getValues } = useFormContext<GetStudentApiForm>();

  const {
    control,
    register,
    watch,
    setValue,
    getValues: getFormValues,
    formState: { isDirty },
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

  const updated = useWatch({ control: control, name: 'students' });

  useEffect(() => {
    return () => {
      qc.removeQueries({ queryKey: ['getStudent'] });
      setBasicTab1Boolean(false);
      setBasicTab1(null);
    };
  }, []);

  useEffect(() => {
    if (!isDirty) return;
    setBasicTab1(updated);
    setBasicTab1Boolean(true);
  }, [updated]);

  const selectedNames = fields.map((_, i) => `students.${i}.selected` as const);

  const selectedMap = watch(selectedNames);

  const selectedCount = useMemo(
    () => selectedMap.filter(Boolean).length,
    [selectedMap],
  );
  const allSelected = selectedCount === fields.length && fields.length > 0;
  const someSelected = selectedCount > 0 && !allSelected;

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
  const { mutate: postStudent } = usePostStudent();
  const { filterParams: postFilterParams } = useFilterParams(
    defaultPostStudentApiForm,
  );
  // 학생 정보 수정
  const { mutate: patchStudent } = usePatchStudentOptimized();
  const { filterParams: patchFilterParams } = useFilterParams(
    defaultPatchStudentApiForm,
  );
  // 학생 전출/취소
  const { mutate: patchStudentTransfer } = usePatchStudentTransfer();

  useEffect(() => {
    if (!getStudent) return;

    reset({
      students: getStudent.map((s) => ({
        ...s,
        studentOid: s.oid,
        selected: false,
        newRow: false,
        modify: false,
      })),
    });

    // 초기 상태도 함께 초기화
    setBasicTab1Boolean(false);
    setBasicTab1(null);
  }, [getStudent, reset]);

  const [sortStates, setSortStates] = useState({
    sort1: null,
    sort2: null,
    sort3: null,
    sort4: null,
  });
  const sortedData = useMemo(() => {
    return fields
      .map((f, idx) => ({ f, originalIndex: idx }))
      .sort((a, b) => {
        if (sortStates.sort1) {
          const n1 = a.f.name ?? '';
          const n2 = b.f.name ?? '';
          return sortStates.sort1 === 'down'
            ? n1.localeCompare(n2)
            : n2.localeCompare(n1);
        }
        if (sortStates.sort2) {
          const n1 = a.f.gender ?? '';
          const n2 = b.f.gender ?? '';
          return sortStates.sort2 === 'down'
            ? n1.localeCompare(n2)
            : n2.localeCompare(n1);
        }
        if (sortStates.sort3) {
          const n1 = a.f.tocareYn ?? '';
          const n2 = b.f.tocareYn ?? '';
          return sortStates.sort3 === 'down'
            ? n1.localeCompare(n2)
            : n2.localeCompare(n1);
        }
        if (sortStates.sort4) {
          const n1 = a.f.specialYn ?? '';
          const n2 = b.f.specialYn ?? '';
          return sortStates.sort4 === 'down'
            ? n1.localeCompare(n2)
            : n2.localeCompare(n1);
        }
        return 0; // 다른 정렬도 같은 방식
      });
  }, [fields, sortStates]);
  const toggleSort = (column: keyof typeof sortStates) => {
    setSortStates((prev) => {
      const next = prev[column] === 'down' ? 'up' : 'down';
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

  const handleToggleAll = useCallback(() => {
    const newValue = !allSelected;
    const list = getFormValues().students;

    list.forEach((_, i) => {
      setValue(`students.${i}.selected`, newValue, { shouldDirty: false });
    });
  }, [allSelected]);

  // 학생 삭제 처리
  const handleDelete = useCallback(() => {
    const selected = getFormValues().students?.filter((s) => s.selected);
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
          reset({ students: resetData });
          setBasicTab1Boolean(false);
          setBasicTab1(null);
        }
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
        if (existingStudents.length > 0) {
          patchStudent(existingStudents, {
            onSuccess: (res) => {
              if (String(res?.data?.code) === '0000' && res?.status === 200) {
                if (newStudents.length > 0) {
                  postStudent(
                    { list: newStudents, type: 'INSERT' },
                    {
                      onSuccess: (res) => {
                        if (
                          String(res?.data?.code) === '0000' &&
                          res?.status === 200
                        ) {
                          qc.invalidateQueries({ queryKey: ['getStudent'] });
                          qc.invalidateQueries({
                            queryKey: ['getStudentCount'],
                          });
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
                        }
                      },
                    },
                  );
                }
                setValue(
                  'students',
                  getFormValues().students.map((s) => ({
                    ...s,
                    modify: false,
                  })),
                  { shouldDirty: false },
                );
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
          return;
        }

        if (newStudents.length) {
          postStudent(
            { list: newStudents, type: 'INSERT' },
            {
              onSuccess: (res) => {
                if (String(res?.data?.code) === '0000' && res?.status === 200) {
                  qc.invalidateQueries({ queryKey: ['getStudent'] });
                  qc.invalidateQueries({ queryKey: ['getStudentCount'] });
                  setValue(
                    'students',
                    getFormValues().students.map((s) => ({
                      ...s,
                      modify: false,
                    })),
                    { shouldDirty: false },
                  );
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
            },
          );
        }
      },
    });
  }, [getFormValues, handleModal, patchStudent, postStudent, qc, setValue]);

  // 전출 / 전출 취소
  const handleTransferStudent = useCallback(
    (status: 'Y' | 'N') => {
      const selected = getFormValues().students?.filter((s) => s.selected);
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
                  if (s.selected) {
                    return {
                      ...s,
                      transferedYn: status,
                      selected: false, // 전출/전출취소 완료 후 체크박스 초기화
                    };
                  }
                  return s;
                });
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

    /** Tooltip용: 남/여 상세 */
    const detailNodes = Object.entries(stats)
      .sort(([a], [b]) => Number(a) - Number(b))
      .map(([grade, { M, F, ETC }], idx, arr) => (
        <>
          {grade}학년 남<span className='me-4px'>{M}&nbsp;</span>여
          <span className='me-4px'>{F}&nbsp;</span>기타
          <span className='me-4px'>{ETC}&nbsp;</span>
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
          <p>{studentStats.detailNodes}</p>
          <p>
            {' / 전체 남'}
            <span className='me-4px'>{studentStats.total.M}</span> 여{' '}
            <span className='me-4px'>{studentStats.total.F}</span> 기타{' '}
            <span className='me-4px'>{studentStats.total.ETC}</span>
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
      <div className='my_table_wrap setting_table mb-25px'>
        <div className='print-area' ref={printRef}>
          <table className='my_table basic_table pd-0'>
            <colgroup>
              <col style={{ width: '60px' }} />
              <col style={{ width: '60px' }} />
              <col style={{ width: '120px' }} />
              <col style={{ width: '70px' }} />
              <col style={{ width: '140px' }} />
              <col style={{ width: '70px' }} />
              <col style={{ width: '100px' }} />
              <col style={{ width: '100px' }} />
              <col style={{ width: '80px' }} />
              <col style={{ width: '80px' }} />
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
            <tbody>
              {sortedData?.length > 0 ? (
                sortedData.map(({ f, originalIndex }) => (
                  <StudentRow
                    key={f.id}
                    index={originalIndex} // register/Controller용
                    control={control}
                    transferedYn={f.transferedYn}
                    newRow={Boolean(f.newRow)}
                    register={register}
                    setValue={setValue}
                    getValues={getValues}
                  />
                ))
              ) : (
                <EmptyTr colSpan={12} />
              )}
            </tbody>
          </table>
        </div>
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
            onClick={handlePrint}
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

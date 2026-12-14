import {
  Control,
  Controller,
  useFieldArray,
  useForm,
  UseFormRegister,
  UseFormSetValue,
  useWatch,
} from 'react-hook-form';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import EmptyTr from '../../../../common/components/EmptyTr';
import {
  defaultPatchStudentApiForm,
  defaultPostStudentApiForm,
  GetStudentForm,
} from '../../../../interface/student';
import Select from 'react-select';
import React, { useCallback, useMemo, useEffect } from 'react';
import { useGetStudentRemoveCheck } from '../../../../hooks/student/useGetStudentRemoveCheck';
import { usePostStudent } from '../../../../hooks/student/usePostStudent';
import { useFilterParams } from '../../../../common/hooks/useFilterParams';
import { useModal } from '../../../../common/hooks/useModal';
import { useQueryClient } from '@tanstack/react-query';
import { isFebruaryNow } from '../../../../utils/dateUtils';

const genderOptions = [
  { label: '남성', value: 'M' },
  { label: '여성', value: 'F' },
  // { label: '기타', value: 'E' },
];
interface StudentRowProps {
  index: number;
  control: Control<any>;
  register: UseFormRegister<any>;
  setValue: UseFormSetValue<any>;
  mode?: 'CARE' | 'SPECIAL';
  isDuplicate?: boolean;
  duplicateMessage?: string;
}

const StudentRow: React.FC<StudentRowProps> = React.memo(
  ({
    index,
    control,
    register,
    setValue,
    mode,
    isDuplicate,
    duplicateMessage,
  }) => {
    const row = useWatch({
      control,
      name: `students.${index}`,
    });
    const genderSelectStyles = useMemo(
      () => ({
        menuList: (provided: any) => ({
          ...provided,
          overflowY: 'auto',
        }),
      }),
      [],
    );

    return (
      <>
        <tr
          key={row.id}
          className={`${row.transferedYn === 'Y' ? 'highlight' : ''} ${
            row.newRow ? 'yellow-bg' : ''
          } ${isDuplicate ? 'duplicate-row' : ''}`}
          style={isDuplicate ? { backgroundColor: '#ffebee' } : {}}
        >
          <td>{index + 1}</td>
          <td>
            <input
              {...register(`students.${index}.stdidfyNo`, {
                onChange: () => setValue(`students.${index}.modify`, true),
              })}
              className='my_input w-100 h-34px'
            />
          </td>
          <td>
            <input
              {...register(`students.${index}.grade`, {
                onChange: () => setValue(`students.${index}.modify`, true),
              })}
              className='my_input w-100 h-34px'
            />
          </td>
          <td>
            <input
              {...register(`students.${index}.class`, {
                onChange: () => setValue(`students.${index}.modify`, true),
              })}
              className='my_input w-100 h-34px'
            />
          </td>
          <td>
            <input
              {...register(`students.${index}.stdNo`, {
                onChange: () => setValue(`students.${index}.modify`, true),
              })}
              className='my_input w-100 h-34px'
            />
          </td>
          <td>
            <input
              {...register(`students.${index}.name`, {
                onChange: () => setValue(`students.${index}.modify`, true),
              })}
              className='my_input w-100 h-34px'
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
                  options={genderOptions}
                  value={
                    genderOptions
                      ? genderOptions.find((opt) => opt.value === field.value)
                      : null
                  }
                  onChange={(option) => {
                    field.onChange((option as any)?.value ?? '');
                    setValue(`students.${index}.modify`, true);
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
          {mode !== 'SPECIAL' && (
            <td>
              <Controller
                control={control}
                name={`students.${index}.tocareYn`}
                render={({ field: { value, onChange } }) => (
                  <input
                    type='checkbox'
                    className='my_checkbox'
                    checked={value === 'Y'}
                    onChange={(e) => {
                      onChange(e.target.checked ? 'Y' : 'N');
                      setValue(`students.${index}.modify`, true);
                    }}
                  />
                )}
              />
            </td>
          )}
          {mode !== 'CARE' && (
            <td>
              <Controller
                control={control}
                name={`students.${index}.specialYn`}
                render={({ field: { value, onChange } }) => (
                  <input
                    type='checkbox'
                    className='my_checkbox'
                    checked={value === 'Y'}
                    onChange={(e) => {
                      onChange(e.target.checked ? 'Y' : 'N');
                      setValue(`students.${index}.modify`, true);
                    }}
                  />
                )}
              />
            </td>
          )}
          <td>
            <input
              {...register(`students.${index}.healthMemo`, {
                onChange: () => setValue(`students.${index}.modify`, true),
              })}
              className='my_input w-100 h-34px'
            />
          </td>
          <td>
            <input
              {...register(`students.${index}.caution`, {
                onChange: () => setValue(`students.${index}.modify`, true),
              })}
              className='my_input w-100 h-34px'
            />
          </td>
        </tr>
        {isDuplicate && duplicateMessage && (
          <tr>
            <td
              colSpan={11}
              style={{
                backgroundColor: '#ffcdd2',
                color: '#d32f2f',
                fontWeight: 'bold',
                textAlign: 'center',
                padding: '8px',
              }}
            >
              ⚠️ {duplicateMessage}
            </td>
          </tr>
        )}
      </>
    );
  },
);

const ExcelListModal = ({
  data,
  type,
  onClose,
  mode,
}: {
  data: GetStudentForm[];
  type: 'INSERT' | 'UPDATE';
  onClose?: () => void;
  year?: string;
  mode?: 'CARE' | 'SPECIAL';
}) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();

  // 중복된 학년, 반, 번호 감지 함수
  const getDuplicateNumbers = useCallback((students: any[]) => {
    const numberMap = new Map<string, number[]>();

    students.forEach((student, index) => {
      const key = `${student.grade}-${student.class}-${student.stdNo}`;
      if (!numberMap.has(key)) {
        numberMap.set(key, []);
      }
      numberMap.get(key)!.push(index);
    });

    const duplicateIndices = new Set<number>();
    const duplicateMessages = new Map<string, string>();

    numberMap.forEach((indices, key) => {
      if (indices.length > 1) {
        const [grade, className, stdNo] = key.split('-');
        indices.forEach((index) => duplicateIndices.add(index));
        duplicateMessages.set(
          key,
          `${grade}학년 ${className}반 ${stdNo}번이 중복됩니다.`,
        );
      }
    });

    return { duplicateIndices, duplicateMessages };
  }, []);

  const {
    control,
    register,
    watch,
    setValue,
    getValues: getFormValues,
  } = useForm<{
    students: (GetStudentForm & {
      selected?: boolean;
      class?: string;
      newRow?: boolean;
      modify?: boolean;
    })[];
  }>({
    defaultValues: {
      students: data?.map((s) => ({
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

  const selectedNames = fields.map((_, i) => `students.${i}.selected` as const);
  const studentData = watch('students');

  // 학년, 반, 번호 필드들을 개별적으로 watch
  const gradeFields = fields.map((_, i) => `students.${i}.grade` as const);
  const classFields = fields.map((_, i) => `students.${i}.class` as const);
  const stdNoFields = fields.map((_, i) => `students.${i}.stdNo` as const);

  const gradeValues = watch(gradeFields);
  const classValues = watch(classFields);
  const stdNoValues = watch(stdNoFields);

  const selectedMap = watch(selectedNames);

  const selectedCount = useMemo(
    () => selectedMap.filter(Boolean).length,
    [selectedMap],
  );
  const allSelected = selectedCount === fields.length && fields.length > 0;
  const someSelected = selectedCount > 0 && !allSelected;

  // 실시간 중복 체크 (개별 필드 변경에도 반응)
  const { duplicateIndices, duplicateMessages } = useMemo(() => {
    // console.log('중복 체크 실행, studentData:', studentData);
    // console.log('개별 필드 값들:', { gradeValues, classValues, stdNoValues });
    const result = getDuplicateNumbers(studentData || []);
    // console.log('중복 체크 결과:', result);
    return result;
  }, [studentData, gradeValues, classValues, stdNoValues, getDuplicateNumbers]);

  // 초기 렌더링 시 중복 체크 확인
  useEffect(() => {
    if (studentData && studentData.length > 0) {
      const { duplicateIndices: initialDuplicates } =
        getDuplicateNumbers(studentData);
      if (initialDuplicates.size > 0) {
        // console.log('초기 데이터에서 중복 발견:', initialDuplicates);
      }
    }
  }, [studentData, getDuplicateNumbers]);

  // 학생 등록
  const { mutate: postStudent } = usePostStudent();

  const { filterParams: postFilterParams } = useFilterParams(
    defaultPostStudentApiForm,
  );

  // 저장하기
  const handleSave = useCallback(() => {
    const newStudents = getFormValues()
      .students?.filter((s) => s)
      .map((s) =>
        postFilterParams({
          ...s,
          className: s.class ?? '', // className 새로 추가 (class 값 복사)
          tocareYn:
            s.tocareYn === 'Y' ? true : s.tocareYn === 'N' ? false : null,
          specialYn:
            s.specialYn === 'Y' ? true : s.specialYn === 'N' ? false : null,
        }),
      );

    handleModal({
      isOpen: true,
      title: '확인',
      contents: (
        <p style={{ textAlign: 'center' }}>
          {isFebruaryNow() ? (
            <span>
              선택하신 학년도는 <strong>{data[0].year}년</strong>입니다.
            </span>
          ) : null}
          <br />
          저장 하시겠습니까?
        </p>
      ),
      type: 'select',
      depth: 2,
      callback: () => {
        if (newStudents.length) {
          postStudent(
            { type: type, mode: mode, list: newStudents },
            {
              onSuccess: (res) => {
                if (String(res?.data?.code) === '0000' && res?.status === 200) {
                  const batchResult = res?.data?.result as any;
                  qc.invalidateQueries({ queryKey: ['getStudent'] });
                  qc.invalidateQueries({ queryKey: ['getStudentCount'] });
                  resetModal(2);
                  resetModal(1);
                  setValue(
                    'students',
                    getFormValues().students.map((s) => ({
                      ...s,
                      modify: false,
                    })),
                    { shouldDirty: false },
                  );
                  onClose?.();
                  // 일괄(업로드) 저장 시: DB 중복은 스킵되고, 미등록 명단을 안내
                  if (type === 'UPDATE' && batchResult?.skippedCount > 0) {
                    const skippedList = batchResult?.skippedList ?? [];

                    handleModal({
                      isOpen: true,
                      type: 'alert',
                      title: '등록 완료',
                      depth: 2,
                      width: '320px',
                      contents: (
                        <div
                          style={{
                            textAlign: 'left',
                            color: '#222',
                            fontSize: 16,
                            lineHeight: '140%',
                            whiteSpace: 'normal',
                            paddingTop: 6,
                            paddingBottom: 6,
                          }}
                        >
                          <div style={{ fontWeight: 700 }}>
                            총 {batchResult?.total ?? 0}명 중{' '}
                            {batchResult?.registeredCount ?? 0}명 등록 완료되었습니다.
                          </div>
                          <div style={{ marginTop: 8 }}>
                            동명이인으로 인해 아래 명단은 등록되지 않았습니다.
                          </div>
                          <div style={{ marginTop: 4 }}>
                            해당 학생은 <span style={{ fontWeight: 700 }}>[개별등록]</span>{' '}
                            으로 입력해 주세요.
                          </div>

                          <div style={{ marginTop: 14, fontWeight: 700 }}>
                            미등록 명단
                          </div>

                          <div
                            style={{
                              marginTop: 8,
                              border: '1px solid #eee',
                              borderRadius: 10,
                              overflow: 'hidden',
                              marginBottom: 8,
                              background: '#fff',
                            }}
                          >
                            <div
                              style={{
                                maxHeight: 360, // 대략 10행 정도 높이
                                overflowY: 'auto',
                              }}
                            >
                              <table
                                style={{
                                  width: '100%',
                                  borderCollapse: 'collapse',
                                  fontSize: 14,
                                }}
                              >
                                <thead>
                                  <tr>
                                    <th
                                      style={{
                                        padding: '8px 6px',
                                        borderBottom: '1px solid #eee',
                                        background: '#f5f5f5',
                                        fontWeight: 700,
                                        textAlign: 'center',
                                        width: 60,
                                      }}
                                    >
                                      No.
                                    </th>
                                    <th
                                      style={{
                                        padding: '8px 6px',
                                        borderBottom: '1px solid #eee',
                                        background: '#f5f5f5',
                                        fontWeight: 700,
                                        textAlign: 'center',
                                      }}
                                    >
                                      학년
                                    </th>
                                    <th
                                      style={{
                                        padding: '8px 6px',
                                        borderBottom: '1px solid #eee',
                                        background: '#f5f5f5',
                                        fontWeight: 700,
                                        textAlign: 'center',
                                      }}
                                    >
                                      반
                                    </th>
                                    <th
                                      style={{
                                        padding: '8px 6px',
                                        borderBottom: '1px solid #eee',
                                        background: '#f5f5f5',
                                        fontWeight: 700,
                                        textAlign: 'center',
                                      }}
                                    >
                                      번호
                                    </th>
                                    <th
                                      style={{
                                        padding: '8px 6px',
                                        borderBottom: '1px solid #eee',
                                        background: '#f5f5f5',
                                        fontWeight: 700,
                                        textAlign: 'center',
                                      }}
                                    >
                                      이름
                                    </th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {skippedList.map((s: any, idx: number) => (
                                    <tr
                                      key={`${s.grade}-${s.className}-${s.stdNo}-${s.name}-${idx}`}
                                    >
                                      <td
                                        style={{
                                          padding: '8px 6px',
                                          borderBottom: '1px solid #f0f0f0',
                                          textAlign: 'center',
                                        }}
                                      >
                                        {idx + 1}
                                      </td>
                                      <td
                                        style={{
                                          padding: '8px 6px',
                                          borderBottom: '1px solid #f0f0f0',
                                          textAlign: 'center',
                                        }}
                                      >
                                        {s.grade}
                                      </td>
                                      <td
                                        style={{
                                          padding: '8px 6px',
                                          borderBottom: '1px solid #f0f0f0',
                                          textAlign: 'center',
                                        }}
                                      >
                                        {s.className}
                                      </td>
                                      <td
                                        style={{
                                          padding: '8px 6px',
                                          borderBottom: '1px solid #f0f0f0',
                                          textAlign: 'center',
                                        }}
                                      >
                                        {s.stdNo}
                                      </td>
                                      <td
                                        style={{
                                          padding: '8px 6px',
                                          borderBottom: '1px solid #f0f0f0',
                                          textAlign: 'center',
                                        }}
                                      >
                                        {s.name}
                                      </td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        </div>
                      ),
                    });
                  }
                  // handleModal({
                  //   isOpen: true,
                  //   title: '알림',
                  //   contents: '저장이 완료되었습니다.',
                  //   closeAction: () => {
                  //     qc.invalidateQueries({ queryKey: ['getStudent'] });
                  //     qc.invalidateQueries({ queryKey: ['getStudentCount'] });
                  //     resetModal(2);
                  //     resetModal(1);
                  //     setValue(
                  //       'students',
                  //       getFormValues().students.map((s) => ({
                  //         ...s,
                  //         modify: false,
                  //       })),
                  //       { shouldDirty: false },
                  //     );
                  //     onClose?.();
                  //   },
                  //   type: 'alert',
                  //   depth: 3,
                  // });
                  return;
                }
              },
            },
          );
        }
      },
    });
  }, [getFormValues, handleModal, postStudent, qc, setValue]);

  return (
    <>
      <div className='my_table_wrap setting_table mb-25px'>
        <div className='print-area'>
          <table className='my_table basic_table pd-0'>
            <colgroup>
              <col style={{ width: '60px' }} />
              <col style={{ width: '120px' }} />
              <col style={{ width: '70px' }} />
              <col style={{ width: '140px' }} />
              <col style={{ width: '70px' }} />
              <col style={{ width: '100px' }} />
              <col style={{ width: '100px' }} />
              {mode !== 'SPECIAL' && <col style={{ width: '80px' }} />}
              {mode !== 'CARE' && <col style={{ width: '80px' }} />}
              <col />
              <col />
            </colgroup>
            <thead>
              <tr>
                <th>No.</th>
                <th>개인번호</th>
                <th>학년</th>
                <th>반</th>
                <th>번호</th>
                <th>
                  <span>이름</span>
                </th>
                <th>
                  <span>성별</span>
                </th>
                {mode !== 'SPECIAL' && (
                  <th>
                    <span>요보호</span>
                  </th>
                )}
                {mode !== 'CARE' && (
                  <th>
                    <span>특수반</span>
                  </th>
                )}
                <th>건강상태</th>
                <th>주의사항</th>
              </tr>
            </thead>
            <tbody>
              {fields?.length > 0 ? (
                fields?.map((f, originalIndex) => {
                  const student = studentData?.[originalIndex];
                  const duplicateKey = `${student?.grade}-${student?.class}-${student?.stdNo}`;
                  const isDuplicate = duplicateIndices.has(originalIndex);
                  const duplicateMessage = duplicateMessages.get(duplicateKey);

                  // console.log(`Row ${originalIndex}:`, {
                  //   student,
                  //   duplicateKey,
                  //   isDuplicate,
                  //   duplicateMessage,
                  // });

                  return (
                    <StudentRow
                      key={f.oid}
                      index={originalIndex} // register/Controller용
                      control={control}
                      register={register}
                      setValue={setValue}
                      mode={mode}
                      isDuplicate={isDuplicate}
                      duplicateMessage={duplicateMessage}
                    />
                  );
                })
              ) : (
                <EmptyTr colSpan={11} />
              )}
            </tbody>
          </table>
        </div>
      </div>
      <div className='flex_row_between'>
        <div className='flex_row g-8px'>
          {duplicateIndices.size > 0 && (
            <div
              style={{ color: '#d32f2f', fontWeight: 'bold', fontSize: '14px' }}
            >
              ⚠️ 중복된 학년, 반, 번호가 있습니다. 수정 후 저장해주세요.
            </div>
          )}
        </div>
        <div className='flex_row g-8px'>
          <TotalBtn
            btnText='취소'
            className='line w-92px h-46px'
            onClick={() => {
              resetModal(1);
            }}
          />
          <TotalBtn
            btnText='저장하기'
            className='color1 w-100px h-46px'
            onClick={handleSave}
            disabled={duplicateIndices.size > 0}
          />
        </div>
      </div>
    </>
  );
};

export default ExcelListModal;

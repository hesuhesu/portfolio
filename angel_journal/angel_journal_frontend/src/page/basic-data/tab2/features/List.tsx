import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Control,
  Controller,
  FieldArrayWithId,
  useFieldArray,
  useForm,
  useFormContext,
  UseFormRegister,
  UseFormSetValue,
  useWatch,
} from 'react-hook-form';
import Select from 'react-select';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import EmptyTr from '../../../../common/components/EmptyTr';
import { useExcelDownload } from '../../../../common/hooks/useExcelDownload';
import { useModal } from '../../../../common/hooks/useModal';
import {
  defaultGetWorkerForm,
  GetWorkerApiForm,
  GetWorkerForm,
} from '../../../../interface/worker';
import BatchRegisterModal from '../mod/BatchRegisterModal';
import { useDeleteWorker } from '../../../../hooks/worker/useDeleteWorker';
import { useGetWorkerRemoveCheck } from '../../../../hooks/worker/useGetWorkerRemoveCheck';
import { usePatchWorker } from '../../../../hooks/worker/usePatchWorker';
import { usePostWorker } from '../../../../hooks/worker/usePostWorker';
import { useQueryClient } from '@tanstack/react-query';
import { usePrint } from '../../../../common/hooks/usePrint';
import { useSetAtom } from 'jotai';
import { basicTab2Boolean, basicTab2Data } from '../../../../common/state';
import CopyFromLastYearModal from '../mod/CopyFromLastYearModal';

const genderOptions = [
  { label: '남성', value: 'M' },
  { label: '여성', value: 'F' },
  // { label: '기타', value: 'E' },
];

const workerType = [
  { label: '교원', value: 'T' },
  { label: '직원', value: 'E' },
];

interface StudentRowProps {
  field: FieldArrayWithId<
    {
      workers: (GetWorkerForm & {
        selected?: boolean;
        class?: string;
        newRow: boolean;
      })[];
    },
    'workers',
    'id'
  >;
  index: number;
  control: Control<any>;
  register: UseFormRegister<any>;
  setValue: UseFormSetValue<any>;
}

const WorkerRow: React.FC<StudentRowProps> = ({
  field,
  index,
  control,
  register,
  setValue,
}) => {
  return (
    <tr key={field.id} className={field.newRow ? 'yellow-bg' : ''}>
      <td>
        <input
          type='checkbox'
          className='my_checkbox'
          {...register(`workers.${index}.selected`)}
        />
      </td>
      <td>{index + 1}</td>

      <td>
        <Controller
          name={`workers.${index}.category`}
          control={control}
          render={({ field }) => (
            <Select
              {...field}
              classNamePrefix='my_custom_select'
              className={`table_select`}
              isClearable={false}
              isSearchable={false}
              options={workerType}
              value={
                workerType
                  ? workerType.find((opt) => opt.value === field.value)
                  : null
              }
              onChange={(option) => {
                field.onChange((option as any)?.value ?? '');
                setValue(`workers.${index}.modify`, true);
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
              styles={{
                menuList: (provided) => ({
                  ...provided,
                  overflowY: 'auto',
                }),
              }}
              menuPlacement='auto' // 화면 공간에 따라 위/아래 자동 선택
              menuPosition='fixed' // 스크롤 영역에 영향을 받지 않도록 고정
            />
          )}
        />
      </td>
      <td>
        <input
          {...register(`workers.${index}.department`, {
            onChange: () => setValue(`workers.${index}.modify`, true),
          })}
          className='my_input w-100 h-34px'
        />
      </td>
      <td>
        <input
          {...register(`workers.${index}.name`, {
            onChange: () => setValue(`workers.${index}.modify`, true),
          })}
          className='my_input w-100 h-34px'
        />
      </td>
      <td>
        {/* <Controller
                      name={`workers.${index}.gender`}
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
          name={`workers.${index}.gender`}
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
                setValue(`workers.${index}.modify`, true);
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
              styles={{
                menuList: (provided) => ({
                  ...provided,
                  overflowY: 'auto',
                }),
              }}
              menuPlacement='auto' // 화면 공간에 따라 위/아래 자동 선택
              menuPosition='fixed' // 스크롤 영역에 영향을 받지 않도록 고정
            />
          )}
        />
      </td>
      <td>
        <Controller
          control={control}
          name={`workers.${index}.tocareYn`}
          render={({ field: { value, onChange } }) => (
            <input
              type='checkbox'
              className='my_checkbox'
              checked={value === 'Y'}
              onChange={(e) => {
                onChange(e.target.checked ? 'Y' : 'N');
                setValue(`workers.${index}.modify`, true);
              }}
            />
          )}
        />
      </td>
      <td>
        <input
          {...register(`workers.${index}.healthMemo`, {
            onChange: () => setValue(`workers.${index}.modify`, true),
          })}
          className='my_input w-100 h-34px'
        />
      </td>
      <td>
        <input
          {...register(`workers.${index}.caution`, {
            onChange: () => setValue(`workers.${index}.modify`, true),
          })}
          className='my_input w-100 h-34px'
        />
      </td>
    </tr>
  );
};

const List = ({ getWorker }: { getWorker: GetWorkerForm[] }) => {
  const qc = useQueryClient();

  const setBasicTab2 = useSetAtom(basicTab2Data);
  const setBasicTab2Boolean = useSetAtom(basicTab2Boolean);

  const { printRef, handlePrint: runPrint } = usePrint();
  const [printWorkers, setPrintWorkers] = useState<any[]>([]);
  const { handleModal } = useModal();

  const { getValues } = useFormContext<GetWorkerApiForm>();

  const [copyOpen, setCopyOpen] = useState<boolean>(false);

  const {
    control,
    register,
    watch,
    setValue,
    reset,
    getValues: getFormValues,
    formState: { isDirty },
  } = useForm<{
    workers: (GetWorkerForm & {
      selected?: boolean;
      class?: string;
      newRow: boolean;
      modify?: boolean;
    })[];
  }>({
    defaultValues: {
      workers: getWorker?.map((s) => ({
        ...s,
        workerOid: s.oid,
        className: s.className,
        selected: false, // 기본값 false
        newRow: false,
        modify: false,
      })),
    },
  });

  const { fields, append } = useFieldArray({
    control: control,
    name: 'workers',
  });

  const updated = useWatch({ control: control, name: 'workers' });

  useEffect(() => {
    return () => {
      qc.removeQueries({ queryKey: ['getWorker'] });
      setBasicTab2Boolean(false);
      setBasicTab2(null);
    };
  }, []);

  useEffect(() => {
    if (!isDirty) return;
    setBasicTab2(updated);
    setBasicTab2Boolean(true);
  }, [updated]);

  const selectedWorkers = watch('workers', []).filter((s) => s.selected);
  const allSelected =
    selectedWorkers.length === fields.length && fields.length > 0;
  const someSelected = selectedWorkers.length > 0 && !allSelected;

  // 교직원 체크
  const { mutate: getWorkerRemoveCheck } = useGetWorkerRemoveCheck();
  // 교직원 삭제
  const { mutate: deleteWorker } = useDeleteWorker();
  // 교직원 정보 수정
  const { mutate: patchWorker } = usePatchWorker();
  // 테이블 내용 엑셀 다운로드
  const { mutate: postWorker } = usePostWorker();

  const { mutate: excelDownload } = useExcelDownload({
    apiName: 'getWorkerExcelApi',
    depth: 2,
    name: '교직원 등록 및 현황',
    format: 'xlsx',
  });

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
          const n1 = a.f.category ?? '';
          const n2 = b.f.category ?? '';
          return sortStates.sort1 === 'up'
            ? n1.localeCompare(n2)
            : n2.localeCompare(n1);
        }
        if (sortStates.sort2) {
          const n1 = a.f.department ?? '';
          const n2 = b.f.department ?? '';
          return sortStates.sort2 === 'up'
            ? n1.localeCompare(n2)
            : n2.localeCompare(n1);
        }
        if (sortStates.sort3) {
          const n1 = a.f.name ?? '';
          const n2 = b.f.name ?? '';
          return sortStates.sort3 === 'up'
            ? n1.localeCompare(n2)
            : n2.localeCompare(n1);
        }
        if (sortStates.sort4) {
          const n1 = a.f.gender ?? '';
          const n2 = b.f.gender ?? '';
          return sortStates.sort4 === 'up'
            ? n1.localeCompare(n2)
            : n2.localeCompare(n1);
        }
        return 0; // 다른 정렬도 같은 방식
      });
  }, [fields, sortStates]);

  const buildSortedWorkersForPrint = useCallback(() => {
    const workers = [...(getFormValues().workers ?? [])];
    if (!workers.length) return workers;

    if (sortStates.sort1) {
      workers.sort((a, b) => {
        const n1 = a?.category ?? '';
        const n2 = b?.category ?? '';
        return sortStates.sort1 === 'up'
          ? String(n1).localeCompare(String(n2))
          : String(n2).localeCompare(String(n1));
      });
      return workers;
    }
    if (sortStates.sort2) {
      workers.sort((a, b) => {
        const n1 = a?.department ?? '';
        const n2 = b?.department ?? '';
        return sortStates.sort2 === 'up'
          ? String(n1).localeCompare(String(n2))
          : String(n2).localeCompare(String(n1));
      });
      return workers;
    }
    if (sortStates.sort3) {
      workers.sort((a, b) => {
        const n1 = a?.name ?? '';
        const n2 = b?.name ?? '';
        return sortStates.sort3 === 'up'
          ? String(n1).localeCompare(String(n2))
          : String(n2).localeCompare(String(n1));
      });
      return workers;
    }
    if (sortStates.sort4) {
      workers.sort((a, b) => {
        const n1 = a?.gender ?? '';
        const n2 = b?.gender ?? '';
        return sortStates.sort4 === 'up'
          ? String(n1).localeCompare(String(n2))
          : String(n2).localeCompare(String(n1));
      });
      return workers;
    }
    return workers;
  }, [getFormValues, sortStates]);

  const handlePrintClick = useCallback(() => {
    setPrintWorkers(buildSortedWorkersForPrint());
    setTimeout(() => {
      runPrint();
    }, 0);
  }, [buildSortedWorkersForPrint, runPrint]);
  const toggleSort = (column: keyof typeof sortStates) => {
    setSortStates((prev) => {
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

  const handleToggleAll = useCallback(() => {
    const newValue = !allSelected;
    fields.forEach((_, i) =>
      setValue(`workers.${i}.selected`, newValue, { shouldDirty: false }),
    );
  }, [allSelected, fields, setValue]);

  // 교직원 삭제 처리
  const handleDelete = useCallback(() => {
    const selected = getFormValues().workers?.filter((s) => s.selected);
    if (!selected.length) {
      handleModal({
        isOpen: true,
        title: '교직원 삭제',
        contents: '삭제할 교직원을 선택해주세요.',
        type: 'alert',
      });
      return;
    }

    handleModal({
      isOpen: true,
      title: '확인',
      contents:
        '선택한 교직원 명단을 삭제합니다.\n 증상, 처치 기록이 있는 교직원은\n 삭제되지 않습니다.',
      type: 'select',
      callback: () => {
        // 전체 선택 항목
        const selectedOids = selected.map((s) => s);

        // 새로운 row 아닌 교직원들만 따로 처리
        const existingWorkers = selected
          .filter((s) => !s.newRow)
          .map((s) => s.oid);

        const notExistingWorkers = selected
          .filter((s) => s.newRow)
          .map((s) => s.oid);

        if (existingWorkers.length > 0) {
          getWorkerRemoveCheck(existingWorkers, {
            onSuccess: (res) => {
              if (String(res?.data?.code) === '0000' && res?.status === 200) {
                const removeOids: number[] = res?.data?.result?.oid ?? [];

                const filteredWorkers =
                  removeOids.length > 0
                    ? existingWorkers.filter(
                        (oid) => !removeOids.includes(Number(oid)),
                      )
                    : existingWorkers;

                if (res?.data?.result?.isPossible === 'N') {
                  handleModal({
                    isOpen: true,
                    contents:
                      res?.data?.result?.message ??
                      '일지 기록이 있는 교직원이 존재합니다.',
                    type: 'select',
                    depth: 2,
                    callback: () => {
                      if (filteredWorkers.length > 0) {
                        deleteWorker(filteredWorkers, {
                          onSuccess: (res) => {
                            if (
                              String(res?.data?.code) === '0000' &&
                              res?.status === 200
                            ) {
                              const removableOids = [
                                ...filteredWorkers,
                                ...notExistingWorkers,
                              ];

                              const remaining = getFormValues().workers.filter(
                                (s) => !removableOids.includes(s.oid),
                              );
                              setValue('workers', remaining, {
                                shouldDirty: false,
                              });

                              // ✅ count API 다시 호출하여 통계 업데이트
                              qc.invalidateQueries({
                                queryKey: ['getWorkerCount'],
                              });

                              handleModal({
                                isOpen: true,
                                title: '교직원 삭제',
                                contents: `삭제가 완료되었습니다.`,
                                type: 'alert',
                                depth: 3,
                              });
                            }

                            // 🔥 저장 후 상태 완전 초기화
                            const resetData = getFormValues().workers.map(
                              (s) => ({
                                ...s,
                                modify: false,
                                selected: false,
                              }),
                            );
                            reset({ workers: resetData });
                            setBasicTab2Boolean(false);
                            setBasicTab2(null);
                          },
                        });
                        return;
                      }
                      handleModal({
                        isOpen: true,
                        title: '교직원 삭제',
                        contents: `삭제 가능한 교직원이 없습니다.`,
                        type: 'alert',
                        depth: 3,
                      });
                    },
                  });
                } else {
                  deleteWorker(filteredWorkers, {
                    onSuccess: (res) => {
                      if (
                        String(res?.data?.code) === '0000' &&
                        res?.status === 200
                      ) {
                        // ✅ 삭제 성공 시 workers 상태에서 제거
                        const removableOids = [
                          ...filteredWorkers,
                          ...notExistingWorkers,
                        ];
                        const remaining = getFormValues()
                          .workers.filter(
                            (s) => !removableOids.includes(s.oid),
                          )
                          .map((s) => ({ ...s, selected: false })); // 🔥 체크박스 초기화

                        setValue('workers', remaining, {
                          shouldDirty: false,
                        });

                        // ✅ count API 다시 호출하여 통계 업데이트
                        qc.invalidateQueries({ queryKey: ['getWorkerCount'] });

                        handleModal({
                          isOpen: true,
                          title: '교직원 삭제',
                          contents: `삭제가 완료되었습니다.`,
                          type: 'alert',
                          depth: 3,
                        });

                        // 🔥 저장 후 상태 완전 초기화
                        const resetData = getFormValues().workers.map((s) => ({
                          ...s,
                          modify: false,
                          selected: false,
                        }));
                        reset({ workers: resetData });
                        setBasicTab2Boolean(false);
                        setBasicTab2(null);
                      }
                    },
                  });
                }
                return;
              }
            },
          });
        } else if (existingWorkers.length === 0) {
          const remaining = getFormValues()
            .workers.filter((s) => !selectedOids.includes(s))
            .map((s) => ({ ...s, selected: false })); // 🔥 체크박스 초기화

          setValue('workers', remaining, { shouldDirty: false });
          // 🔥 저장 후 상태 완전 초기화
          const resetData = getFormValues().workers.map((s) => ({
            ...s,
            modify: false,
            selected: false,
          }));
          reset({ workers: resetData });
          setBasicTab2Boolean(false);
          setBasicTab2(null);
        }
        // 없을 땐 그냥 삭제
      },
    });
  }, [deleteWorker, getWorkerRemoveCheck, getFormValues, handleModal, setValue, qc, reset, setBasicTab2Boolean, setBasicTab2]);

  // 저장하기
  const handleSave = useCallback(() => {
    const modified = getFormValues().workers?.filter((s) => s.modify);
    if (!modified.length) {
      handleModal({
        isOpen: true,
        title: '교직원 정보 저장',
        contents: '수정된 정보가 없습니다.',
        type: 'alert',
      });
      return;
    }

    const existingWorkers = modified
      .filter((s) => !s.newRow)
      .map((s) => ({
        ...s,
        className: s.department ?? '', // className 새로 추가 (class 값 복사)
        department: s.department ?? '',
        class: s.department ?? '',
        healthMemo: s.healthMemo ?? '',
      }));

    const newWorkers = modified
      .filter((s) => s.newRow)
      .map((s) => ({
        ...s,
        className: s.department ?? '', // className 새로 추가 (class 값 복사)
        department: s.department ?? '',
        class: s.department ?? '',
        tocareYn: s.tocareYn === 'Y' ? true : false,
        idfyNo: s.idfyNo || null,
        healthMemo: s.healthMemo ?? '',
      }));

    handleModal({
      isOpen: true,
      title: '확인',
      contents: '저장하시겠습니까?',
      type: 'select',
      callback: () => {
        if (existingWorkers.length > 0) {
          patchWorker(existingWorkers, {
            onSuccess: (res) => {
              if (String(res?.data?.code) === '0000' && res?.status === 200) {
                if (newWorkers.length > 0) {
                  postWorker(
                    { list: newWorkers },
                    {
                      onSuccess: (res) => {
                        if (
                          String(res?.data?.code) === '0000' &&
                          res?.status === 200
                        ) {
                          qc.invalidateQueries({ queryKey: ['getWorker'] });
                          setBasicTab2Boolean(false);
                          setBasicTab2(null);
                        }
                      },
                    },
                  );
                }
                const resetData = getFormValues().workers.map((s) => ({
                  ...s,
                  modify: false,
                }));
                // 🚀 폼 완전 리셋으로 isDirty 상태도 초기화
                reset({ workers: resetData });
                // 🚀 저장 완료 후 상태 초기화
                setBasicTab2Boolean(false);
                setBasicTab2(null);
              }
            },
          });
        }

        if (newWorkers.length) {
          postWorker(
            { list: newWorkers },
            {
              onSuccess: (res) => {
                if (String(res?.data?.code) === '0000' && res?.status === 200) {
                  qc.invalidateQueries({ queryKey: ['getWorker'] });
                  const resetData = getFormValues().workers.map((s) => ({
                    ...s,
                    modify: false,
                  }));
                  // 🚀 폼 완전 리셋으로 isDirty 상태도 초기화
                  reset({ workers: resetData });
                  // 🚀 저장 완료 후 상태 초기화
                  setBasicTab2Boolean(false);
                  setBasicTab2(null);
                }
              },
            },
          );
        }
        setBasicTab2Boolean(false);
        setBasicTab2(null);
      },
    });
  }, [getFormValues, handleModal, patchWorker, postWorker, qc]);

  const handleAddWorker = () => {
    append({
      ...defaultGetWorkerForm,
      newRow: true,
      selected: false,
      schoolOid: Number(getValues().schoolOid),
      year: getValues().year,
    });

    setBasicTab2Boolean(true);
  };

  // 테이블 데이터 엑셀 다운로드
  const handleDownloadExcel = () => {
    excelDownload(getValues());
  };

  const [batchRegisterModal, setBatchRegisterModal] = useState<boolean>(false);

  return (
    <>
      {copyOpen && (
        <CopyFromLastYearModal
          isOpen={copyOpen}
          onClose={() => setCopyOpen(false)}
          schoolOid={Number(getValues().schoolOid)}
          year={String(getValues().year)}
        />
      )}
      {batchRegisterModal && (
        <BatchRegisterModal
          isOpen={batchRegisterModal}
          onClose={() => setBatchRegisterModal(false)}
        />
      )}
      <section className='page_contents_wrap'>
        <div className='flex_row_between mb-15px'>
          <h3 className='title'>
            교직원 목록
            <div className='result_count'>
              <span className='point'>{fields.length}</span>명
            </div>
          </h3>
          <div className='flex_row g-6px'>
            <TotalBtn
              btnText='작년명단 복사'
              className='line h-36px'
              onClick={() => setCopyOpen(true)}
            />
            <TotalBtn
              btnText='일괄 등록'
              className='line h-36px'
              onClick={() => setBatchRegisterModal(true)}
            />
            <TotalBtn
              btnText='개별 인원 추가'
              className='line h-36px'
              onClick={handleAddWorker}
            />
          </div>
        </div>
        <div className='my_table_wrap setting_table mb-25px'>
          <div className='worker-print'>
            <table className='my_table basic_table pd-0'>
              <colgroup>
                <col style={{ width: '40px' }} />
                <col style={{ width: '50px' }} />
                <col style={{ width: '120px' }} />
                <col style={{ width: '180px' }} />
                <col style={{ width: '180px' }} />
                <col style={{ width: '100px' }} />
                <col style={{ width: '70px' }} />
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
                  <th
                    className={getSortClass('sort1')}
                    onClick={() => toggleSort('sort1')}
                  >
                    <span>교원/직원</span>
                  </th>
                  <th
                    className={getSortClass('sort2')}
                    onClick={() => toggleSort('sort2')}
                  >
                    <span>학년-반</span>
                  </th>
                  <th
                    className={getSortClass('sort3')}
                    onClick={() => toggleSort('sort3')}
                  >
                    <span>이름</span>
                  </th>
                  <th
                    className={getSortClass('sort4')}
                    onClick={() => toggleSort('sort4')}
                  >
                    <span>성별</span>
                  </th>
                  <th>요보호</th>
                  <th>건강상태</th>
                  <th>주의사항</th>
                </tr>
              </thead>
              <tbody>
                {sortedData?.length > 0 ? (
                  sortedData.map(({ f, originalIndex }) => (
                    <WorkerRow
                      key={f.id}
                      field={f}
                      index={originalIndex} // register/Controller용
                      control={control}
                      register={register}
                      setValue={setValue}
                    />
                  ))
                ) : (
                  <EmptyTr colSpan={9} />
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div
          ref={printRef}
          className='print-area worker-print'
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
              교직원 목록
            </h3>
            <div style={{ fontSize: '10px', textAlign: 'right' }}>
              전체 {printWorkers.length}명
            </div>
          </div>
          <table className='my_table basic_table pd-0'>
            <colgroup>
              <col style={{ width: '50px' }} />
              <col style={{ width: '120px' }} />
              <col style={{ width: '180px' }} />
              <col style={{ width: '180px' }} />
              <col style={{ width: '100px' }} />
              <col style={{ width: '70px' }} />
              <col />
              <col />
            </colgroup>
            <thead>
              <tr>
                <th>No.</th>
                <th>교원/직원</th>
                <th>학년-반</th>
                <th>이름</th>
                <th>성별</th>
                <th>요보호</th>
                <th>건강상태</th>
                <th>주의사항</th>
              </tr>
            </thead>
            <tbody>
              {printWorkers.length === 0 ? (
                <EmptyTr colSpan={8} />
              ) : (
                printWorkers.map((w, i) => (
                  <tr key={`${w?.workerOid ?? 'print'}-${i}`}>
                    <td>{i + 1}</td>
                    <td>{w?.category === 'T' ? '교원' : w?.category === 'E' ? '직원' : ''}</td>
                    <td>{w?.department ?? ''}</td>
                    <td>{w?.name ?? ''}</td>
                    <td>{w?.gender === 'M' ? '남성' : w?.gender === 'F' ? '여성' : ''}</td>
                    <td>{w?.tocareYn === 'Y' ? 'Y' : ''}</td>
                    <td>{w?.healthMemo ?? ''}</td>
                    <td>{w?.caution ?? ''}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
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
      </section>
    </>
  );
};

export default List;

import { useQueryClient } from '@tanstack/react-query';
import { useAtomValue } from 'jotai';
import { useCallback, useEffect } from 'react';
import { Controller, useFieldArray, useForm } from 'react-hook-form';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import SingleDatepicker from '../../../../common/components/datepicker/SingleDatepicker';
import EmptyTr from '../../../../common/components/EmptyTr';
import ReusableModal, {
  ModalHeader,
} from '../../../../common/components/modal/ReusableModal';
import { useFilterParams } from '../../../../common/hooks/useFilterParams';
import { useModal } from '../../../../common/hooks/useModal';
import { usePrint } from '../../../../common/hooks/usePrint';
import { schoolInfo } from '../../../../common/state';
import { useGetMedicineStockCorrectionList } from '../../../../hooks/medicine/useGetMedicineStockCorrectionList';
import { usePostMedicineStock } from '../../../../hooks/medicine/usePostMedicineStock';
import {
  defaultGetMedicineStockApiForm,
  defaultGetMedicineStockCorrenctionListForm,
  defaultPostMedicineStockApiForm,
  GetMedicineStockCorrenctionListForm,
  GetMedicineStockForm,
} from '../../../../interface/medicine';
import { useDeleteMedicineStock } from '../../../../hooks/medicine/useDeleteMedicineStock';
import { useGetMedicineStock } from '../../../../hooks/medicine/useGetMedicineStock';
import SelectBox from '../../../../common/components/basic/SelectBox';
import Select from 'react-select';

type LogRow = GetMedicineStockCorrenctionListForm & {
  selected: boolean;
  newRow: boolean;
  modify: boolean;
  unitDose: string;
};

const ModifyModal = ({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) => {
  const qc = useQueryClient();
  const school = useAtomValue(schoolInfo);

  const { handleModal } = useModal();

  const { printRef, handlePrint } = usePrint();

  const { data: getMedicineStock } = useGetMedicineStock({
    ...defaultGetMedicineStockApiForm,
    schoolOid: school?.oid ?? null,
    type: 'MEDICINE',
  });
  const { data: getMedicineStockCorrectionList } =
    useGetMedicineStockCorrectionList({
      type: 'C',
      schoolOid: school?.oid ?? null,
      medicineOid: null,
    });

  const {
    control,
    register,
    watch,
    setValue,
    getValues: getFormValues,
    reset,
  } = useForm<{
    logs: LogRow[];
  }>({
    defaultValues: {
      logs: getMedicineStockCorrectionList?.map(
        (s: GetMedicineStockCorrenctionListForm) => ({
          ...s,
          idx: s.idx,
          selected: false, // 기본값 false
          newRow: false, // ✅ 기본값 false
          modify: false, // ✅ 기본값 false
        }),
      ),
    },
  });

  const { fields, append } = useFieldArray({
    control: control,
    name: 'logs',
  });

  const logsWatch = watch('logs', []);
  const selectedLogs = logsWatch.filter((s) => s.selected);
  const allSelected =
    selectedLogs.length === fields.length && fields.length > 0;
  const someSelected = selectedLogs.length > 0 && !allSelected;

  const { mutate: postMedicineStock } = usePostMedicineStock();
  const { filterParams: postFilterParams } = useFilterParams(
    defaultPostMedicineStockApiForm,
  );
  const { mutate: deleteMedicineStock } = useDeleteMedicineStock();

  const filterData = getMedicineStock?.map(
    (medicine: GetMedicineStockForm) => ({
      label: medicine.abbrName,
      value: Number(medicine.medicineOid), // ← number로 고정
      unitDose: medicine.unitDose,
    }),
  );

  useEffect(() => {
    if (getMedicineStockCorrectionList) {
      reset({
        logs: getMedicineStockCorrectionList.map(
          (s: GetMedicineStockCorrenctionListForm) => ({
            ...s,
            medicineOid: s.medicineOid ? Number(s.medicineOid) : null,
            selected: false,
            newRow: false,
            modify: false,
          }),
        ),
      });
    }
  }, [getMedicineStockCorrectionList]);

  // 기존에 저장된 row도 select처럼 단위(unitDose)가 보이도록 세팅
  useEffect(() => {
    if (!isOpen) return;
    if (!filterData || filterData.length === 0) return;

    const logs = getFormValues().logs ?? [];
    logs.forEach((log, i) => {
      const oid = log.medicineOid ? Number(log.medicineOid) : null;
      if (!oid) return;

      const opt = filterData.find(
        (o: { value: number; unitDose: string }) => o.value === oid,
      );
      const nextUnitDose = opt?.unitDose ?? '';

      // 기존 row에는 unitDose가 없을 수 있으므로, 비어있을 때만 채움
      if (String(log.unitDose ?? '') === '' && nextUnitDose !== '') {
        setValue(`logs.${i}.unitDose`, nextUnitDose, { shouldDirty: false });
      }
    });
  }, [filterData, getFormValues, setValue]);

  const handleToggleAll = useCallback(() => {
    const newValue = !allSelected;
    fields.forEach((_, i) =>
      setValue(`logs.${i}.selected`, newValue, { shouldDirty: false }),
    );
  }, [allSelected, fields, setValue]);

  const handleAddRow = useCallback(() => {
    append({
      ...defaultGetMedicineStockCorrenctionListForm,
      medicineOid: null,
      newRow: true,
      selected: false,
      modify: false,
      unitDose: '',
      type: 'C',
    });
  }, []);

  const handleDelete = useCallback(() => {
    const selected = getFormValues().logs?.filter((s) => s.selected);
    if (!selected.length) {
      handleModal({
        isOpen: true,
        title: '재고 수정 내역 삭제',
        contents: '삭제 내역을 선택해주세요.',
        type: 'alert',
      });
      return;
    }
    handleModal({
      isOpen: true,
      title: '확인',
      contents: '선택한 재고 내역을 삭제합니다.',
      type: 'select',
      callback: () => {
        const selectedOids = selected.map((s) => s);
        const existingStudents = selected
          .filter((s) => !s.newRow)
          .map((s) => Number(s.idx));
        if (existingStudents.length > 0) {
          deleteMedicineStock(existingStudents, {
            onSuccess: () => {
              // ✅ 삭제 성공 시 students 상태에서 제거
              const remaining = getFormValues().logs.filter(
                (s) => !selectedOids.includes(s),
              );
              setValue('logs', remaining, { shouldDirty: false });
              // ✅ 통계가 자동으로 다시 계산됨 (fields 기반이기 때문)
              handleModal({
                isOpen: true,
                title: '재고 수정 내역 삭제',
                contents: '삭제가 완료되었습니다.',
                type: 'alert',
              });
            },
          });
          return;
        }
        // 없을 땐 그냥 삭제
        const remaining = getFormValues().logs.filter(
          (s) => !selectedOids.includes(s),
        );
        setValue('logs', remaining, { shouldDirty: false });
      },
    });
  }, [deleteMedicineStock, getFormValues, handleModal, setValue]);

  const handleSave = useCallback(() => {
    const modified = getFormValues().logs?.filter((s) => !!s.modify);
    // console.log(modified);
    if (modified.length === 0) {
      handleModal({
        isOpen: true,
        title: '재고 수정 내역 저장',
        contents: '수정된 정보가 없습니다.',
        type: 'alert',
      });
      return;
    }
    const existingLogs = modified
      .filter((s) => !s.newRow)
      .map((s) =>
        postFilterParams({
          ...s,
        }),
      );
    const newLogs = modified
      .filter((s) => s.newRow)
      .map((s) =>
        postFilterParams({
          ...s,
        }),
      );
    handleModal({
      isOpen: true,
      title: '확인',
      contents: '저장하시겠습니까?',
      type: 'select',
      callback: () => {
        if (existingLogs.length > 0) {
          existingLogs?.map((log) => {
            postMedicineStock(log, {
              onSuccess: (res) => {
                if (String(res?.data?.code) === '0000' && res?.status === 200) {
                  if (newLogs.length > 0) {
                    newLogs?.map((newLog) => {
                      postMedicineStock(newLog, {
                        onSuccess: (res) => {
                          if (
                            String(res?.data?.code) === '0000' &&
                            res?.status === 200
                          ) {
                            // `usePostMedicineStock` 훅 내부에서 실제 캐시 무효화를 처리함
                          }
                        },
                      });
                    });
                  }
                }
              },
            });
          });
        }
        if (newLogs.length > 0) {
          newLogs?.map((newLog) => {
            postMedicineStock(newLog, {
              onSuccess: (res) => {
                if (String(res?.data?.code) === '0000' && res?.status === 200) {
                  setValue(
                    'logs',
                    getFormValues().logs.map((s) => ({
                      ...s,
                      modify: false,
                    })),
                    { shouldDirty: false },
                  );
                }
              },
            });
          });
        }
      },
    });
  }, [getFormValues, handleModal, postMedicineStock, qc, setValue]);

  return (
    <>
      <ReusableModal isOpen={isOpen} onClose={onClose} width='800px'>
        <ModalHeader title='재고 수정 내역' onClose={onClose} />
        <div className='modal_body'>
          <div className='flex_row_between'>
            <h3 className='title mb-20px f-18px'>
              재고 수정 내역
              <div className='result_count'>
                <span className='point'>
                  {getMedicineStockCorrectionList?.length ?? 0}
                </span>
                건
              </div>
            </h3>
            <div className='flex_row g-6px'>
              <TotalBtn
                btnText='행 추가'
                className='line h-36px'
                onClick={handleAddRow}
              />
            </div>
          </div>
          <div
            className='my_table_wrap popup_table2 mb-20px print-area'
            ref={printRef}
          >
            <table className='my_table basic_table pd-0'>
              <colgroup>
                <col style={{ width: '60px' }} />
                <col style={{ width: '60px' }} />
                <col style={{ width: '140px' }} />
                <col className='t_auto' />
                <col style={{ width: '80px' }} />
                <col style={{ width: '80px' }} />
                <col style={{ width: '100px' }} />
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
                  <th>날짜</th>
                  <th>약칭</th>
                  <th>단위</th>
                  <th>개수</th>
                  <th>사유</th>
                </tr>
              </thead>
              <tbody>
                {/** className = "focus" */}
                {fields?.length > 0 ? (
                  fields.map((field, index) => (
                    <tr key={field.id}>
                      <td>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          {...register(`logs.${index}.selected`)}
                        />
                      </td>
                      <td>{index + 1}</td>
                      <td>
                        <SingleDatepicker
                          className='my_input w-100 h-44px'
                          placeholder='날짜 선택'
                          value={logsWatch?.[index]?.date ?? field.date}
                          onChange={(date) => {
                            setValue(`logs.${index}.date`, date, {
                              shouldDirty: true,
                            });
                            setValue(`logs.${index}.modify`, true, {
                              shouldDirty: true,
                            });
                          }}
                        />
                      </td>
                      <td>
                        <Controller
                          control={control}
                          name={`logs.${index}.medicineOid`}
                          render={({ field }) => (
                            <Select
                              {...field}
                              classNamePrefix='my_custom_select'
                              isClearable={false}
                              isSearchable={false}
                              options={filterData}
                              isDisabled={false}
                              placeholder={'약품 선택'}
                              value={
                                filterData
                                  ? filterData.find(
                                      (opt: any) => opt.value === field.value,
                                    )
                                  : null
                              }
                              onChange={(option) => {
                                setValue(
                                  `logs.${index}.medicineOid`,
                                  (option as any)?.value ?? '',
                                  {
                                    shouldDirty: true,
                                  },
                                );
                                setValue(
                                  `logs.${index}.unitDose`,
                                  (option as any)?.unitDose ?? '',
                                  {
                                    shouldDirty: true,
                                  },
                                );
                                setValue(`logs.${index}.modify`, true);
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
                                    style={{
                                      width: '18px',
                                      marginRight: '13px',
                                    }}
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
                                  maxHeight: `190px`,
                                  overflowY: 'auto',
                                }),
                              }}
                              menuPlacement='auto' // 화면 공간에 따라 위/아래 자동 선택
                              menuPosition='fixed' // 스크롤 영역에 영향을 받지 않도록 고정
                            />
                          )}
                        />
                      </td>
                      <td>{watch(`logs.${index}.unitDose`)}</td>
                      <td>
                        <input
                          {...register(`logs.${index}.qtty`, {
                            onChange: () =>
                              setValue(`logs.${index}.modify`, true),
                          })}
                          className='my_input w-100 h-44px'
                        />
                      </td>
                      <td>
                        <input
                          {...register(`logs.${index}.note`, {
                            onChange: () =>
                              setValue(`logs.${index}.modify`, true),
                          })}
                          className='my_input w-100 h-44px'
                        />
                      </td>
                    </tr>
                  ))
                ) : (
                  <EmptyTr colSpan={7} />
                )}
              </tbody>
            </table>
          </div>
          <div className='flex_row_between g-8px'>
            <TotalBtn
              btnText='삭제'
              className='line w-95px h-46px'
              onClick={handleDelete}
            />
            <TotalBtn
              btnText='저장'
              className='color-1 w-95px h-46px'
              onClick={handleSave}
            />
          </div>
        </div>
      </ReusableModal>
    </>
  );
};

export default ModifyModal;

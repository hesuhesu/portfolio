import { useQueryClient } from '@tanstack/react-query';
import { useAtomValue } from 'jotai';
import { useCallback, useEffect } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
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
import { useDeleteMedicineStock } from '../../../../hooks/medicine/useDeleteMedicineStock';
import { useGetMedicineStockCorrectionList } from '../../../../hooks/medicine/useGetMedicineStockCorrectionList';
import { usePostMedicineStock } from '../../../../hooks/medicine/usePostMedicineStock';
import {
  defaultGetMedicineStockCorrenctionListForm,
  defaultPostMedicineStockApiForm,
  GetMedicineStockCorrenctionListForm,
} from '../../../../interface/medicine';

type LogRow = GetMedicineStockCorrenctionListForm & {
  selected: boolean;
  newRow: boolean;
  modify: boolean;
};

const PurchaseModal = ({
  oid,
  isOpen,
  onClose,
}: {
  oid: any;
  isOpen: boolean;
  onClose: () => void;
}) => {
  const qc = useQueryClient();
  const school = useAtomValue(schoolInfo);

  const { handleModal } = useModal();

  const { printRef, handlePrint } = usePrint();

  const { data: getMedicineStockCorrectionList } =
    useGetMedicineStockCorrectionList({
      type: 'P',
      schoolOid: school?.oid ?? null,
      medicineOid: oid?.medicineOid ?? null,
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

  const selectedLogs = watch('logs', []).filter((s) => s.selected);
  const allSelected =
    selectedLogs.length === fields.length && fields.length > 0;
  const someSelected = selectedLogs.length > 0 && !allSelected;

  const { mutate: postMedicineStock } = usePostMedicineStock();
  const { filterParams: postFilterParams } = useFilterParams(
    defaultPostMedicineStockApiForm,
  );
  const { mutate: deleteMedicineStock } = useDeleteMedicineStock();

  useEffect(() => {
    if (getMedicineStockCorrectionList) {
      reset({
        logs: getMedicineStockCorrectionList.map(
          (s: GetMedicineStockCorrenctionListForm) => ({
            ...s,
            selected: false,
            newRow: false,
            modify: false,
          }),
        ),
      });
    }
  }, [getMedicineStockCorrectionList]);

  const handleToggleAll = useCallback(() => {
    const newValue = !allSelected;
    fields.forEach((_, i) =>
      setValue(`logs.${i}.selected`, newValue, { shouldDirty: false }),
    );
  }, [allSelected, fields, setValue]);

  const handleAddRow = useCallback(() => {
    append({
      ...defaultGetMedicineStockCorrenctionListForm,
      idx: null,
      medicineOid: oid?.medicineOid ?? null,
      type: 'P',
      newRow: true,
      selected: false,
      modify: false,
    });
  }, []);

  const handleDelete = useCallback(() => {
    const selected = getFormValues().logs?.filter((s) => s.selected);
    if (!selected.length) {
      handleModal({
        isOpen: true,
        title: '기록 삭제',
        contents: '삭제할 기록을 선택해주세요.',
        type: 'alert',
      });
      return;
    }
    handleModal({
      isOpen: true,
      title: '확인',
      contents: '선택한 구매 내역을 삭제하시겠습니까?',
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
                title: '학생 삭제',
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
    if (modified.length === 0) {
      handleModal({
        isOpen: true,
        title: '구매 내역 저장',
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
          oid: s.idx,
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
                  newLogs?.map((log) => {
                    postMedicineStock(log, {
                      onSuccess: (res) => {
                        if (
                          String(res?.data?.code) === '0000' &&
                          res?.status === 200
                        ) {
                          qc.invalidateQueries({ queryKey: ['getLogs'] });
                        }
                      },
                    });
                  });
                }
              },
            });
          });
          return;
        }
        if (newLogs.length) {
          newLogs?.map((log) => {
            postMedicineStock(log, {
              onSuccess: (res) => {
                if (String(res?.data?.code) === '0000' && res?.status === 200) {
                  qc.invalidateQueries({ queryKey: ['getLogs'] });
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
        <ModalHeader title='의약품 구매 내역' onClose={onClose} />
        <div className='modal_body'>
          <div className='flex_row_between'>
            <h3 className='title mb-20px f-18px'>
              의약품 구매 내역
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
                <col style={{ width: '100px' }} />
                <col style={{ width: '120px' }} />
                {oid === null && <col style={{ width: '100px' }} />}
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
                  <th>약품명</th>
                  <th>단위</th>
                  <th>개수</th>
                  {oid === null && <th>사유</th>}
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
                          value={field.date}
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
                      <td>{oid?.abbrName}</td>
                      <td>{oid?.unitDose}</td>
                      <td>
                        <input
                          {...register(`logs.${index}.qtty`, {
                            onChange: () =>
                              setValue(`logs.${index}.modify`, true),
                          })}
                          className='my_input w-100 h-44px'
                        />
                      </td>
                    </tr>
                  ))
                ) : (
                  <EmptyTr colSpan={6} />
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

export default PurchaseModal;

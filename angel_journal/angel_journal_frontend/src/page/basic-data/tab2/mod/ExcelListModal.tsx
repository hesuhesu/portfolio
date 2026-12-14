import { useQueryClient } from '@tanstack/react-query';
import React, { useCallback, useMemo } from 'react';
import {
  Control,
  Controller,
  FieldArrayWithId,
  useFieldArray,
  useForm,
  UseFormRegister,
  UseFormSetValue,
  useWatch,
} from 'react-hook-form';
import Select from 'react-select';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import EmptyTr from '../../../../common/components/EmptyTr';
import { useFilterParams } from '../../../../common/hooks/useFilterParams';
import { useModal } from '../../../../common/hooks/useModal';
import { useGetStudentRemoveCheck } from '../../../../hooks/student/useGetStudentRemoveCheck';
import {
  defaultPostWorkerApiForm,
  GetWorkerForm,
} from '../../../../interface/worker';
import { usePostWorker } from '../../../../hooks/worker/usePostWorker';
import { isFebruaryNow } from '../../../../utils/dateUtils';

const genderOptions = [
  { label: '남성', value: 'M' },
  { label: '여성', value: 'F' },
  // { label: '기타', value: 'E' },
];

const workerType = [
  { label: '교원', value: 'T' },
  { label: '직원', value: 'E' },
];

interface WorkerRowProps {
  field: FieldArrayWithId<
    {
      workers: (GetWorkerForm & {
        selected?: boolean;
        class?: string;
        newRow?: boolean;
        modify?: boolean;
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

const WorkerRow: React.FC<WorkerRowProps> = ({
  field,
  index,
  control,
  register,
  setValue,
}) => {
  const row = useWatch({
    control,
    name: `workers.${index}`,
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
    <tr key={field.id} className={field.newRow ? 'yellow-bg' : ''}>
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

const ExcelListModal = ({
  data,
  onClose,
}: {
  data: GetWorkerForm[];
  onClose?: () => void;
}) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();

  const {
    control,
    register,
    watch,
    setValue,
    getValues: getFormValues,
  } = useForm<{
    workers: (GetWorkerForm & {
      selected?: boolean;
      class?: string;
      newRow?: boolean;
      modify?: boolean;
    })[];
  }>({
    defaultValues: {
      workers: data?.map((s) => ({
        ...s,
        workerOid: s.oid,
        selected: false, // 기본값 false
        newRow: false, // ✅ 기본값 false
        modify: false, // ✅ 기본값 false
      })),
    },
  });

  const { fields, append } = useFieldArray({
    control: control,
    name: 'workers',
  });

  const selectedNames = fields.map((_, i) => `workers.${i}.selected` as const);

  const selectedMap = watch(selectedNames);

  const selectedCount = useMemo(
    () => selectedMap.filter(Boolean).length,
    [selectedMap],
  );
  const allSelected = selectedCount === fields.length && fields.length > 0;
  const someSelected = selectedCount > 0 && !allSelected;

  // 학생 체크
  const { mutate: getWorkerRemoveCheck } = useGetStudentRemoveCheck();
  // 학생 등록
  const { mutate: postWorker } = usePostWorker();

  const { filterParams: postFilterParams } = useFilterParams(
    defaultPostWorkerApiForm,
  );

  // 저장하기
  const handleSave = useCallback(() => {
    const newWorkers = getFormValues()
      .workers?.filter((s) => s)
      .map((s) =>
        postFilterParams({
          ...s,
          className: s.department ?? '', // className 새로 추가 (class 값 복사)
          department: s.department ?? '',
          grade: s.department ?? '',
          class: s.department ?? '',
          healthMemo: s.healthMemo ?? '',
          tocareYn: s.tocareYn === 'Y' ? true : false,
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
      depth: 3,
      callback: () => {
        if (newWorkers.length) {
          postWorker(
            { list: newWorkers },
            {
              onSuccess: (res) => {
                if (String(res?.data?.code) === '0000' && res?.status === 200) {
                  qc.invalidateQueries({ queryKey: ['getWorker'] });
                  resetModal(2);
                  resetModal(1);
                  setValue(
                    'workers',
                    getFormValues().workers.map((s) => ({
                      ...s,
                      modify: false,
                    })),
                    { shouldDirty: false },
                  );
                  onClose?.();
                  // handleModal({
                  //   isOpen: true,
                  //   title: '알림',
                  //   contents: '저장이 완료되었습니다.',
                  //   closeAction: () => {
                  //     qc.invalidateQueries({ queryKey: ['getWorker'] });
                  //     resetModal(2);
                  //     resetModal(1);
                  //     setValue(
                  //       'workers',
                  //       getFormValues().workers.map((s) => ({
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
  }, [getFormValues, handleModal, postWorker, qc, setValue]);

  return (
    <>
      <div className='my_table_wrap setting_table mb-25px'>
        <div className='print-area'>
          <table className='my_table basic_table pd-0'>
            <colgroup>
              <col style={{ width: '60px' }} />
              <col style={{ width: '120px' }} />
              <col style={{ width: '150px' }} />
              <col style={{ width: '100px' }} />
              <col style={{ width: '100px' }} />
              <col style={{ width: '80px' }} />
              <col />
              <col />
            </colgroup>
            <thead>
              <tr>
                <th>No.</th>
                <th>
                  <span>교원/직원</span>
                </th>
                <th>
                  <span>학년-반</span>
                </th>
                <th>
                  <span>이름</span>
                </th>
                <th>
                  <span>성별</span>
                </th>
                <th>요보호</th>
                <th>건강상태</th>
                <th>주의사항</th>
              </tr>
            </thead>
            <tbody>
              {fields?.length > 0 ? (
                fields?.map((f, originalIndex) => (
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
                <EmptyTr colSpan={11} />
              )}
            </tbody>
          </table>
        </div>
      </div>
      <div className='flex_row_between'>
        <div className='flex_row g-8px'></div>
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
          />
        </div>
      </div>
    </>
  );
};

export default ExcelListModal;

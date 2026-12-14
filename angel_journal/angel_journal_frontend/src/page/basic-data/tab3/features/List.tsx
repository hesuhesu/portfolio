import { useQueryClient } from '@tanstack/react-query';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Control,
  Controller,
  useFieldArray,
  useForm,
  useWatch,
} from 'react-hook-form';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import EmptyTr from '../../../../common/components/EmptyTr';
import CustomSelectUc from '../../../../common/components/select/CustomSelectUc';
import { useModal } from '../../../../common/hooks/useModal';
import { useDeleteExternalPerson } from '../../../../hooks/external-person/useDeleteExternalPerson';
import { usePatchExternalPerson } from '../../../../hooks/external-person/usePatchExternalPerson';
import { usePostExternalPersonAll } from '../../../../hooks/external-person/usePostExternalPersonAll';
import { usePostExternalPersonRemoveCheck } from '../../../../hooks/external-person/usePostExternalPersonRemoveCheck';
import {
  GetExternalPersonForm,
  GetExternalPersonListApiForm,
  PatchExternalPersonApiForm,
  PostExternalPersonApiForm,
} from '../../../../interface/external-person';
import { useSetAtom } from 'jotai/index';
import { basicTab3Boolean, basicTab3Data } from '../../../../common/state';

const genderOptions = [
  { label: '남성', value: 'M' },
  { label: '여성', value: 'F' },
];
const typeOptions = [
  { label: '외부학생', value: 'ES' },
  { label: '기타외부인', value: 'EP' },
];

function normalizePerson(raw: any): GetExternalPersonForm {
  const pick = (v: unknown, fb: string): string => {
    if (v == null || v === '') return fb;
    if (typeof v === 'string') return v;
    if (typeof v === 'object' && v !== null && 'name' in (v as object))
      return String((v as { name: string }).name);
    return String(v);
  };

  return {
    oid: Number(raw.oid) || 0,
    schoolOid: Number(raw.schoolOid) || 0,
    grade: raw.grade ?? '',
    className: raw.className ?? '',
    name: raw.name ?? '',
    gender: (pick(raw.gender, 'M') as 'M' | 'F') || 'M',
    caution: raw.caution ?? '',
    healthMemo: raw.healthMemo ?? '',
    note: raw.note ?? '',
    type: (pick(raw.type, 'ES') as 'ES' | 'EP') || 'ES',
    year: raw.year ?? '',
    registDt: raw.registDt ?? '',
    updateDt: raw.updateDt ?? '',
    tocareYn: (pick(raw.tocareYn, 'N') as 'Y' | 'N') || 'N',
    specialYn: (pick(raw.specialYn, 'N') as 'Y' | 'N') || 'N',
  };
}

type RowForm = GetExternalPersonForm & {
  newRow?: boolean;
  modify?: boolean;
};

function toPatch(r: RowForm): PatchExternalPersonApiForm {
  return {
    externalPersonOid: r.oid,
    schoolOid: r.schoolOid,
    year: r.year,
    grade: r.grade ?? '',
    className: r.className ?? '',
    name: r.name,
    gender: r.gender,
    tocareYn: r.tocareYn,
    specialYn: r.specialYn,
    healthMemo: r.healthMemo ?? '',
    caution: r.caution ?? '',
    note: r.note ?? '',
    type: r.type,
  };
}

/** EP/ES별로 사용하지 않는 컬럼을 서버 규격에 맞게 고정 */
function toPatchRow(r: RowForm): PatchExternalPersonApiForm {
  if (r.type === 'EP') {
    return {
      ...toPatch(r),
      grade: '',
      className: '',
      tocareYn: 'N',
      specialYn: 'N',
      healthMemo: '',
      caution: '',
    };
  }
  if (r.type === 'ES') {
    return { ...toPatch(r), note: '' };
  }
  return toPatch(r);
}

function normNameTrim(n: string | undefined) {
  return (n ?? '').trim();
}

function genderLabelKo(g: string) {
  if (g === 'M') return '남성';
  if (g === 'F') return '여성';
  return g;
}

const List = ({
  externalPersonList,
  searchParams,
}: {
  externalPersonList: GetExternalPersonForm[];
  searchParams: GetExternalPersonListApiForm;
}) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const setBasicTab3Boolean = useSetAtom(basicTab3Boolean);
  const setBasicTab3 = useSetAtom(basicTab3Data);

  const { control, register, reset, getValues, setValue } = useForm<{
    persons: RowForm[];
  }>({
    defaultValues: { persons: [] },
  });

  const { fields, append } = useFieldArray({
    control,
    name: 'persons',
  });

  const watchedPersons = useWatch({ control, name: 'persons' }) as
    | RowForm[]
    | undefined;

  const [selectedSet, setSelectedSet] = useState<Set<number>>(new Set());

  const { mutateAsync: postExternalAll } = usePostExternalPersonAll();
  const { mutateAsync: patchExternal } = usePatchExternalPerson(2);
  const { mutateAsync: deleteExternal } = useDeleteExternalPerson(2);
  const { mutate: checkExternalRemove } = usePostExternalPersonRemoveCheck(2);

  const markModify = useCallback(
    (index: number) => {
      const persons = getValues().persons;
      if (!persons[index]?.modify) {
        setValue(`persons.${index}.modify`, true, { shouldDirty: false });
      }
      const updated = [...persons];
      updated[index] = { ...updated[index], modify: true };
      setBasicTab3(updated);
      setBasicTab3Boolean(true);
    },
    [getValues, setValue, setBasicTab3, setBasicTab3Boolean],
  );

  const handleTypeChange = useCallback(
    (index: number, value: string) => {
      markModify(index);
      if (value === 'EP') {
        setValue(`persons.${index}.grade`, '');
        setValue(`persons.${index}.className`, '');
        setValue(`persons.${index}.tocareYn`, 'N');
        setValue(`persons.${index}.specialYn`, 'N');
        setValue(`persons.${index}.healthMemo`, '');
        setValue(`persons.${index}.caution`, '');
      }
      if (value === 'ES') {
        setValue(`persons.${index}.note`, '');
      }
    },
    [markModify, setValue],
  );

  useEffect(() => {
    reset({
      persons: (externalPersonList ?? []).map((p) => ({
        ...normalizePerson(p),
        modify: false,
        newRow: false,
      })),
    });
    setSelectedSet(new Set());
    setBasicTab3Boolean(false);
    setBasicTab3(null);
  }, [externalPersonList, reset, setBasicTab3, setBasicTab3Boolean]);

  const stats = useMemo(() => {
    let es = 0;
    let ep = 0;
    (externalPersonList ?? []).forEach((p) => {
      const t = normalizePerson(p).type;
      if (t === 'ES') es += 1;
      else if (t === 'EP') ep += 1;
    });
    return { es, ep, total: (externalPersonList ?? []).length };
  }, [externalPersonList]);

  const handleAddRow = () => {
    const sp = searchParams;
    const defaultType: 'ES' | 'EP' =
      sp.type === 'EP' ? 'EP' : sp.type === 'ES' ? 'ES' : 'ES';
    append({
      oid: 0,
      schoolOid: sp.schoolOid ?? 0,
      grade: '',
      className: '',
      name: '',
      gender: 'M',
      tocareYn: 'N',
      specialYn: 'N',
      healthMemo: '',
      caution: '',
      note: '',
      type: defaultType,
      year: sp.year,
      registDt: '',
      updateDt: '',
      newRow: true,
      modify: true,
    });
    setBasicTab3Boolean(true);
  };

  const handleSave = async () => {
    const persons = getValues().persons;
    const news = persons.filter((p) => p.newRow && p.modify);
    const mods = persons.filter((p) => !p.newRow && p.modify && p.oid > 0);

    try {
      for (const r of news) {
        if (!r.name?.trim()) {
          handleModal({
            isOpen: true,
            contents: '이름을 입력해주세요.',
            type: 'alert',
            depth: 2,
          });
          return;
        }
        if (r.type === 'ES' && !r.grade?.trim()) {
          handleModal({
            isOpen: true,
            contents: '외부학생은 학년을 입력해주세요.',
            type: 'alert',
            depth: 2,
          });
          return;
        }
      }

      for (let idx = 0; idx < persons.length; idx++) {
        const r = persons[idx];
        if (!(r.newRow && r.modify)) continue;

        if (r.type === 'ES') {
          const dup = persons.some((p, i) => {
            if (i === idx || p.type !== 'ES') return false;
            return (
              String(p.grade ?? '').trim() === String(r.grade ?? '').trim() &&
              normNameTrim(p.name) === normNameTrim(r.name) &&
              p.gender === r.gender
            );
          });
          if (dup) {
            handleModal({
              isOpen: true,
              contents: `[외부학생 / ${String(r.grade).trim()}학년 / ${normNameTrim(r.name)} / ${genderLabelKo(r.gender)}]이 중복됩니다. 다른 이름으로 변경 후 저장해주세요.`,
              type: 'alert',
              depth: 2,
            });
            return;
          }
        }

        if (r.type === 'EP') {
          const dup = persons.some((p, i) => {
            if (i === idx || p.type !== 'EP') return false;
            return (
              normNameTrim(p.name) === normNameTrim(r.name) &&
              p.gender === r.gender
            );
          });
          if (dup) {
            handleModal({
              isOpen: true,
              contents: `[기타외부인 / ${normNameTrim(r.name)} / ${genderLabelKo(r.gender)}]이 중복됩니다. 다른 이름으로 변경 후 저장해주세요.`,
              type: 'alert',
              depth: 2,
            });
            return;
          }
        }
      }

      if (news.length > 0) {
        const bodies: PostExternalPersonApiForm[] = news.map((r) => ({
          schoolOid: r.schoolOid,
          schoolSub: searchParams.schoolSub,
          year: r.year,
          grade: r.type === 'ES' ? r.grade : '',
          className: r.type === 'ES' ? '외부학생' : '',
          name: r.name.trim(),
          tocareYn: r.type === 'EP' ? 'N' : r.tocareYn,
          specialYn: r.type === 'EP' ? 'N' : r.specialYn,
          gender: r.gender,
          healthMemo: r.type === 'EP' ? '' : (r.healthMemo ?? ''),
          caution: r.type === 'EP' ? '' : (r.caution ?? ''),
          note: r.type === 'ES' ? '' : (r.note ?? ''),
          type: r.type,
        }));

        const postRes = await postExternalAll(bodies);
        if (String(postRes?.data?.code) !== '0000' || postRes?.status !== 200) {
          return;
        }
      }

      if (mods.length > 0) {
        const payload: PatchExternalPersonApiForm[] = mods.map(toPatchRow);
        const patchRes = await patchExternal(payload);
        if (
          String(patchRes?.data?.code) !== '0000' ||
          patchRes?.status !== 200
        ) {
          return;
        }
      }

      qc.invalidateQueries({ queryKey: ['getExternalPerson'] });
      setBasicTab3Boolean(false);
    } catch {
      // hooks already show errors
    }
  };

  const handleDelete = () => {
    const persons = getValues().persons;

    const selectedIndexes = Array.from(selectedSet);
    const oids = selectedIndexes
      .map((i) => persons[i]?.oid)
      .filter((oid): oid is number => !!oid && oid > 0);
    if (selectedIndexes.length === 0) {
      handleModal({
        isOpen: true,
        contents: '삭제할 항목을 선택해주세요.',
        type: 'alert',
        depth: 2,
      });
      return;
    }
    handleModal({
      isOpen: true,
      title: '삭제',
      contents: '선택한 외부인 정보를 삭제하시겠습니까?',
      type: 'select',
      depth: 1,
      callback: async () => {
        const removableNewRows = selectedIndexes.filter(
          (i) => persons[i]?.newRow,
        );

        const proceedDelete = async (targetOids: number[]) => {
          if (targetOids.length > 0) {
            await deleteExternal({
              externalPersonOid: targetOids,
              schoolOid: searchParams.schoolOid!,
            });
          }

          if (removableNewRows.length > 0) {
            const removableIndexSet = new Set(removableNewRows);
            const remaining = persons.filter(
              (_, i) => !removableIndexSet.has(i),
            );
            setValue('persons', remaining, { shouldDirty: false });
          }

          setSelectedSet(new Set());
        };

        if (oids.length > 0) {
          checkExternalRemove(oids, {
            onSuccess: async (res) => {
              if (String(res?.data?.code) !== '0000' || res?.status !== 200)
                return;

              const blockedOids: number[] = res?.data?.result?.oid ?? [];
              const deletableOids =
                blockedOids.length > 0
                  ? oids.filter((oid) => !blockedOids.includes(Number(oid)))
                  : oids;

              if (res?.data?.result?.isPossible === 'N') {
                handleModal({
                  isOpen: true,
                  contents:
                    res?.data?.result?.message ??
                    '삭제할 수 없는 외부학생/기타외부인이 포함되어 있습니다.',
                  type: 'select',
                  depth: 2,
                  callback: async () => {
                    await proceedDelete(deletableOids);
                  },
                });
                return;
              }

              await proceedDelete(deletableOids);
            },
          });
          return;
        }

        await proceedDelete([]);
      },
    });
  };

  const allSelected = fields.length > 0 && selectedSet.size === fields.length;
  const someSelected = selectedSet.size > 0 && !allSelected;

  const handleToggleAll = () => {
    if (allSelected) setSelectedSet(new Set());
    else setSelectedSet(new Set(fields.map((_, i) => i)));
  };

  return (
    <>
      <div className='flex_row_between mb-15px'>
        <h3 className='title'>
          기타 인원 등록 및 현황 목록
          <div className='stu_count'>
            <p className='simple'>
              외부학생 <span className='me-4px'>{stats.es}</span>명
            </p>
            <p className='simple'>
              기타외부인 <span className='me-4px'>{stats.ep}</span>명
            </p>
            <p className='total'>
              전체 <span className='me-4px'>{stats.total}</span>명
            </p>
          </div>
        </h3>
        <div className='flex_row g-6px'>
          <TotalBtn
            btnText='개별 등록'
            className='line h-36px'
            onClick={handleAddRow}
          />
          <TotalBtn
            btnText='저장'
            className='color2 h-36px'
            onClick={handleSave}
          />
          <TotalBtn
            btnText='삭제'
            className='line h-36px'
            onClick={handleDelete}
          />
        </div>
      </div>

      <div
        className='my_table_wrap setting_table tab3-external-person-list mb-25px'
        style={{ maxHeight: '680px', overflow: 'auto' }}
      >
        <table className='my_table basic_table pd-0'>
          <colgroup>
            <col style={{ width: '36px' }} />
            <col style={{ width: '36px' }} />
            <col style={{ width: '72px' }} />
            <col style={{ width: '48px' }} />
            <col style={{ width: '72px' }} />
            <col style={{ width: '52px' }} />
            <col style={{ width: '36px' }} />
            <col style={{ width: '36px' }} />
            <col style={{ width: '128px' }} />
            <col style={{ width: '128px' }} />
          </colgroup>
          <thead>
            <tr>
              <th>
                <input
                  type='checkbox'
                  className='my_checkbox'
                  checked={allSelected}
                  ref={(el) => {
                    if (el) el.indeterminate = someSelected;
                  }}
                  onChange={handleToggleAll}
                />
              </th>
              <th>No.</th>
              <th>구분</th>
              <th>학년</th>
              <th>이름</th>
              <th>성별</th>
              <th>요보호</th>
              <th>특수반</th>
              <th title='외부학생: 건강상태 / 기타외부인: 비고(합침)'>
                건강상태
              </th>
              <th title='외부학생: 주의사항 / 기타외부인: 비고(합침)'>
                주의사항
              </th>
            </tr>
          </thead>
          <tbody>
            {fields.length === 0 && (
              <EmptyTr colSpan={10} msg='등록된 데이터가 없습니다.' />
            )}
            {fields.map((field, index) => {
              const isEp = watchedPersons?.[index]?.type === 'EP';
              const isEs = watchedPersons?.[index]?.type === 'ES';
              const isNewRow = Boolean(watchedPersons?.[index]?.newRow);
              return (
                <tr
                  key={field.id}
                  className={isNewRow ? 'yellow-bg' : undefined}
                >
                  <td>
                    <input
                      type='checkbox'
                      className='my_checkbox'
                      checked={selectedSet.has(index)}
                      onChange={(e) => {
                        setSelectedSet((prev) => {
                          const next = new Set(prev);
                          if (e.target.checked) next.add(index);
                          else next.delete(index);
                          return next;
                        });
                      }}
                    />
                  </td>
                  <td>{index + 1}</td>
                  <td>
                    <CustomSelectUc
                      name={`persons.${index}.type`}
                      control={control as unknown as Control}
                      options={typeOptions}
                      className='my_custom_select w-100 h-34px'
                      onChange={(v) => handleTypeChange(index, v)}
                    />
                  </td>
                  <td>
                    <input
                      {...register(`persons.${index}.grade`, {
                        onChange: () => markModify(index),
                      })}
                      className='my_input w-100 h-34px'
                      disabled={isEp}
                    />
                  </td>
                  <td>
                    <input
                      {...register(`persons.${index}.name`, {
                        onChange: () => markModify(index),
                      })}
                      className='my_input w-100 h-34px'
                    />
                  </td>
                  <td>
                    <CustomSelectUc
                      name={`persons.${index}.gender`}
                      control={control as unknown as Control}
                      options={genderOptions}
                      className='my_custom_select w-100 h-34px'
                      onChange={() => markModify(index)}
                    />
                  </td>
                  <td className='text-center'>
                    <Controller
                      control={control}
                      name={`persons.${index}.tocareYn`}
                      render={({ field: { value, onChange } }) => (
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          checked={value === 'Y'}
                          disabled={isEp}
                          onChange={(e) => {
                            onChange(e.target.checked ? 'Y' : 'N');
                            markModify(index);
                          }}
                        />
                      )}
                    />
                  </td>
                  <td className='text-center'>
                    <Controller
                      control={control}
                      name={`persons.${index}.specialYn`}
                      render={({ field: { value, onChange } }) => (
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          checked={value === 'Y'}
                          disabled={isEp}
                          onChange={(e) => {
                            onChange(e.target.checked ? 'Y' : 'N');
                            markModify(index);
                          }}
                        />
                      )}
                    />
                  </td>
                  {isEs ? (
                    <>
                      <td style={{ maxWidth: 128, width: 128 }}>
                        <input
                          {...register(`persons.${index}.healthMemo`, {
                            onChange: () => markModify(index),
                          })}
                          className='my_input w-100 h-34px'
                          title='건강상태'
                          placeholder='건강상태'
                        />
                      </td>
                      <td style={{ maxWidth: 128, width: 128 }}>
                        <input
                          {...register(`persons.${index}.caution`, {
                            onChange: () => markModify(index),
                          })}
                          className='my_input w-100 h-34px'
                          title='주의사항'
                          placeholder='주의사항'
                        />
                      </td>
                    </>
                  ) : (
                    <td colSpan={2}>
                      <input
                        {...register(`persons.${index}.note`, {
                          onChange: () => markModify(index),
                        })}
                        className='my_input w-100 h-34px'
                        title='비고'
                        placeholder='비고'
                      />
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default List;

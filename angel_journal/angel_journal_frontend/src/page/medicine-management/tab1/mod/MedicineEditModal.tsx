import dayjs from 'dayjs';
import { useAtomValue } from 'jotai';
import { createPortal } from 'react-dom';
import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import SingleDatepicker from '../../../../common/components/datepicker/SingleDatepicker';
import SelectBox from '../../../../common/components/basic/SelectBox';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import { useModal } from '../../../../common/hooks/useModal';
import { scInfo } from '../../../../common/state';
import { unitList } from '../../../../common/types';
import { getSymptomApi } from '../../../../api/symptom';
import { usePatchMedicineOid } from '../../../../hooks/medicine/usePatchMedicineOid';
import { GetCommcodeForm } from '../../../../interface/commcode';
import {
  defaultPatchMedicineOidApiForm,
  GetMedicineForm,
  PatchMedicineOidApiForm,
} from '../../../../interface/medicine';
import { schoolInfo } from '../../../../common/state';

const MedicineEditModal = ({ medicine }: { medicine: GetMedicineForm }) => {
  const sc = useAtomValue(scInfo);
  const school = useAtomValue(schoolInfo);
  const { handleModal } = useModal();
  const { mutate: patchMedicineOid } = usePatchMedicineOid(3);
  const tooltipRef = useRef<HTMLDivElement | null>(null);
  const [selectedSymptomBaseByCode, setSelectedSymptomBaseByCode] = useState<
    Record<string, number[]>
  >({});
  const [symptomListByCode, setSymptomListByCode] = useState<
    Record<string, any[]>
  >({});
  const [openDetailCode, setOpenDetailCode] = useState<string | null>(null);
  const [detailPlacementByCode, setDetailPlacementByCode] = useState<
    Record<string, 'top' | 'bottom'>
  >({});
  const [detailPositionByCode, setDetailPositionByCode] = useState<
    Record<string, { top: number; left: number }>
  >({});
  const initializedDetailRef = useRef(false);

  const form = useForm<PatchMedicineOidApiForm>({
    defaultValues: {
      ...defaultPatchMedicineOidApiForm,
      oid: medicine.oid,
      abbrName: medicine.abbrName ?? '',
      usingAmount: medicine.qttyDose ?? '',
      unit: medicine.unitDose ?? '',
      expireDate1: medicine.expireDate1 ?? '',
      expireDate2: medicine.expireDate2 ?? '',
      symptomCategoryCodeList:
        medicine.symptomCategoryInfo?.map((item) => item.symptomCategoryCode) ??
        [],
    },
  });

  const watchedCodes = form.watch('symptomCategoryCodeList', []);

  useEffect(() => {
    if (initializedDetailRef.current) return;
    if (!medicine?.sympDetailOids || watchedCodes.length === 0) return;
    initializedDetailRef.current = true;

    const detailOidSet = new Set(
      medicine.sympDetailOids
        .split(',')
        .map((v) => Number(v.trim()))
        .filter((v) => !Number.isNaN(v)),
    );

    const bootstrap = async () => {
      const selectedByCode: Record<string, number[]> = {};
      const symptomByCode: Record<string, any[]> = {};

      for (const code of watchedCodes) {
        const res = await getSymptomApi({
          schoolOid: school?.oid ?? null,
          symptomCategoryCode: code,
        });
        const list = res?.data?.result ?? [];
        symptomByCode[code] = list;
        selectedByCode[code] = list
          .map((item: any) => item.oid)
          .filter((oid: number) => detailOidSet.has(oid));
      }

      setSymptomListByCode((prev) => ({ ...prev, ...symptomByCode }));
      setSelectedSymptomBaseByCode((prev) => ({ ...prev, ...selectedByCode }));
    };

    bootstrap();
  }, [medicine?.sympDetailOids, watchedCodes, school?.oid]);

  const handleCheckboxChange = (code: string, checked: boolean) => {
    if (checked) {
      form.setValue('symptomCategoryCodeList', [...watchedCodes, code]);
      const all = symptomListByCode[code]?.map((item: any) => item.oid) ?? [];
      if (all.length > 0) {
        setSelectedSymptomBaseByCode((prev) => ({ ...prev, [code]: all }));
      } else {
        setSelectedSymptomBaseByCode((prev) => {
          const next = { ...prev };
          delete next[code];
          return next;
        });
      }
      return;
    }
    form.setValue(
      'symptomCategoryCodeList',
      watchedCodes.filter((c) => c !== code),
    );
    setSelectedSymptomBaseByCode((prev) => {
      const next = { ...prev };
      delete next[code];
      return next;
    });
  };

  const handleOpenSymptomDetail = async (
    code: string,
    checked: boolean,
    anchorRect?: DOMRect,
  ) => {
    if (!checked) {
      form.setValue(
        'symptomCategoryCodeList',
        watchedCodes.includes(code) ? watchedCodes : [...watchedCodes, code],
      );
    }

    if (!symptomListByCode[code]) {
      const res = await getSymptomApi({
        schoolOid: school?.oid ?? null,
        symptomCategoryCode: code,
      });
      const list = res?.data?.result ?? [];
      setSymptomListByCode((prev) => ({ ...prev, [code]: list }));
      setSelectedSymptomBaseByCode((prev) => {
        if (Object.prototype.hasOwnProperty.call(prev, code)) return prev;
        return {
          ...prev,
          [code]: list.map((item: any) => item.oid),
        };
      });
    }

    if (anchorRect) {
      const estimatedHeight = 240;
      const spaceAbove = anchorRect.top;
      const spaceBelow = window.innerHeight - anchorRect.bottom;
      const placement: 'top' | 'bottom' =
        spaceAbove >= estimatedHeight || spaceAbove > spaceBelow
          ? 'top'
          : 'bottom';
      const tooltipWidth = 340;
      const margin = 8;
      const clampedLeft = Math.max(
        margin,
        Math.min(anchorRect.left, window.innerWidth - tooltipWidth - margin),
      );
      setDetailPlacementByCode((prev) => ({ ...prev, [code]: placement }));
      setDetailPositionByCode((prev) => ({
        ...prev,
        [code]: {
          top:
            placement === 'bottom'
              ? anchorRect.bottom + margin
              : anchorRect.top - margin,
          left: clampedLeft,
        },
      }));
    }

    setOpenDetailCode((prev) => (prev === code ? null : code));
  };

  const getEffectiveSelectedOids = (code: string) => {
    const all = symptomListByCode[code]?.map((item: any) => item.oid) ?? [];
    const hasExplicitSelection = Object.prototype.hasOwnProperty.call(
      selectedSymptomBaseByCode,
      code,
    );
    return hasExplicitSelection ? (selectedSymptomBaseByCode[code] ?? []) : all;
  };

  const toggleDetailSymptom = (code: string, oid: number) => {
    const all = symptomListByCode[code]?.map((item: any) => item.oid) ?? [];
    const hasExplicitSelection = Object.prototype.hasOwnProperty.call(
      selectedSymptomBaseByCode,
      code,
    );
    const current = hasExplicitSelection
      ? selectedSymptomBaseByCode[code]
      : all;
    const next = current.includes(oid)
      ? current.filter((item) => item !== oid)
      : [...current, oid];
    setSelectedSymptomBaseByCode((prev) => ({ ...prev, [code]: next }));
  };

  useEffect(() => {
    if (!openDetailCode) return;
    const onDown = (e: MouseEvent) => {
      if (tooltipRef.current && tooltipRef.current.contains(e.target as Node))
        return;
      setOpenDetailCode(null);
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenDetailCode(null);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onEsc);
    };
  }, [openDetailCode]);

  const onSubmit = async (data: PatchMedicineOidApiForm) => {
    const requiredFields: (keyof PatchMedicineOidApiForm)[] = [
      'abbrName',
      'unit',
      'symptomCategoryCodeList',
    ];

    const hasEmpty = requiredFields.some((key) => {
      const value = data[key];
      if (Array.isArray(value)) return value.length === 0;
      return value === undefined || value === null || value === '';
    });

    if (hasEmpty) {
      handleModal({
        isOpen: true,
        title: '확인',
        contents:
          '약칭, 단위, 계통별 사용처는 필수 입력 항목입니다.\n다시 확인해주세요.',
        type: 'alert',
        depth: 3,
      });
      return;
    }

    const nextData: any = { ...data };
    const rawUsingAmount = String(data.usingAmount ?? '').trim();
    nextData.usingAmount = rawUsingAmount === '' ? null : rawUsingAmount;
    if (nextData.expireDate1 && nextData.expireDate2) {
      const d1 = dayjs(nextData.expireDate1);
      const d2 = dayjs(nextData.expireDate2);
      if (d1.isAfter(d2)) {
        nextData.expireDate1 = data.expireDate2;
        nextData.expireDate2 = data.expireDate1;
      }
    }
    const detailsByCode = { ...selectedSymptomBaseByCode };
    for (const code of data.symptomCategoryCodeList ?? []) {
      if (detailsByCode[code] && detailsByCode[code].length > 0) continue;
      const res = await getSymptomApi({
        schoolOid: school?.oid ?? null,
        symptomCategoryCode: code,
      });
      const list = res?.data?.result ?? [];
      detailsByCode[code] = list.map((item: any) => item.oid);
    }
    nextData.symptomBaseOidList = Array.from(
      new Set(
        Object.entries(detailsByCode)
          .filter(([code]) => data.symptomCategoryCodeList?.includes(code))
          .flatMap(([, oids]) => oids ?? []),
      ),
    );

    // 코드별 항목(oid, symptom명) 소스 결합: 캐시 우선, 없으면 조회
    const itemsByCode: Record<string, any[]> = {};
    for (const code of data.symptomCategoryCodeList ?? []) {
      if (symptomListByCode[code]) {
        itemsByCode[code] = symptomListByCode[code];
      } else {
        const res = await getSymptomApi({
          schoolOid: school?.oid ?? null,
          symptomCategoryCode: code,
        });
        itemsByCode[code] = res?.data?.result ?? [];
      }
    }

    // 선택된 oid에 매칭되는 증상명 수집
    nextData.symptomBaseNameList = Array.from(
      new Set(
        Object.entries(detailsByCode)
          .filter(([code]) => data.symptomCategoryCodeList?.includes(code))
          .flatMap(([code, oids]) => {
            const set = new Set(oids ?? []);
            const items = itemsByCode[code] ?? [];
            return items
              .filter((it: any) => set.has(it.oid))
              .map((it: any) => it.symptom);
          }),
      ),
    );

    patchMedicineOid(nextData, {
      onSuccess: (res) => {
        if (String(res?.data?.code) === '0000' && res?.status === 200) {
          handleModal({ isOpen: false, contents: '', type: '' });
        }
      },
    });
  };

  return (
    <div className='modal_body' style={{ overflow: 'visible' }}>
      <div className='modal_card_contents_wrap2 pd_14_15 mb-20px'>
        <span className='card_title' style={{ whiteSpace: 'nowrap' }}>
          약품명
        </span>
        <span className='point'>{medicine?.drugName}</span>
      </div>

      <div className='flex_row g-12px'>
        <div className='input_group'>
          <span>약칭</span>
          <input
            type='text'
            className='my_input h-44px'
            {...form.register('abbrName')}
          />
        </div>
        <div className='input_group w-fit'>
          <span>1회 사용량</span>
          <input
            type='text'
            className='my_input h-44px w-120px'
            {...form.register('usingAmount', {
              onChange: (e) => {
                const value = e.target.value;
                const filtered = value.replace(/[^0-9.]/g, '');
                const normalized = filtered.replace(/(\..*)\./g, '$1');
                form.setValue('usingAmount', normalized, {
                  shouldValidate: true,
                });
              },
            })}
          />
        </div>
        <div className='input_group w-fit'>
          <span>단위</span>
          {/* <SelectBox
            control={form.control}
            name='unit'
            className='w-120px'
            list={unitList}
          /> */}
          <input
            type='text'
            className='my_input h-44px w-120px'
            {...form.register('unit')}
          />
        </div>
      </div>

      <div className='input_group'>
        <span>사용기한(최대 2개 등록 가능)</span>
        <div className='flex_row g-12px usageGroupRow'>
          <div className='usageCard'>
            <span className='sub_text usageSubLabel'>사용기한 1</span>
            <div className='flex_row_center usageInline'>
              <div className='input_date_group'>
                <span className='date_icon' />
                <SingleDatepicker
                  className='my_input w-160px h-44px custom-input-form'
                  placeholder='날짜 선택'
                  value={form.watch('expireDate1') ?? ''}
                  onChange={(date) => {
                    form.setValue('expireDate1', date);
                  }}
                />
              </div>
              <span className='sub_text usageUntil'>까지</span>
            </div>
          </div>
          <div className='usageCard'>
            <span className='sub_text usageSubLabel'>사용기한 2</span>
            <div className='flex_row_center usageInline'>
              <div className='input_date_group'>
                <span className='date_icon' />
                <SingleDatepicker
                  className='my_input w-160px h-44px custom-input-form'
                  placeholder='날짜 선택'
                  value={form.watch('expireDate2') ?? ''}
                  onChange={(date) => {
                    form.setValue('expireDate2', date);
                  }}
                />
              </div>
              <span className='sub_text usageUntil'>까지</span>
            </div>
          </div>
        </div>
      </div>

      <div className='input_group'>
        <div className='flex_row_between_center'>
          <span className='input_span_title'>
            계통별 사용처<span className='sub_text'>(다중선택가능)</span>
          </span>
        </div>
        <div
          className='bg_wwrap mt-10px pd-20px'
          style={{ overflow: 'visible', position: 'relative' }}
        >
          <div className='checkbox_sec_grid2'>
            {sc?.map((item: GetCommcodeForm) => (
              <div
                className='checkbox_group'
                key={item.code}
                style={{ position: 'relative' }}
              >
                <input
                  type='checkbox'
                  className='my_checkbox'
                  id={`edit-${item.code}`}
                  checked={watchedCodes.includes(item.code)}
                  onChange={(e) =>
                    handleCheckboxChange(item.code, e.target.checked)
                  }
                />
                <label
                  htmlFor={`edit-${item.code}`}
                  className='popup_check_label'
                >
                  <span
                    className='pointer'
                    onClick={async (e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      const rect = (
                        e.currentTarget as HTMLSpanElement
                      ).getBoundingClientRect();
                      await handleOpenSymptomDetail(
                        item.code,
                        watchedCodes.includes(item.code),
                        rect,
                      );
                    }}
                  >
                    {item.codeValue}
                  </span>
                </label>
                {openDetailCode === item.code &&
                  createPortal(
                    <div
                      ref={tooltipRef}
                      style={{
                        position: 'fixed',
                        top: detailPositionByCode[item.code]?.top ?? 0,
                        left: detailPositionByCode[item.code]?.left ?? 0,
                        transform:
                          detailPlacementByCode[item.code] === 'top'
                            ? 'translateY(-100%)'
                            : 'none',
                        zIndex: 2147483647,
                        width: '340px',
                        maxHeight: '300px',
                        background: '#fff',
                        border: '1px solid #d9e2ec',
                        borderRadius: '8px',
                        padding: '12px 14px',
                        boxShadow: '0 8px 18px rgba(15, 23, 42, 0.12)',
                        display: 'flex',
                        flexDirection: 'column',
                      }}
                    >
                      <div
                        className='flex_row_between_center mb-8px'
                        style={{
                          borderBottom: '1px solid #eef2f7',
                          paddingBottom: '8px',
                        }}
                      >
                        <strong>{item.codeValue}</strong>
                        <button
                          type='button'
                          className='line'
                          style={{
                            width: '24px',
                            height: '24px',
                            borderRadius: '6px',
                            fontSize: '12px',
                            padding: 0,
                          }}
                          onClick={() => setOpenDetailCode(null)}
                        >
                          X
                        </button>
                      </div>
                      <div
                        className='flex_row_between_center mb-8px'
                        style={{ gap: '8px' }}
                      >
                        <div className='sub_text'>
                          선택 {getEffectiveSelectedOids(item.code).length}/
                          {symptomListByCode[item.code]?.length ?? 0}
                        </div>
                        <div className='flex_row' style={{ gap: '6px' }}>
                          <button
                            type='button'
                            className='line'
                            style={{
                              height: '26px',
                              padding: '0 8px',
                              fontSize: '12px',
                              borderRadius: '6px',
                            }}
                            onClick={() => {
                              const all =
                                symptomListByCode[item.code]?.map(
                                  (sym: any) => sym.oid,
                                ) ?? [];
                              setSelectedSymptomBaseByCode((prev) => ({
                                ...prev,
                                [item.code]: all,
                              }));
                            }}
                          >
                            전체 선택
                          </button>
                          <button
                            type='button'
                            className='line'
                            style={{
                              height: '26px',
                              padding: '0 8px',
                              fontSize: '12px',
                              borderRadius: '6px',
                            }}
                            onClick={() =>
                              setSelectedSymptomBaseByCode((prev) => ({
                                ...prev,
                                [item.code]: [],
                              }))
                            }
                          >
                            전체 해제
                          </button>
                        </div>
                      </div>
                      <div
                        style={{
                          overflowY: 'auto',
                          maxHeight: '180px',
                          paddingRight: '4px',
                        }}
                      >
                        <div
                          style={{
                            display: 'grid',
                            gridTemplateColumns: '1fr 1fr',
                            columnGap: '10px',
                          }}
                        >
                          {(symptomListByCode[item.code] ?? []).map(
                            (sym: any) => (
                              <div
                                className='checkbox_group mb-6px'
                                key={sym.oid}
                              >
                                <input
                                  type='checkbox'
                                  className='my_checkbox'
                                  id={`edit-detail-${item.code}-${sym.oid}`}
                                  checked={getEffectiveSelectedOids(
                                    item.code,
                                  ).includes(sym.oid)}
                                  onChange={() =>
                                    toggleDetailSymptom(item.code, sym.oid)
                                  }
                                />
                                <label
                                  htmlFor={`edit-detail-${item.code}-${sym.oid}`}
                                  className='popup_check_label'
                                >
                                  {sym.symptom}
                                </label>
                              </div>
                            ),
                          )}
                        </div>
                      </div>
                    </div>,
                    document.body,
                  )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        className='flex_row_between_center'
        style={{ justifyContent: 'flex-end' }}
      >
        <TotalBtn
          btnText='수정 완료'
          className='color1 w-92px'
          onClick={form.handleSubmit(onSubmit)}
        />
      </div>
    </div>
  );
};

export default MedicineEditModal;

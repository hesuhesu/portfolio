import { useAtomValue } from 'jotai';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import SelectBox from '../../../../common/components/basic/SelectBox';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import { useModal } from '../../../../common/hooks/useModal';
import { schoolInfo, scInfo } from '../../../../common/state';
import { getSymptomApi } from '../../../../api/symptom';
// import SymptomDetailModal from './SymptomDetailModal';
import { GetCommcodeForm } from '../../../../interface/commcode';
import {
  defaultPostMedicineApiForm,
  GetMedicineListForm,
  PostMedicineApiForm,
} from '../../../../interface/medicine';
import { usePostMedicine } from '../../../../hooks/medicine/usePostMedicine';
import { useForm } from 'react-hook-form';
import SingleDatepicker from '../../../../common/components/datepicker/SingleDatepicker';
import { unitList } from '../../../../common/types';
import dayjs from 'dayjs';
import './MedicineRegister.css';

const MedicineRegisterModal = ({
  medicine,
  onSuccess,
}: {
  medicine: GetMedicineListForm;
  onSuccess?: () => void;
}) => {
  const sc = useAtomValue(scInfo);
  const school = useAtomValue(schoolInfo);
  const { handleModal } = useModal();

  const form = useForm<PostMedicineApiForm>({
    defaultValues: {
      ...defaultPostMedicineApiForm,
      schoolOid: school?.oid,
      bang1004ItemOid: String(medicine?.oid),
      abbrName: medicine?.abbrName || '',
    },
  });
  const { mutate: postMedicine } = usePostMedicine();

  const watchedCodes = form.watch('symptomCategoryCodeList', []);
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
  const tooltipRef = useRef<HTMLDivElement | null>(null);

  // const handleSymptomDetailModal = (symptom: GetCommcodeForm) => {
  //   handleModal({
  //     isOpen: true,
  //     title: '계통별 사용처 선택',
  //     width: '410px',
  //     contents: <SymptomDetailModal symptom={symptom} />,
  //     type: '',
  //     depth: 2,
  //   });
  // };
  const handleCheckboxChange = (code: string, checked: boolean) => {
    if (checked) {
      form.setValue('symptomCategoryCodeList', [...watchedCodes, code]);
      const all = symptomListByCode[code]?.map((item: any) => item.oid) ?? [];
      if (all.length > 0) {
        // 계통 체크 시 상세증상은 항상 전체선택
        setSelectedSymptomBaseByCode((prev) => ({ ...prev, [code]: all }));
      } else {
        // 목록 미로드 상태에서는 explicit 선택값을 제거해 기본(전체선택)으로 처리
        setSelectedSymptomBaseByCode((prev) => {
          const next = { ...prev };
          delete next[code];
          return next;
        });
      }
    } else {
      form.setValue(
        'symptomCategoryCodeList',
        watchedCodes.filter((c) => c !== code),
      );
      setSelectedSymptomBaseByCode((prev) => {
        const next = { ...prev };
        delete next[code];
        return next;
      });
    }
  };

  const handleOpenSymptomDetailModal = async (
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
      // 계통 체크 상태라면 상세는 항상 전체 선택
      setSelectedSymptomBaseByCode((prev) => ({
        ...prev,
        [code]: list.map((item: any) => item.oid),
      }));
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

  useEffect(() => {
    if (!openDetailCode) return;

    const handlePointerDown = (e: MouseEvent) => {
      if (tooltipRef.current && tooltipRef.current.contains(e.target as Node))
        return;
      setOpenDetailCode(null);
    };

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenDetailCode(null);
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [openDetailCode]);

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

  const toggleDetailAll = (code: string) => {
    const all = symptomListByCode[code]?.map((item: any) => item.oid) ?? [];
    const hasExplicitSelection = Object.prototype.hasOwnProperty.call(
      selectedSymptomBaseByCode,
      code,
    );
    const current = hasExplicitSelection
      ? selectedSymptomBaseByCode[code]
      : all;
    const next = current.length === all.length ? [] : all;
    setSelectedSymptomBaseByCode((prev) => ({ ...prev, [code]: next }));
  };

  const getEffectiveSelectedOids = (code: string) => {
    const all = symptomListByCode[code]?.map((item: any) => item.oid) ?? [];
    const hasExplicitSelection = Object.prototype.hasOwnProperty.call(
      selectedSymptomBaseByCode,
      code,
    );
    return hasExplicitSelection ? (selectedSymptomBaseByCode[code] ?? []) : all;
  };

  const onSubmit = async (data: PostMedicineApiForm) => {
    const requiredFields: (keyof PostMedicineApiForm)[] = [
      'abbrName',
      'unit',
      'symptomCategoryCodeList',
    ];

    const hasEmpty = requiredFields.some((key) => {
      const value = data[key];

      if (Array.isArray(value)) {
        return value.length === 0;
      }

      return value === undefined || value === null || value === '';
    });

    if (hasEmpty) {
      handleModal({
        isOpen: true,
        title: '확인',
        contents:
          '약칭, 단위, 계통별 사용처는 필수 입력 항목입니다.\n 다시 확인해주세요.',
        type: 'alert',
        depth: 2,
      });
      return;
    }

    const { expireDate1, expireDate2 } = data;

    if (expireDate1 && expireDate2) {
      const d1 = dayjs(expireDate1);
      const d2 = dayjs(expireDate2);

      // 역전되어 있으면 swap
      if (d1.isAfter(d2)) {
        data.expireDate1 = expireDate2;
        data.expireDate2 = expireDate1;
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

    const symptomBaseOidList = Array.from(
      new Set(
        Object.entries(detailsByCode)
          .filter(([code]) => data.symptomCategoryCodeList?.includes(code))
          .flatMap(([, oids]) => oids ?? []),
      ),
    );

    // 코드별 항목(oid, symptom명) 소스 결합: 기존 캐시 또는 방금 조회한 리스트 활용
    const itemsByCode: Record<string, any[]> = {};
    for (const code of data.symptomCategoryCodeList ?? []) {
      if (symptomListByCode[code]) {
        itemsByCode[code] = symptomListByCode[code];
      } else {
        // 위 루프에서 조회한 리스트를 활용하기 위해 재조회 (최소화 목적이지만, onSubmit의 정확성을 우선)
        const res = await getSymptomApi({
          schoolOid: school?.oid ?? null,
          symptomCategoryCode: code,
        });
        itemsByCode[code] = res?.data?.result ?? [];
      }
    }

    // 선택된 oid에 매칭되는 증상명 수집
    const symptomBaseNameList = Array.from(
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

    postMedicine(
      {
        ...data,
        symptomBaseOidList,
        symptomBaseNameList,
      },
      {
        onSuccess: (res) => {
          if (String(res?.data?.code) === '0000' && res?.status === 200) {
            onSuccess?.(); // 전체 약품 목록 refetch
          }
        },
      },
    );
  };

  return (
    <>
      <div className='modal_body' style={{ overflow: 'visible' }}>
        <div className='modal_card_contents_wrap2 pd_14_15 mb-20px'>
          <span className='card_title' style={{ whiteSpace: 'nowrap' }}>
            약품명
          </span>
          <span className='point'>{medicine?.name}</span>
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

                  // 숫자와 소수점만 허용
                  const filtered = value.replace(/[^0-9.]/g, '');

                  // 소수점은 하나만 허용
                  const normalized = filtered.replace(/(\..*)\./g, '$1');

                  form.setValue('usingAmount', normalized, {
                    shouldValidate: true,
                  });
                },
                pattern: {
                  value: /^[0-9]*\.?[0-9]*$/,
                  message: '숫자와 소수점만 입력 가능합니다.',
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
                    dateLimit={false}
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
                    dateLimit={false}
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
            <span className='sub_right_text'>
              해당 약품은 사용처에 등록한 곳에만 뜹니다.
            </span>
          </div>

          <div
            className='bg_wwrap mt-10px pd-20px '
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
                    id={item.code}
                    checked={watchedCodes.includes(item.code)}
                    onChange={(e) =>
                      handleCheckboxChange(item.code, e.target.checked)
                    }
                  />

                  <label htmlFor={item.code} className='popup_check_label'>
                    <span
                      className='pointer'
                      onClick={async (e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        const rect = (
                          e.currentTarget as HTMLSpanElement
                        ).getBoundingClientRect();
                        await handleOpenSymptomDetailModal(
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
                                    id={`detail-${item.code}-${sym.oid}`}
                                    checked={getEffectiveSelectedOids(
                                      item.code,
                                    ).includes(sym.oid)}
                                    onChange={() =>
                                      toggleDetailSymptom(item.code, sym.oid)
                                    }
                                  />
                                  <label
                                    htmlFor={`detail-${item.code}-${sym.oid}`}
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
        <div className='flex_row_between_center'>
          <div className='guide_text_wrap'>
            <div className='guide_icon'></div>
            <p>
              해당약품을 사용할 계통에 체크하면 학생 처치 시
              <br />
              자동등록되어 한번의 클릭으로 입력이 가능합니다.
            </p>
          </div>
          <TotalBtn
            btnText='등록 완료'
            className='color1 w-92px'
            onClick={form.handleSubmit(onSubmit)}
          />
        </div>
      </div>
    </>
  );
};

export default MedicineRegisterModal;

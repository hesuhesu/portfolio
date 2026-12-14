import React, { useEffect, useMemo, useState } from 'react';
import ReusableModal, {
  ModalHeader,
} from '../../../../common/components/modal/ReusableModal';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import EmptyTr from '../../../../common/components/EmptyTr';
import { GetWorkerForm, PostWorkerApiForm } from '../../../../interface/worker';
import { getWorkerApi, postWorkerApi } from '../../../../api/worker';
import { useModal } from '../../../../common/hooks/useModal';
import { useQueryClient } from '@tanstack/react-query';

function buildKey(w: { category?: string; department?: string; name?: string; gender?: string }) {
  return [
    (w.category ?? '').trim(),
    (w.department ?? '').trim(),
    (w.name ?? '').trim(),
    (w.gender ?? '').trim(),
  ].join('|');
}

const CopyFromLastYearModal = ({
  isOpen,
  onClose,
  schoolOid,
  year,
}: {
  isOpen: boolean;
  onClose: () => void;
  schoolOid: number;
  year: string;
}) => {
  const { handleModal } = useModal();
  const qc = useQueryClient();
  const [loading, setLoading] = useState<boolean>(false);
  const [copying, setCopying] = useState<boolean>(false);
  const [prevYearList, setPrevYearList] = useState<(GetWorkerForm & { selected?: boolean })[]>([]);
  const [currKeySet, setCurrKeySet] = useState<Set<string>>(new Set());
  const prevYear = String(Number(year) - 1);

  useEffect(() => {
    if (!isOpen) return;
    const load = async () => {
      setLoading(true);
      try {
        const [prevRes, currRes] = await Promise.all([
          getWorkerApi({
            schoolOid,
            year: prevYear,
            target: '',
            name: '',
            state: '',
          }),
          getWorkerApi({
            schoolOid,
            year,
            target: '',
            name: '',
            state: '',
          }),
        ]);
        const prevList: GetWorkerForm[] = prevRes?.data?.result ?? [];
        const currList: GetWorkerForm[] = currRes?.data?.result ?? [];
        setPrevYearList(prevList.map((w) => ({ ...w, selected: false })));
        setCurrKeySet(new Set(currList.map((w) => buildKey(w))));
      } catch (e) {
        handleModal({
          isOpen: true,
          title: '작년 명단 불러오기',
          contents: '전년도 명단을 불러오지 못했습니다.',
          type: 'alert',
        });
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [isOpen, schoolOid, year]);

  const selectableList = useMemo(() => {
    return prevYearList.map((w) => {
      const dup = currKeySet.has(buildKey(w));
      return { ...w, isDuplicate: dup };
    });
  }, [prevYearList, currKeySet]);

  const duplicateCount = useMemo(
    () => selectableList.filter((w) => w.isDuplicate).length,
    [selectableList],
  );
  const totalPrevCount = prevYearList.length;

  const allSelected =
    selectableList.length > 0 &&
    selectableList.every((w) => w.selected || w.isDuplicate);
  const someSelected =
    selectableList.some((w) => w.selected) && !allSelected;

  const toggleAll = () => {
    if (copying) return;
    const next = !allSelected;
    setPrevYearList((list) =>
      list.map((w) =>
        currKeySet.has(buildKey(w)) ? { ...w, selected: false } : { ...w, selected: next },
      ),
    );
  };

  const handleToggle = (idx: number) => {
    if (copying) return;
    setPrevYearList((list) =>
      list.map((w, i) => (i === idx ? { ...w, selected: !w.selected } : w)),
    );
  };

  const handleCopy = async () => {
    if (copying) return;
    const candidates = selectableList.filter((w) => w.selected && !w.isDuplicate);
    if (candidates.length === 0) {
      handleModal({
        isOpen: true,
        title: '작년 명단 복사',
        contents: '복사할 대상을 선택해주세요.',
        type: 'alert',
      });
      return;
    }
    const payload: PostWorkerApiForm[] = candidates.map((w) => ({
      schoolOid,
      category: (w.category ?? '') as any,
      idfyNo: w.idfyNo ?? '',
      name: w.name ?? '',
      gender: (w.gender ?? 'M') as 'M' | 'F',
      tocareYn: (w.tocareYn ?? 'N') === 'Y',
      year,
      caution: w.caution ?? '',
      healthMemo: w.healthMemo ?? '',
      type: typeof w.type === 'number' ? w.type : 0,
      class: w.department ?? '',
      className: w.department ?? '',
      department: w.department ?? '',
    }));

    try {
      setCopying(true);
      const res = await postWorkerApi({ list: payload } as any);
      const ok = String(res?.data?.code) === '0000' && res?.status === 200;
      if (ok) {
        qc.invalidateQueries({ queryKey: ['getWorker'] });
        qc.invalidateQueries({ queryKey: ['getWorkerCount'] });
        handleModal({
          isOpen: true,
          title: '작년 명단 복사',
          contents: `복사가 완료되었습니다.\n신규: ${payload.length}명`,
          type: 'alert',
          closeAction: onClose,
        });
      } else {
        handleModal({
          isOpen: true,
          title: '작년 명단 복사',
          contents: res?.data?.message ?? '복사에 실패했습니다.',
          type: 'alert',
        });
      }
    } catch (e: any) {
      handleModal({
        isOpen: true,
        title: '작년 명단 복사',
        contents: e?.message ?? '복사 중 오류가 발생했습니다.',
        type: 'alert',
      });
    } finally {
      setCopying(false);
    }
  };

  return (
    <ReusableModal isOpen={isOpen} onClose={onClose} width='1000px'>
      <ModalHeader>
        <>
          <h3 className='title'>
            전년도({prevYear}) 명단에서 선택 복사
            <div className='result_count'>
              <span className='point'>{totalPrevCount}</span>명
            </div>
          </h3>
          <button className='modal_closed' onClick={onClose}>
            <img
              alt='closed icon'
              src={`${import.meta.env.VITE_URL_PATH}/assets/icons/modal_closed-icon.svg`}
              className='intro_logo_img'
            />
          </button>
        </>
      </ModalHeader>
      <div className='modal_body'>
        {loading ? (
          <div
            className='loading-message'
            style={{
              width: '100%',
              minHeight: '300px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              textAlign: 'center',
              fontSize: '18px',
              fontWeight: 700,
            }}
          >
            전년도 명단을 불러오는 중입니다...
          </div>
        ) : (
          <>
            {copying && (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'rgba(255,255,255,0.6)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 2,
                }}
              >
                <div
                  className='loading-message'
                  style={{
                    padding: '12px 16px',
                    borderRadius: '8px',
                    background: '#fff',
                    boxShadow:
                      '0 2px 4px rgba(0,0,0,0.06), 0 8px 24px rgba(0,0,0,0.08)',
                    fontWeight: 800,
                    color: '#12b886',
                  }}
                >
                  선택한 항목을 복사하는 중입니다...
                </div>
              </div>
            )}
            <div className='my_table_wrap setting_table mb-20px'>
              <div className='print-area'>
                <table className='my_table basic_table pd-0'>
                  <colgroup>
                    <col style={{ width: '40px' }} />
                    <col style={{ width: '60px' }} />
                    <col style={{ width: '120px' }} />
                    <col style={{ width: '160px' }} />
                    <col style={{ width: '100px' }} />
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
                            if (el) el.indeterminate = someSelected && !allSelected;
                          }}
                          onChange={toggleAll}
                        />
                      </th>
                      <th>No.</th>
                      <th>교원/직원</th>
                      <th>학년-반</th>
                      <th>이름</th>
                      <th>성별</th>
                      <th>건강상태</th>
                      <th>주의사항</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectableList.length > 0 ? (
                      selectableList.map((w, idx) => (
                        <tr
                          key={w.oid}
                          style={
                            w.isDuplicate
                              ? {
                                  backgroundColor: '#f1f3f5',
                                  opacity: 0.7,
                                }
                              : undefined
                          }
                          title={w.isDuplicate ? '올해 명단과 중복되어 선택할 수 없습니다.' : undefined}
                        >
                          <td>
                            <input
                              type='checkbox'
                              className='my_checkbox'
                              checked={!!w.selected}
                              disabled={w.isDuplicate}
                              onChange={() => handleToggle(idx)}
                            />
                          </td>
                          <td>{idx + 1}</td>
                          <td>{w.category === 'T' ? '교원' : '직원'}</td>
                          <td>{w.department}</td>
                          <td>
                            <span>{w.name}</span>
                            {w.isDuplicate ? (
                              <span
                                style={{
                                  marginLeft: '8px',
                                  display: 'inline-block',
                                  padding: '2px 6px',
                                  borderRadius: '10px',
                                  background: '#fa5252',
                                  color: '#fff',
                                  fontSize: '11px',
                                  lineHeight: 1,
                                  verticalAlign: 'middle',
                                }}
                              >
                                중복
                              </span>
                            ) : null}
                          </td>
                          <td>{w.gender}</td>
                          <td>{w.healthMemo}</td>
                          <td>{w.caution}</td>
                        </tr>
                      ))
                    ) : (
                      <EmptyTr colSpan={8} />
                    )}
                  </tbody>
                </table>
              </div>
            </div>
            <div className='flex_row_between'>
              <div className='flex_row g-8px' title='올해 명단과 중복되는 항목 수'>
                <span style={{ color: '#fa5252', fontWeight: 700 }}>중복 {duplicateCount}건</span>
                <span style={{ color: '#666' }}> · 중복 항목은 자동으로 비활성화됩니다.</span>
              </div>
              <div className='flex_row g-8px'>
                <TotalBtn
                  btnText='취소'
                  className='line w-92px h-46px'
                  onClick={onClose}
                  disabled={copying}
                />
                <TotalBtn
                  btnText={copying ? '복사 중...' : '선택 복사'}
                  className='color1 w-100px h-46px'
                  onClick={handleCopy}
                  disabled={copying}
                />
              </div>
            </div>
          </>
        )}
      </div>
    </ReusableModal>
  );
};

export default CopyFromLastYearModal;


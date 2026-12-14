import { useMemo, useState } from 'react';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import { GetDiaryLogStatusForm } from '../../../../interface/diary';
import { usePopup } from '../../../home/main/hooks/usePopup';
import dayjs from 'dayjs';
import { usePatchDiaryLog } from '../../../../hooks/diary/usePatchDiaryLog';
import PictureUploadPopup from '../../../home/main/popups/PictureUploadPopup';
import { useModal } from '../../../../common/hooks/useModal';
import { useExcelDownload } from '../../../../common/hooks/useExcelDownload';
import { useFormContext } from 'react-hook-form';
import EmptyTr from '../../../../common/components/EmptyTr';
import { Tooltip } from 'react-tooltip';
import { usePrint } from '../../../../common/hooks/usePrint';
import { maskName } from '../../../../common/utils/maskName';
import { ellipsisName } from '../../../../common/utils/ellipsisName';
import {
  usageFormatDate,
  usageFormatTime,
} from '../../../../common/utils/usageDayTime';

const List = ({
  getDiaryLogStatus,
}: {
  getDiaryLogStatus: GetDiaryLogStatusForm[];
}) => {
  const { handleModal } = useModal();
  const { popups, openPopup, closePopup } = usePopup();
  const { printRef, handlePrint } = usePrint();

  // ✅ 선택된 OID 목록
  const [checkedList, setCheckedList] = useState<number[]>([]);

  // ✅ 전체 선택 여부
  const allChecked =
    getDiaryLogStatus?.length > 0 &&
    checkedList.length === getDiaryLogStatus?.length;

  const { getValues } = useFormContext<GetDiaryLogStatusForm>();

  const { mutate: patchDiaryLog } = usePatchDiaryLog();
  const { mutate: excelDownload } = useExcelDownload({
    apiName: 'getDiaryLogStatusExcelApi',
    depth: 2,
    name: '보건실 이용현황',
    format: 'xlsx',
  });

  // -----------------------------
  // 전체 선택/해제
  // -----------------------------
  const handleCheckAll = () => {
    if (allChecked) {
      setCheckedList([]); // 전체 해제
    } else {
      setCheckedList(getDiaryLogStatus?.map((i) => i.oid)); // 전체 선택
    }
  };

  // -----------------------------
  // 개별 선택/해제
  // -----------------------------
  const handleCheckItem = (oid: number) => {
    setCheckedList(
      (prev) =>
        prev.includes(oid)
          ? prev.filter((v) => v !== oid) // 선택 해제
          : [...prev, oid], // 선택
    );
  };

  // -----------------------------
  // 선택 삭제
  // -----------------------------
  const handleDelete = () => {
    if (checkedList.length === 0) {
      handleModal({
        isOpen: true,
        title: '알림',
        contents: '삭제할 보건실 이용현황을 선택해주세요.',
        type: 'alert',
      });
      return;
    }
    handleModal({
      isOpen: true,
      title: '보건실 이용현황 삭제',
      contents: '선택한 보건실 이용현황을 삭제하시겠습니까?',
      type: 'select',
      callback: () => {
        patchDiaryLog(checkedList, {
          onSuccess: (res) => {
            if (String(res?.data?.code) === '0000' && res?.status === 200) {
              setCheckedList([]); // 삭제 후 선택 목록 초기화
              return;
            }
          },
        }); // ← 선택된 oid 배열 전달
      },
    });
  };

  const [sortStates, setSortStates] = useState({
    sort1: null,
    sort2: null,
  });
  const sortedData = useMemo(() => {
    if (!getDiaryLogStatus) return [];

    let result = [...getDiaryLogStatus];

    if (sortStates.sort1) {
      result.sort((a, b) =>
        sortStates.sort1 === 'up'
          ? (a.grade + '-' + a.className).localeCompare(
              b.grade + '-' + b.className,
            )
          : (b.grade + '-' + b.className).localeCompare(
              a.grade + '-' + a.className,
            ),
      );
    }

    if (sortStates.sort2) {
      result.sort((a, b) =>
        sortStates.sort2 === 'up'
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name),
      );
    }

    return result;
  }, [getDiaryLogStatus, sortStates]);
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
        [column]: next,
      };
    });
  };
  const getSortClass = (column: keyof typeof sortStates) => {
    const state = sortStates[column];
    return state ? `sort sort_${state}_red` : 'sort sort_down';
  };

  const handleExcelDownload = () => {
    excelDownload(getValues());
  };
  // 작성자 집계
  const list = getDiaryLogStatus ?? [];

  const authorCount = list.reduce((acc: Record<string, number>, cur) => {
    const author = cur.author ?? cur.author ?? '-';
    acc[author] = (acc[author] || 0) + 1;
    return acc;
  }, {});

  const authorTooltipText = Object.entries(authorCount)
    .map(([name, count]) => `${name} ${count}명`)
    .join('\n');

  return (
    <>
      <Tooltip
        id='my-tooltip'
        place='bottom'
        opacity={1}
        noArrow={true}
        offset={-20}
        className='tooltip_wrap2 tail_top mw-auto'
      >
        <p className='t-center f-400' style={{ whiteSpace: 'pre-line' }}>
          {authorTooltipText}
        </p>
      </Tooltip>
      <section className='page_contents_wrap'>
        <h3 className='title mb-25px'>
          보건실 이용현황 목록
          <div className='result_count'>
            <span className='point'>{getDiaryLogStatus?.length ?? 0}</span>건
          </div>
        </h3>
        <div className='my_table_wrap drug_table2 mb-25px'>
          <div className='print-area health-usage-print' ref={printRef}>
            <div
              className='health-usage-print-header'
              style={{ display: 'none' }}
            >
              <h4>보건실 이용현황 목록</h4>
              <p>전체 {getDiaryLogStatus?.length ?? 0}건</p>
            </div>
            <table className='my_table basic_table pd-0'>
              <colgroup>
                <col style={{ width: '3.87%' }} />
                <col style={{ width: '3.87%' }} />
                <col style={{ width: '6.63%' }} />
                <col style={{ width: '9.94%' }} />
                <col style={{ width: '17.68%' }} />
                <col style={{ width: '26.52%' }} />
                <col style={{ width: '12.15%' }} />
                <col style={{ width: '4.42%' }} />
                <col style={{ width: '6.63%' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>
                    <input
                      type='checkbox'
                      className='my_checkbox'
                      checked={allChecked}
                      onChange={handleCheckAll}
                    />
                  </th>
                  <th>No.</th>
                  <th
                    className={getSortClass('sort1')}
                    onClick={() => toggleSort('sort1')}
                  >
                    <span>학년/반</span>
                  </th>
                  <th
                    className={getSortClass('sort2')}
                    onClick={() => toggleSort('sort2')}
                  >
                    <span>이름/성별</span>
                  </th>
                  <th>증상</th>
                  <th>처치 및 처방</th>
                  <th>일시</th>
                  <th>첨부</th>
                  <th data-tooltip-id='my-tooltip'>처치자</th>
                </tr>
              </thead>
              <tbody>
                {sortedData?.length > 0 ? (
                  sortedData?.map((item, index) => (
                    <tr>
                      <td>
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          checked={checkedList.includes(item.oid)}
                          onChange={() => handleCheckItem(item.oid)}
                        />
                      </td>
                      <td>{index + 1}</td>
                      <td>
                        {item.flag === 'S'
                          ? `${item.grade}-${item.className}`
                          : item.category === 'T'
                            ? '교원'
                            : '직원'}
                      </td>
                      <td
                        title={
                          item.name && item.name.length > 10 ? item.name : ''
                        }
                      >
                        <div className='flex_center'>
                          {item.specialYn === 'Y' && item.tocareYn === 'N' ? (
                            <span className='mark1' />
                          ) : item.specialYn === 'N' &&
                            item.tocareYn === 'Y' ? (
                            <span className='mark2' />
                          ) : item.specialYn === 'Y' &&
                            item.tocareYn === 'Y' ? (
                            <span className='mark3' />
                          ) : null}
                          {ellipsisName(item.name, 10)}/
                          {item.gender === 'M'
                            ? '남'
                            : item.gender === 'F'
                              ? '여'
                              : '기타'}
                        </div>
                      </td>
                      <td className='t-left'>
                        <div className='flex_row_center_wrap'>
                          <span className='add_text'>
                            {item.symptom ? item.symptom : '-'}
                            {/* <button className='delete_icon' /> */}
                          </span>
                        </div>
                      </td>
                      <td className='t-left'>
                        <div className='flex_row_center_wrap'>
                          <span className='add_text'>
                            {item.treatment ? item.treatment : '-'}
                            {/* <button className='delete_icon' /> */}
                          </span>
                        </div>
                      </td>
                      <td>
                        <b>{usageFormatDate(item?.date)}</b>{' '}
                        {usageFormatTime(item?.date)}
                      </td>
                      <td>
                        <button
                          className='btn_icon non-pointer'
                          onClick={(e) =>
                            openPopup(
                              'picture',
                              { x: e.clientX, y: e.clientY },
                              { ...item, diaryLogOid: item.oid },
                            )
                          }
                        >
                          <img
                            alt='icon'
                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/photo-icon-${item.imageList?.length > 0 ? 'active' : 'default'}.svg`}
                          />
                        </button>
                      </td>
                      <td>{item.author ? maskName(item.author) : '-'}</td>
                    </tr>
                  ))
                ) : (
                  <EmptyTr colSpan={9} />
                )}
              </tbody>
            </table>
          </div>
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
              onClick={handleExcelDownload}
            />
            <TotalBtn
              btnText='인쇄'
              className='line w-92px h-46px'
              onClick={handlePrint}
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default List;

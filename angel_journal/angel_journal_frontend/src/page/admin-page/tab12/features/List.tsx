import dayjs from 'dayjs';
import { useMemo, useRef, useState } from 'react';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import EmptyTr from '../../../../common/components/EmptyTr';
import { useModal } from '../../../../common/hooks/useModal';
import { usePrint } from '../../../../common/hooks/usePrint';
import { GetOwnerAdminSettingsSchoolWaitingForm } from '../../../../interface/owner-admin-settings';
import { usePostOwnerAdminSettingsSchoolDenyWaiting } from '../../../../hooks/owner-admin-settings/usePostOwnerAdminSettingsSchoolDenyWaiting';
import { usePostOwnerAdminSettingsSchoolAllowWaiting } from '../../../../hooks/owner-admin-settings/usePostOwnerAdminSettingsSchoolAllowWaiting';
import { postOwnerAdminSettingsSchoolAllowWaitingApi } from '../../../../api/owner-admin-settings';

const List = ({
  getOwnerAdminSettingsSchoolWaiting,
}: {
  getOwnerAdminSettingsSchoolWaiting: GetOwnerAdminSettingsSchoolWaitingForm[];
}) => {
  const { handleModal } = useModal();

  const { printRef, handlePrint } = usePrint();

  const [selected, setSelected] = useState<number[]>([]);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  // 반려
  const { mutate: postOwnerAdminSettingsSchoolDenyWaiting } =
    usePostOwnerAdminSettingsSchoolDenyWaiting();
  // 승인
  const { mutate: postOwnerAdminSettingSchoolAllowWaiting } =
    usePostOwnerAdminSettingsSchoolAllowWaiting();

  const [sortStates, setSortStates] = useState({
    sort1: null,
    sort2: null,
    sort3: null,
    sort4: null,
    sort5: null,
    sort6: null,
  });
  const sortedData = useMemo(() => {
    if (!getOwnerAdminSettingsSchoolWaiting) return [];

    let result = [...getOwnerAdminSettingsSchoolWaiting];

    if (sortStates.sort1) {
      result.sort((a, b) => {
        const n1 = a.schoolName ?? '';
        const n2 = b.schoolName ?? '';
        return sortStates.sort1 === 'up'
          ? n1.localeCompare(n2)
          : n2.localeCompare(n1);
      });
    }

    // if (sortStates.sort2) {
    //   result.sort((a, b) => {
    //     const n1 = a.businessNum ?? '';
    //     const n2 = b.businessNum ?? '';
    //     return sortStates.sort2 === 'down'
    //       ? n1.localeCompare(n2)
    //       : n2.localeCompare(n1);
    //   });
    // }

    // if (sortStates.sort3) {
    //   result.sort((a, b) =>
    //     sortStates.sort3 === 'down' ? a.type - b.level : b.level - a.level,
    //   );
    // }

    // if (sortStates.sort4) {
    //   result.sort((a, b) =>
    //     sortStates.sort4 === 'down'
    //       ? a.loginCnt - b.loginCnt
    //       : b.loginCnt - a.loginCnt,
    //   );
    // }

    // if (sortStates.sort5) {
    //   result.sort((a, b) => {
    //     const d1 = dayjs(a.registDt).isValid()
    //       ? dayjs(a.registDt).valueOf()
    //       : 0;
    //     const d2 = dayjs(b.registDt).isValid()
    //       ? dayjs(b.registDt).valueOf()
    //       : 0;

    //     return sortStates.sort5 === 'down' ? d1 - d2 : d2 - d1;
    //   });
    // }

    // if (sortStates.sort6) {
    //   result.sort((a, b) => {
    //     const n1 = a.businessNum ?? '';
    //     const n2 = b.businessNum ?? '';
    //     return sortStates.sort6 === 'down'
    //       ? n1.localeCompare(n2)
    //       : n2.localeCompare(n1);
    //   });
    // }

    return result;
  }, [getOwnerAdminSettingsSchoolWaiting, sortStates]);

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
        sort5: null,
        sort6: null,
        [column]: next,
      };
    });
  };
  const getSortClass = (column: keyof typeof sortStates) => {
    const state = sortStates[column];
    return state ? `sort sort_${state}_red` : 'sort sort_down';
  };

  const allChecked =
    sortedData?.length > 0 && selected?.length === sortedData?.length;

  const toggleAll = () => {
    if (allChecked) setSelected([]);
    else setSelected(sortedData?.map((i) => i.oid) ?? []);
  };
  const toggleOne = (oid: number) => {
    setSelected((prev) =>
      prev.includes(oid) ? prev.filter((id) => id !== oid) : [...prev, oid],
    );
  };

  const handleDeny = () => {
    if (selected.length === 0) {
      handleModal({
        isOpen: true,
        title: '알림',
        contents: '거절할 학교를 선택해 주세요.',
        type: 'alert',
      });
      return;
    }
    handleModal({
      isOpen: true,
      title: '알림',
      contents: '선택한 학교 신청을 거부하시겠습니까?',
      type: 'select',
      callback: () => {
        postOwnerAdminSettingsSchoolDenyWaiting(selected, {
          onSuccess: (res) => {
            if (String(res?.data?.code) === '0000' && res?.status === 200) {
              setSelected([]);
              return;
            }
          },
        });
      },
    });
  };

  const handleAllow = () => {
    if (selected.length === 0) {
      handleModal({
        isOpen: true,
        title: '알림',
        contents: '승인할 학교를 선택해 주세요.',
        type: 'alert',
      });
      return;
    }
    handleModal({
      isOpen: true,
      title: '알림',
      contents: '선택한 학교 신청을 승인하시겠습니까?',
      type: 'select',
      callback: () => {
        postOwnerAdminSettingSchoolAllowWaiting(selected, {
          onSuccess: (res) => {
            if (String(res?.data?.code) === '0000' && res?.status === 200) {
              setSelected([]);
              return;
            }
          },
        });
      },
    });
  };

  return (
    <>
      <section className='page_contents_wrap'>
        <h3 className='title mb-25px'>
          승인 대기 학교 목록
          <div
            className={`result_count ${sortedData?.length >= 1000 ? 'w-80px' : ''}`}
          >
            <span className='point'>{sortedData?.length ?? 0}</span>건
          </div>
        </h3>
        <div className='my_table_wrap drug_table2 mb-25px'>
          <div className='print-area' ref={printRef}>
            <table className='my_table basic_table pd-0'>
              <colgroup>
                <col style={{ width: '35px' }} />
                <col style={{ width: '70px' }} />
                <col style={{ width: '200px' }} />
                <col style={{ width: '110px' }} />
                <col style={{ width: '110px' }} />
                <col style={{ width: '300px' }} />
                <col className='w_auto' />
                <col style={{ width: '60px' }} />
                <col className='w_auto' />
                <col style={{ width: '165px' }} />
                <col style={{ width: '165px' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>
                    <input
                      type='checkbox'
                      className='my_checkbox'
                      checked={allChecked}
                      onChange={toggleAll}
                    />
                  </th>
                  <th>No.</th>
                  <th
                    className={getSortClass('sort1')}
                    onClick={() => toggleSort('sort1')}
                  >
                    학교
                  </th>
                  <th
                    className={getSortClass('sort2')}
                    onClick={() => toggleSort('sort2')}
                  >
                    신청인 ID
                  </th>
                  <th>신청인 이름</th>
                  <th
                    className={getSortClass('sort3')}
                    onClick={() => toggleSort('sort3')}
                  >
                    학교분류
                  </th>
                  <th>주소</th>
                  <th>우편번호</th>
                  <th>전화번호</th>
                  <th>최초등록일자</th>
                  <th>최종수정일자</th>
                </tr>
              </thead>
              <tbody>
                {sortedData?.length > 0 ? (
                  sortedData?.map?.((item, index) => (
                    <tr
                      className='pointer'
                      onClick={() => toggleOne(item?.oid)}
                    >
                      <td
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleOne(item?.oid);
                        }}
                      >
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          checked={selected.includes(item?.oid)}
                          onChange={() => toggleOne(item?.oid)}
                        />
                      </td>
                      <td key={index}>{index + 1}</td>
                      <td>{item?.schoolName}</td>
                      <td>{item?.memberId ? item?.memberId : '-'}</td>
                      <td>{item?.name ? item?.name : '-'}</td>
                      <td>
                        {item.schoolSubList
                          ?.map((sub) => {
                            return sub === 'K'
                              ? '유치원'
                              : sub === 'E'
                                ? '초등학교'
                                : sub === 'M'
                                  ? '중학교'
                                  : sub === 'H'
                                    ? '고등학교'
                                    : sub === 'S'
                                      ? '특수학교'
                                      : sub === 'C'
                                        ? '사업체'
                                        : sub === 'A'
                                          ? '병설'
                                          : '';
                          })
                          .join(', ')}
                      </td>
                      <td>{item?.addr1 + ' ' + item?.addr2}</td>
                      <td>{item?.zip}</td>
                      <td>{item?.roomTel}</td>
                      <td>
                        {item?.registDt
                          ? dayjs(item?.registDt).format('YYYY-MM-DD HH:mm:ss')
                          : '-'}
                      </td>
                      <td>
                        {item?.updateDt
                          ? dayjs(item?.updateDt).format('YYYY-MM-DD HH:mm:ss')
                          : '-'}
                      </td>
                    </tr>
                  ))
                ) : (
                  <EmptyTr colSpan={11} />
                )}
              </tbody>
            </table>
            <div ref={bottomRef}></div>
          </div>
        </div>

        <div className='flex_row_between'>
          <div className='flex_row g-20px'>
            {/* <TotalBtn
              btnText='선택 삭제'
              className='line w-95px h-46px'
              onClick={handleDelete}
            /> */}
            <div className='guide_text_wrap'>
              <div className='guide_icon' />
              <p>안내문구</p>
            </div>
          </div>

          <div className='flex_row g-10px'>
            <TotalBtn
              btnText='거절'
              className='excel w-92px h-46px'
              onClick={handleDeny}
              disabled={selected.length === 0}
            />
            <TotalBtn
              btnText='승인'
              className='account w-92px h-46px'
              onClick={handleAllow}
              disabled={selected.length === 0}
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default List;

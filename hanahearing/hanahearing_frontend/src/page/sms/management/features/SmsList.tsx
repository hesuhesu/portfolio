import dayjs from 'dayjs';
import { useAtomValue } from 'jotai';
import { useEffect, useState } from 'react';
import { useFormContext } from 'react-hook-form';
import EmptyTr from '../../../../common/component/EmptyTr';
import { PaginationMain } from '../../../../common/component/pagination/PaginationMain';
import { Toggle } from '../../../../common/component/toggle/Toggle';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import { useModal } from '../../../../common/hooks/useModal';
import { franchiseIdAtom } from '../../../../common/state';
import {
  GetSmsScheduledApiForm,
  GetSmsScheduledForm,
  GetSmsScheduledFormItem,
} from '../../interface/index';
import { useDeleteSmsScheduled } from '../hooks/useDeleteSmsScheduled';
import { usePostSmsScheduledAutoSend } from '../hooks/usePostSmsScheduledAutoSend';
import SortableTh from '../../../../common/component/table/SortableTh';
import { cycleListSortDir } from '../../../../common/utils/listSort';

const SmsList = ({
  getSmsDataList,
  searchParams,
  setSearchParams,
}: {
  getSmsDataList: GetSmsScheduledForm;
  searchParams: GetSmsScheduledApiForm;
  setSearchParams: React.Dispatch<React.SetStateAction<GetSmsScheduledApiForm>>;
}) => {
  const { control } = useFormContext<GetSmsScheduledApiForm>();
  const franchiseId = useAtomValue(franchiseIdAtom);
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const { mutate: postSmsScheduledAutoSend } = usePostSmsScheduledAutoSend();

  const [selectedItems, setSelectedItems] = useState<string[]>([]); // 선택된 index 리스트
  const { mutate: deleteSmsScheduled } = useDeleteSmsScheduled();
  const smsList = getSmsDataList?.dataList || [];

  const isAllChecked =
    smsList.length > 0 && selectedItems.length === smsList.length;

  const toggleSelectAll = () => {
    if (isAllChecked) {
      setSelectedItems([]);
    } else {
      const allIds = smsList.map((item) => item.msgId);
      setSelectedItems(allIds);
    }
  };

  const handleColumnSort = (sortKey: string) => {
    const next = cycleListSortDir(
      searchParams.sortBy,
      searchParams.sortDir,
      sortKey,
    );
    setSearchParams((prev) => ({
      ...prev,
      sortBy: next.sortBy,
      sortDir: next.sortDir,
      pageNo: 1,
    }));
  };

  const toggleSelectOne = (id: string) => {
    setSelectedItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleDetail = (item: GetSmsScheduledFormItem) => {
    if (
      item.type === 'R' ||
      item.type === 'N' ||
      item.type === 'D2' ||
      item.type === 'S'
    )
      goToNavigation(
        `customer/management/${item.customerIdString}?rs=${item.refId}`,
        {},
        false,
      );
    else if (item.type === 'D')
      goToNavigation(
        `customer/management/${item.customerIdString}?c=${item.refId}`,
        {},
        false,
      );
    else if (item.type === 'C' || item.type === 'W')
      goToNavigation(
        `customer/management/${item.customerIdString}?s=${item.refId}`,
        {},
        false,
      );
    else if (item.type === 'C2' || item.type === 'W2' || item.type === 'E')
      goToNavigation(
        `customer/management/${item.customerIdString}?ep=${item.refId}`,
        {},
        false,
      );
  };

  const handleShipmentCancel = () => {
    if (selectedItems.length === 0) {
      handleModal({
        isOpen: true,
        title: '취소 오류',
        contents: '취소할 항목을 선택해주세요.',
        type: 'error',
      });
      return;
    }
    console.log('선택된 항목:', selectedItems);

    handleModal({
      isOpen: true,
      title: '발송 취소',
      contents: '발송을 취소하시겠습니까?',
      type: 'warning',
      callback: () => {
        deleteSmsScheduled({
          msgIdList: selectedItems,
          franchiseId: franchiseId,
        });
        setSelectedItems([]); // 발송 취소 후 선택된 항목 초기화
      },
    });
  };

  const [toggle, setToggle] = useState<boolean | null>(null);

  useEffect(() => {
    if (getSmsDataList) setToggle(getSmsDataList?.isEnable);
  }, [getSmsDataList]);

  const handleToggleChange = (value: boolean) => {
    postSmsScheduledAutoSend({
      franchiseId: franchiseId,
      type: searchParams?.type,
      isEnable: value,
    });
  };

  return (
    <div className="card mycard">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center">
          <h3 className="card_heading mb-20px">SMS 목록</h3>
          <Toggle
            value={toggle}
            label="자동발송 활성화"
            disable={toggle === null}
            onChange={() => {
              handleToggleChange(!toggle);
            }}
          />
        </div>
        <div className="table_stats">
          검색 결과 <span>{getSmsDataList?.total ?? 0}</span>건
        </div>

        <div className="table_scroll mb-25px">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '80px' }} />
              <col style={{ width: '80px' }} />
              <col className="t-auto" />
              <col className="t-auto" />
              <col style={{ width: '140px' }} />
              <col style={{ width: '180px' }} />
              <col style={{ width: '180px' }} />
              <col style={{ width: '80px' }} />
              <col style={{ width: '80px' }} />
              <col style={{ width: '80px' }} />
            </colgroup>
            <thead>
              <tr>
                <th className="text-center">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    checked={isAllChecked}
                    onChange={toggleSelectAll}
                  />
                </th>
                <th>No.</th>
                <SortableTh
                  label="센터명"
                  sortKey="franchiseName"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="고객명"
                  sortKey="customerName"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="수신번호"
                  sortKey="receiverNumber"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="등록일시"
                  sortKey="createdAt"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="발송 예정일시"
                  sortKey="reserveAt"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="채널"
                  sortKey="sendChannel"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="상태"
                  sortKey="deleteFlag"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="해당건"
                  sortKey="type"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                />
              </tr>
            </thead>
            <tbody>
              {getSmsDataList?.dataList?.length > 0 ? (
                getSmsDataList?.dataList?.map((item, index) => {
                  const isSelected = selectedItems.includes(item.msgId);

                  return (
                    <tr
                      key={item.msgId}
                      className={isSelected ? 'grey' : ''}
                      style={{ cursor: 'pointer' }}
                      onClick={() => toggleSelectOne(item.msgId)} // ✅ 전체 tr 클릭 가능
                    >
                      <td
                        className="text-center"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {/* ✅ 클릭 이벤트 전파 방지 */}
                        <input
                          className="form-check-input"
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleSelectOne(item.msgId)}
                        />
                      </td>
                      <td className="text-center">
                        {(searchParams?.pageNo - 1) * 10 + index + 1}
                      </td>
                      <td className="text-center">{item.franchiseName}</td>
                      <td className="text-center">
                        {item.customerNameList?.[0]}
                      </td>
                      <td className="text-center">
                        {item.receiverNumber || '-'}
                      </td>
                      <td className="text-center">
                        {' '}
                        {item.createdAt
                          ? dayjs(item.createdAt).format('YYYY-MM-DD HH:mm:ss')
                          : '-'}
                      </td>
                      <td className="text-center">
                        {item.reserveAt
                          ? dayjs(item.reserveAt).format('YYYY-MM-DD HH:mm:ss')
                          : '-'}
                      </td>
                      <td className="text-center">
                        <span
                          className={`pill_status h-30px ${item.sendChannel === 'K' ? 'color-7' : 'color-2'}`}
                        >
                          {item.sendChannel === 'K' ? '카톡' : '문자'}
                        </span>
                      </td>
                      <td className="text-center">
                        <span
                          className={`pill_status h-30px ${item.deleteFlag === true ? 'color-3' : 'color-4'}`}
                        >
                          {item.deleteFlag === true ? '취소' : '예약'}
                        </span>
                      </td>
                      <td className="text-center">
                        {item.customerIdString && !item.deleteFlag ? (
                          <button
                            className="btn btn-light w-80px btn_xs m-auto"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDetail(item);
                            }} // ✅ 버튼 클릭 시 tr 클릭 방지
                          >
                            이동
                          </button>
                        ) : (
                          '-'
                        )}
                      </td>
                    </tr>
                  );
                })
              ) : (
                <EmptyTr />
              )}
            </tbody>
          </table>
        </div>

        <div className="row mt-25px">
          <div className="col-4"></div>
          <div className="col-4">
            <PaginationMain totalCount={getSmsDataList?.total || 0} />
          </div>
          <div className="col-4 d-flex align-items-center justify-content-end">
            <button
              className="btn btn-light color-4 w-90px btn_md ms-5px"
              onClick={handleShipmentCancel}
            >
              발송 취소
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SmsList;

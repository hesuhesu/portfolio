import Modal from 'react-bootstrap/Modal';
import PaginationSub from '../../../../../../../common/component/pagination/PaginationSub';
import {
  defaultInventoryHistoryMap,
  defaultInventoryStatusParam,
  InventoryElementType,
  InventoryStatusParamType,
} from '../../../../interface/inventory';
import InputSelectUc from '../../../../../../../common/component/fields/select/InputSelectUc';
import { useForm } from 'react-hook-form';
import { useEffect, useState } from 'react';
import useGetInventoryHistory from '../hooks/useGetInventoryHistory';
import EmptyTr from '../../../../../../../common/component/EmptyTr';
import usePostInventoryStatus from '../hooks/usePostInventoryStatus';
import dayjs from 'dayjs';
import { useAtomValue } from 'jotai/index';
import { jwtInfo } from '../../../../../../../common/state';
import InputTextUc from '../../../../../../../common/component/fields/text/InputTextUc';
import SortableTh from '../../../../../../../common/component/table/SortableTh';
import { cycleListSortDir } from '../../../../../../../common/utils/listSort';

interface Props {
  data: InventoryElementType;
}

export const InventoryHistoryInner = ({ data }: Props) => {
  const jwt = useAtomValue(jwtInfo);

  // 재고 상세(내역) 파라미터
  const [statusParam, setStatusParam] = useState<InventoryStatusParamType>(
    defaultInventoryStatusParam,
  );
  const form = useForm({
    defaultValues: statusParam,
  });

  // 재고 상세(내역) 데이터
  const { data: inventoryHistoryMapApiData } =
    useGetInventoryHistory(statusParam);
  const inventoryHistoryMap =
    inventoryHistoryMapApiData ?? defaultInventoryHistoryMap;

  // 재고 상세(내역) 파라미터 초기 세팅
  useEffect(() => {
    if (data && data.inventoryId != null) {
      const value = {
        ...defaultInventoryStatusParam,
        inventoryId: data.inventoryId,
        inventoryType: data.inventoryType,
        inventoryStatus: data.inventoryStatusIncoming,
        color: data.color,
        serialNumber: data.serialNumber ?? '',
      };

      setStatusParam(value);
      form.reset(value);
    }
  }, [data]);

  // 재고 상세(내역) 상태 변경
  const { mutate } = usePostInventoryStatus();

  // 저장 버튼 callback
  const btnSave = () => {
    mutate(form.getValues());
  };

  // 재고이력 — sortBy/sortDir를 API로 넘겨 전체 이력 서버 정렬
  const handleColumnSort = (sortKey: string) => {
    const next = cycleListSortDir(
      statusParam.sortBy,
      statusParam.sortDir,
      sortKey,
    );
    setStatusParam((prev) => ({
      ...prev,
      sortBy: next.sortBy,
      sortDir: next.sortDir,
      page: 1,
    }));
  };
  const sortedHistoryDatas = inventoryHistoryMap.datas.map((item) => ({
    ...item,
    transferLabel:
      item.fromCenterName != null || item.toCenterName != null
        ? `${item.fromCenterName ?? '-'} → ${item.toCenterName ?? '-'}`
        : '-',
  }));

  return (
    <>
      <Modal.Body>
        <div className="table_heading_modal">기본정보</div>
        <div className="mb-20px">
          <table className="table table-bordered my_table mb-20px w-100 mw-unset">
            <colgroup>
              <col style={{ width: '20%' }} />
              <col style={{ width: '23%' }} />
              <col style={{ width: '20%' }} />
              <col style={{ width: '18%' }} />
              <col style={{ width: '25%' }} />
            </colgroup>
            <thead>
              <tr>
                <th>S.No</th>
                <th>입고날짜</th>
                <th>색상</th>
                <th>구분</th>
                <th>상태</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="text-center px-5px">
                  <InputTextUc
                    control={form.control}
                    name={'serialNumber'}
                    className={'w-150px'}
                    disabled={jwt?.role === '1'}
                  />
                </td>
                <td className="text-center">
                  {dayjs(data.incomingDate).isValid() &&
                    dayjs(data.incomingDate).format('YYYY-MM-DD')}
                </td>
                <td className="text-center">
                  <InputTextUc
                    control={form.control}
                    name={'color'}
                    className={'w-150px'}
                  />
                </td>
                <td className="p-4px">
                  <InputSelectUc
                    control={form.control}
                    name={'inventoryType'}
                    className={'w-150px'}
                    disabled={jwt?.role === '1'}
                  >
                    <option value={'1'}>일반</option>
                    <option value={'2'}>T 전용</option>
                    <option value={'3'}>상담용</option>
                    <option value={'4'}>대여용</option>
                  </InputSelectUc>
                </td>
                <td className="text-center">{data.inventoryStatusSaleName}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="table_heading_modal">재고이력</div>

        <div className="table_scroll">
          <table className="table table-bordered my_table mw-unset">
            <colgroup>
              <col style={{ width: '10%' }} />
              <col style={{ width: '16%' }} />
              <col style={{ width: '16%' }} />
              <col style={{ width: '36%' }} />
              <col />
            </colgroup>
            <thead>
              <tr>
                <th>No.</th>
                <SortableTh
                  label="구분"
                  sortKey="inventoryTypeName"
                  activeSortBy={statusParam.sortBy}
                  activeSortDir={statusParam.sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="상태"
                  sortKey="inventoryStatusSaleName"
                  activeSortBy={statusParam.sortBy}
                  activeSortDir={statusParam.sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="이동"
                  sortKey="transferLabel"
                  activeSortBy={statusParam.sortBy}
                  activeSortDir={statusParam.sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="변경일시"
                  sortKey="updatedAt"
                  activeSortBy={statusParam.sortBy}
                  activeSortDir={statusParam.sortDir}
                  onSort={handleColumnSort}
                />
              </tr>
            </thead>
            <tbody>
              {sortedHistoryDatas.length === 0 ? (
                <EmptyTr colSpan={5} />
              ) : (
                sortedHistoryDatas.map((item, idx) => {
                  return (
                    <tr key={item.inventoryHistoryId ?? idx}>
                      <td className="text-center">{idx + 1}</td>
                      <td className="text-center">{item.inventoryTypeName}</td>
                      <td className="text-center">
                        {item.inventoryStatusSaleName}
                      </td>
                      <td className="text-center">{item.transferLabel}</td>
                      <td className="text-center">
                        {dayjs(item.updatedAt).isValid() &&
                          dayjs(item.updatedAt).format('YYYY-MM-DD')}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <PaginationSub
          totalCount={inventoryHistoryMap.total}
          currentPage={statusParam.page}
          onChangeCallback={(i) => setStatusParam({ ...statusParam, page: i })}
          limit={statusParam.size}
        />
      </Modal.Body>
      {jwt?.role !== '1' && (
        <Modal.Footer>
          <button
            className="btn btn-primary color-3 btn_sm w-60px"
            onClick={btnSave}
          >
            저장
          </button>
        </Modal.Footer>
      )}
    </>
  );
};

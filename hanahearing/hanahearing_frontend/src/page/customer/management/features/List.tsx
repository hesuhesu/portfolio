import EmptyTr from '../../../../common/component/EmptyTr';
import { PaginationMain } from '../../../../common/component/pagination/PaginationMain';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import { useModal } from '../../../../common/hooks/useModal';
import {
  CustomerItem,
  GetCustomerApiForm,
  GetCustomerForm,
} from '../interface';
import SmsSend from '../../mod/SmsSend';
import ExcelButton from '../../../../common/component/button/ExcelButton';
import { useAuthority } from '../../../../common/hooks/useAuthority';
import React, { useEffect, useState } from 'react';
import { franchiseIdAtom } from '../../../../common/state';
import { useAtomValue } from 'jotai';
import InputSelectUc from '../../../../common/component/fields/select/InputSelectUc';
import { useFormContext } from 'react-hook-form';
import { useSearchParams } from 'react-router-dom';
import SortableTh from '../../../../common/component/table/SortableTh';
import {
  applyListSortToSearchParams,
  cycleListSortDir,
} from '../../../../common/utils/listSort';
import CustomerNameWithAppBadge from './CustomerNameWithAppBadge';

const List = ({
  getCustomer,
  searchParams,
}: {
  getCustomer: GetCustomerForm;
  searchParams: GetCustomerApiForm;
}) => {
  const franchiseId = useAtomValue(franchiseIdAtom);
  const { control } = useFormContext<GetCustomerApiForm>();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const [, setUrlSearchParams] = useSearchParams();

  const handleColumnSort = (sortKey: string) => {
    setUrlSearchParams((prev) =>
      applyListSortToSearchParams(
        prev,
        cycleListSortDir(searchParams.sortBy, searchParams.sortDir, sortKey),
      ),
    );
  };

  // ✅ 선택된 customerId 목록 관리
  const [selectedMap, setSelectedMap] = useState<Map<number, CustomerItem>>(
    new Map(),
  );

  const toggleCheckbox = (customer: CustomerItem) => {
    setSelectedMap((prev) => {
      const newMap = new Map(prev);
      if (newMap.has(customer.customerId)) {
        newMap.delete(customer.customerId); // 체크 해제
      } else {
        newMap.set(customer.customerId, customer); // 체크
      }
      return newMap;
    });
  };

  const toggleAll = () => {
    if (!getCustomer?.list) return;

    const currentPageIds = getCustomer.list.map((c) => c.customerId);
    const isAllSelected = currentPageIds.every((id) => selectedMap.has(id));

    setSelectedMap((prev) => {
      const newMap = new Map(prev);

      if (isAllSelected) {
        // 현재 페이지만 해제
        currentPageIds.forEach((id) => newMap.delete(id));
      } else {
        // 현재 페이지 추가
        getCustomer.list.forEach((c) => newMap.set(c.customerId, c));
      }

      return newMap;
    });
  };

  const isAllChecked =
    getCustomer?.list?.length &&
    getCustomer.list.every((c) => selectedMap.has(c.customerId));

  const handleSearch = (i: number) =>
    goToNavigation(`customer/management/${i}`, {}, false);

  const handleSmsSend = () => {
    handleModal({
      isOpen: true,
      noHeader: true,
      className: 'my_modal send_text',
      modalSize: 'xl',
      contents: (
        <SmsSend
          franchiseId={Number(searchParams?.franchiseId)}
          selectData={Array.from(selectedMap.values())}
        />
      ),
      type: '',
      depth: 1,
    });
  };

  const handleRegister = () => goToNavigation('customer/register', {}, false);

  useEffect(() => {
    setSelectedMap(new Map());
  }, [franchiseId]);
  return (
    <div className="card mycard">
      <div className="card-body">
        <h3 className="card_heading mb-20px">고객 목록</h3>
        <div className="flex-center-between my-15px">
          <div className="table_stats">
            검색 결과 <span>{getCustomer?.totalCount}</span>건
          </div>
          <InputSelectUc className="w-100px" control={control} name={'limit'}>
            <option value="10">10줄</option>
            <option value="30">30줄</option>
            <option value="50">50줄</option>
            <option value="100">100줄</option>
          </InputSelectUc>
        </div>

        <div className="table_scroll mb-25px">
          <table className="table table-bordered my_table">
            <colgroup>
              {[
                <col key="c0" style={{ width: '50px' }} />,
                <col key="c1" style={{ width: '80px' }} />,
                <col key="c2" style={{ width: '20%' }} />,
                <col key="c3" style={{ width: '260px' }} />,
                <col key="c4" style={{ width: '140px' }} />,
                <col key="c5" style={{ width: '100px' }} />,
                <col key="c6" style={{ width: '160px' }} />,
                <col key="c7" style={{ width: '100px' }} />,
                <col key="c8" style={{ width: '100px' }} />,
              ]}
            </colgroup>
            <thead>
              <tr>
                <th className="text-center pointer" onClick={toggleAll}>
                  <input
                    className="form-check-input"
                    type="checkbox"
                    checked={!!isAllChecked}
                    readOnly
                  />
                </th>
                <th>No.</th>
                <SortableTh
                  label="센터명"
                  sortKey="centerName"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                <SortableTh
                  label="고객명"
                  sortKey="name"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                <SortableTh
                  label="생년월일"
                  sortKey="birth"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                <SortableTh
                  label="구분"
                  sortKey="type"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                <SortableTh
                  label="전화번호"
                  sortKey="defaultNumber"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                <SortableTh
                  label="정보동의"
                  sortKey="agreeType"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                <SortableTh
                  label="활성여부"
                  sortKey="isActive"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
              </tr>
            </thead>
            <tbody>
              {getCustomer?.list?.length > 0 ? (
                getCustomer?.list?.map((item, index) => (
                  <tr
                    onClick={() => handleSearch(item.customerId)}
                    style={{ cursor: 'pointer' }}
                  >
                    <td
                      className="text-center"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleCheckbox(item);
                      }}
                    >
                      <input
                        className="form-check-input"
                        type="checkbox"
                        checked={selectedMap.has(item.customerId)}
                        readOnly
                      />
                    </td>
                    <td className="text-center">
                      {(searchParams?.pageNo - 1) *
                        (Number(searchParams?.limit) || 10) +
                        index +
                        1}
                    </td>
                    <td className="text-center">{item.centerName}</td>
                    <td className="text-center">
                      <CustomerNameWithAppBadge
                        name={item.alias || item.name}
                        hasMoAppCode={item.hasMoAppCode}
                      />
                    </td>
                    <td className="text-center">{item.birth}</td>
                    <td className="text-center">
                      {item.type === '1'
                        ? '구매'
                        : item.type === '2'
                          ? '미구매'
                          : item.type === '3'
                            ? 'T 착용'
                            : ''}
                    </td>
                    <td className="text-center">{item.defaultNumber}</td>
                    <td className="text-center">
                      {item.agreeType != null ? '동의' : '미동의'}
                    </td>
                    <td className="text-center">
                      {String(item.isActive) === 'true' ? (
                        <span className="pill_status color-4">활성</span>
                      ) : (
                        <span className="pill_status color-3">비활성</span>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <EmptyTr />
              )}
            </tbody>
          </table>
        </div>

        <div className="row mt-25px">
          <div className="col-2">
            {useAuthority('EXCEL') && (
              <ExcelButton
                type="C"
                payload={{
                  franchiseId: Number(searchParams?.franchiseId),
                  nameKeyword: searchParams?.nameKeyword,
                  typeList: searchParams?.typeList.split(','),
                  isActive: searchParams?.isActive,
                  pageNo: searchParams?.pageNo,
                  limit: searchParams?.limit,
                }}
                disable={getCustomer?.list?.length === 0}
              />
            )}
          </div>
          <div className="col-8">
            <PaginationMain
              totalCount={getCustomer?.totalCount || 0}
              limit={Number(searchParams?.limit) || 10}
            />
          </div>
          <div className="col-2 d-flex align-items-center justify-content-end">
            <button
              className="btn btn-warning color-2 w-90px btn_md ms-5px"
              onClick={handleSmsSend}
            >
              문자 발송
            </button>
            <button
              className="btn btn-primary color-2 w-90px btn_md ms-5px"
              onClick={handleRegister}
            >
              고객 등록
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default List;

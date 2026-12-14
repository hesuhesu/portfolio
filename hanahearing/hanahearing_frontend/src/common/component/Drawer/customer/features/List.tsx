import React from 'react';
import Offcanvas from 'react-bootstrap/Offcanvas';
import EmptyTr from '../../../../../common/component/EmptyTr';
import dayjs from 'dayjs';
import useGoToNavigation from '../../../../../common/hooks/useGoNavigation';
import PaginationSub from '../../../pagination/PaginationSub';
import {
  GetCustomerApiForm,
  GetCustomerForm,
} from '../../../../../page/customer/management/interface';
import CustomerNameWithAppBadge from '../../../../../page/customer/management/features/CustomerNameWithAppBadge';

const List = ({
  getCustomer,
  searchParams,
  setSearchParams,
}: {
  getCustomer: GetCustomerForm;
  searchParams: GetCustomerApiForm;
  setSearchParams: React.Dispatch<React.SetStateAction<GetCustomerApiForm>>;
}) => {
  const { goToNavigation } = useGoToNavigation();
  const handleMoreClick = () => {
    goToNavigation(`customer/management`, {}, false);
  };
  const handleSearch = (i: number) =>
    goToNavigation(`customer/management/${i}`, {}, false);

  return (
    <Offcanvas.Body>
      <div className="myaccordion active mt-20px">
        <div className="myaccordion_header">
          <div className="card_heading">고객 목록</div>
          <div className="myaccordion_toolbar">
            <span
              className="sidebar_more_btn"
              style={{ cursor: 'pointer' }}
              onClick={handleMoreClick}
            >
              더보기
            </span>
          </div>
        </div>
        <div className="myaccordion_content light my_notices_sidebar">
          <table className="table table-bordered my_table mw-unset w-100">
            <colgroup>
              <col style={{ width: '60px' }} />
              <col style={{ width: '100px' }} />
              <col className="t-auto" />
              <col style={{ width: '85px' }} />
              <col style={{ width: '85px' }} />
              <col style={{ width: '85px' }} />
            </colgroup>
            <thead>
              <tr>
                <th>No.</th>
                <th>가맹점</th>
                <th>고객명</th>
                <th>생년월일</th>
                <th>구분</th>
                <th>활성여부</th>
              </tr>
            </thead>
            <tbody>
              {getCustomer?.list?.length > 0 ? (
                getCustomer?.list?.map((item, index) => (
                  <tr
                    style={{ cursor: 'pointer' }}
                    onClick={() => handleSearch(item.customerId)}
                  >
                    <td className="text-center">{index + 1}</td>
                    <td className="text-center">{item.centerName ?? '-'}</td>
                    <td className="text-center">
                      <CustomerNameWithAppBadge
                        name={item.alias || item.name}
                        hasMoAppCode={item.hasMoAppCode}
                      />
                    </td>
                    <td className="text-center">
                      {item.birth
                        ? dayjs(item.birth).format('YYYY.MM.DD')
                        : '-'}
                    </td>
                    <td className="text-center">
                      {item.type === '1'
                        ? '구매'
                        : item.type === '2'
                          ? '미구매'
                          : item.type === '3'
                            ? 'T 착용'
                            : ''}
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
          <div className="my-25px">
            <PaginationSub
              totalCount={getCustomer?.totalCount || 0}
              currentPage={searchParams?.pageNo || 1}
              onChangeCallback={(pageNo: number) =>
                setSearchParams({ ...searchParams, pageNo })
              }
            />
          </div>
        </div>
      </div>
    </Offcanvas.Body>
  );
};

export default List;

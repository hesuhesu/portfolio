import { useState } from 'react';
import { PaginationMain } from '../../../common/component/pagination/PaginationMain';
import PaginationSub from '../../../common/component/pagination/PaginationSub';
import { DeviceManagementFilter } from './DeviceManagementFilter';
import { DeviceTable } from './DeviceTable';
import { useGetInsuranceDeviceSearch } from './hooks/useGetInsuranceDeviceSearch';
import { useSearchParams } from 'react-router-dom';

export const DeviceManagement = () => {
  const { data } = useGetInsuranceDeviceSearch();
  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = Number(searchParams.get('page')) || 1;

  return (
    <div>
      <h3 className="page_title mb-20px">후기 적합관리 급여 청구</h3>
      <DeviceManagementFilter />
      <div className="card mycard">
        <div className="card-body">
          <h3 className="card_heading mb-20px">후기 적합관리 급여 청구 목록</h3>
          <div className="table_stats">
            검색 결과 <span>{data?.total ?? 0}</span>건
          </div>

          <DeviceTable />

          <div className="row mt-25px">
            <div className="col-4"></div>
            <div className="col-4">
              {/* <PaginationMain totalCount={data?.total ?? 0} /> */}
              <PaginationSub
                totalCount={data?.total || 0}
                onChangeCallback={(pageNo) => {
                  setSearchParams({
                    ...Object.fromEntries(searchParams),
                    page: String(pageNo),
                  });
                  // setSelectedChargeFranchise(null);
                }}
                currentPage={currentPage}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

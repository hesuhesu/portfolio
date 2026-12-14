import { useState } from 'react';
import { PaginationMain } from '../../../common/component/pagination/PaginationMain';
import PaginationSub from '../../../common/component/pagination/PaginationSub';
import { Filter } from './Filter';
import { Table } from './Table';
import { useGetInsuranceAccessorySearch } from './hooks/useGetInsuranceAccessorySearch';
import { useSearchParams } from 'react-router-dom';

export const Management = () => {
  const { data } = useGetInsuranceAccessorySearch();
  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = Number(searchParams.get('page')) || 1;

  return (
    <div>
      <h3 className="page_title mb-20px">보청기 구입 급여 청구</h3>
      <Filter />
      <div className="card mycard">
        <div className="card-body">
          <h3 className="card_heading mb-20px">보청기 구입 급여 청구 목록</h3>
          <div className="table_stats">
            검색 결과 <span>{data?.total ?? 0}</span>건
          </div>

          <Table />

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

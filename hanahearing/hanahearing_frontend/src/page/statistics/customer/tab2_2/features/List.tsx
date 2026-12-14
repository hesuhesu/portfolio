import { GetStatCustomerTaskFranchiseChartForm } from '../../../interface/customer';
import { BarChart5 } from '../../chart/BarChart5';

const List = ({
  data,
  sort,
  setSort,
}: {
  data: GetStatCustomerTaskFranchiseChartForm;
  sort: number;
  setSort: (sort: number) => void;
}) => {
  return (
    <>
      <div className="tab-content">
        <div className="d-flex align-items-start justify-content-between  mb-20px">
          <h3 className="card_heading">고객 통계</h3>
          <select
            name="categoryId"
            className="form-select w-110px"
            onChange={(e) => setSort(Number(e.target.value))}
          >
            <option value={0}>기본</option>
            <option value={1}>예약-오름차순</option>
            <option value={2}>예약-내림차순</option>
            <option value={3}>판매-오름차순</option>
            <option value={4}>판매-내림차순</option>
            <option value={5}>수리-오름차순</option>
            <option value={6}>수리-내림차순</option>
            <option value={7}>T-오름차순</option>
            <option value={8}>T-내림차순</option>
          </select>
        </div>

        <div className="sales_chart_wrap mb-0">
          {data?.dataList.length > 0 ? (
            <BarChart5 data={data?.dataList} />
          ) : (
            <div className="no_data_wrap">
              <img
                src={process.env.PUBLIC_URL + '/assets/icons/no_data_icon.png'}
                alt="no data icon"
              />
              <p>조회된 데이터가 없습니다.</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default List;

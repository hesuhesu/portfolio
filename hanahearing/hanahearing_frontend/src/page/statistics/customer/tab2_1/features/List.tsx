import { GetStatCustomerTaskDailyChartForm } from '../../../interface/customer';
import { BarChart4 } from '../../chart/BarChart4';

const List = ({
  data,
  sort,
  setSort,
}: {
  data: GetStatCustomerTaskDailyChartForm;
  sort: number;
  setSort: (sort: number) => void;
}) => {
  return (
    <>
      <div className="tab-content">
        <div className="d-flex align-items-start justify-content-between  mb-20px">
          <h3 className="card_heading">고객 통계</h3>
          <div
            className="btn-group my_textsubs_btns"
            role="group"
            aria-label="Basic outlined"
          >
            <button
              type="button"
              className={sort === 0 ? 'active' : ''}
              onClick={() => setSort(0)}
            >
              오름차순
            </button>
            <button
              type="button"
              className={sort === 1 ? 'active' : ''}
              onClick={() => setSort(1)}
            >
              내림차순
            </button>
          </div>
        </div>
        <div className="sales_chart_wrap mb-0">
          {data?.dataList.length > 0 ? (
            <BarChart4 data={data?.dataList} />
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

import { GetStatCustomerRegisterChartForm } from '../../../interface/customer';
import { BarChart3 } from '../../chart/BarChart3';

const List = ({
  sort,
  setSort,
  data,
}: {
  sort: number;
  setSort: (price: number) => void;
  data: GetStatCustomerRegisterChartForm;
}) => {
  return (
    <>
      <div className="tab-content">
        <div className="card mycard">
          <div className="card-body">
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
                  기본 정렬
                </button>
                <button
                  type="button"
                  className={sort === 1 ? 'active' : ''}
                  onClick={() => setSort(1)}
                >
                  오름차순
                </button>
                <button
                  type="button"
                  className={sort === 2 ? 'active' : ''}
                  onClick={() => setSort(2)}
                >
                  내림차순
                </button>
              </div>
            </div>

            <div className="sales_chart_wrap mb-0">
              {data?.dataList?.length > 0 ? (
                <BarChart3 data={data?.dataList} />
              ) : (
                <div className="no_data_wrap">
                  <img
                    src={
                      process.env.PUBLIC_URL + '/assets/icons/no_data_icon.png'
                    }
                    alt="no data icon"
                  />
                  <p>조회된 데이터가 없습니다.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default List;

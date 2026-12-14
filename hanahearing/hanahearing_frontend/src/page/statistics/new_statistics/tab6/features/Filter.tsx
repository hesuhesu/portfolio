import { useFormContext } from 'react-hook-form';
import RangeDatepicker from '../../../../../common/component/datepicker/RangeDatepicker';
import { GetNewStatisticsChartProfitAnalysisApiForm } from '../../../../../auto_interfaces/신규통계컨트롤러';

const Filter = ({
  onSubmit,
}: {
  onSubmit: (data: GetNewStatisticsChartProfitAnalysisApiForm) => void;
}) => {
  const { register, handleSubmit, watch, setValue } =
    useFormContext<GetNewStatisticsChartProfitAnalysisApiForm>();

  const startAt = watch('startAt');
  const endAt = watch('endAt');

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="filter_wrap lbl_120 mb-16px">
        <div className="d-flex align-items-center justify-content-between">
          <div className="row w-100">
            <div className="col-md-3 col-12">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  구분
                </label>
                <select
                  className="form-select w-200px"
                  {...register('division')}
                >
                  <option value="a">본부</option>
                  <option value="b">직영</option>
                  <option value="c">본사</option>
                </select>
              </div>
            </div>
            <div className="col-md-5 col-12">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  기간
                </label>
                <RangeDatepicker
                  format="month"
                  className={'w-135px'}
                  classNameEnd={'w-135px'}
                  showButtons={true}
                  value={String(startAt)}
                  valueEnd={String(endAt)}
                  onChange={(date) => setValue('startAt', date)}
                  onChangeEnd={(date) => setValue('endAt', date)}
                />
              </div>
            </div>
            <div className="col-md-3 col-12">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  월간/주간
                </label>
                <select
                  className="form-select w-100px"
                  {...register('periodType')}
                >
                  <option value="monthly">월간</option>
                  <option value="weekly">주간</option>
                </select>
              </div>
            </div>
          </div>
          <button
            className="btn btn-success color-2 w-80px btn_sm"
            type="submit"
            onClick={handleSubmit(onSubmit)}
          >
            <img
              src={process.env.PUBLIC_URL + '/assets/icons/icon_search.svg'}
              alt=""
            />
            검색
          </button>
        </div>
      </div>
    </form>
  );
};

export default Filter;

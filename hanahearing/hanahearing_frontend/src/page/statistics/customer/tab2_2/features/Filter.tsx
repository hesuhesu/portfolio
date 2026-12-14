import { useFormContext } from 'react-hook-form';
import RangeDatepicker from '../../../../../common/component/datepicker/RangeDatepicker';
import { GetStatCustomerTaskFranchiseChartApiForm } from '../../../interface/customer';

const Filter = ({
  onSubmit,
}: {
  onSubmit: (data: GetStatCustomerTaskFranchiseChartApiForm) => void;
}) => {
  const { handleSubmit, watch, setValue } =
    useFormContext<GetStatCustomerTaskFranchiseChartApiForm>();

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="filter_wrap lbl_120">
        <div className="d-flex align-items-center justify-content-between">
          <div className="row w-100">
            <div className="col-md-5 col-12">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  기간
                </label>
                <RangeDatepicker
                  className={'w-135px'}
                  classNameEnd={'w-135px'}
                  value={watch('startDate')}
                  valueEnd={watch('endDate')}
                  onChange={(value) => setValue('startDate', value)}
                  onChangeEnd={(value) => setValue('endDate', value)}
                  showButtons={true}
                />
              </div>
            </div>
          </div>
          <button className="btn btn-success color-2 w-80px btn_sm ms-20px">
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

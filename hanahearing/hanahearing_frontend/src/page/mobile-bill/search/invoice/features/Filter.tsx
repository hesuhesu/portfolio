import { useFormContext } from 'react-hook-form';
import RangeDatepicker from '../../../../../common/component/datepicker/RangeDatepicker';
import { GetHqInvoiceStatementApiForm } from '../../../interface/search';

const Filter = ({
  onSubmit,
}: {
  onSubmit: (data: GetHqInvoiceStatementApiForm) => void;
}) => {
  const { handleSubmit, getValues, watch, setValue } =
    useFormContext<GetHqInvoiceStatementApiForm>();

  return (
    <form
      className="filter_wrap mobile_f_wrapper"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="row">
        <div className="mobile_filter_wrap f-medium">
          <label htmlFor="" className="form-label frm_label">
            기간
          </label>
          <RangeDatepicker
            rangeWrapperClassName="mobile-date"
            format={'month'}
            className={'w-135px'}
            classNameEnd={'w-135px'}
            showButtons={true}
            value={watch('fromDate')}
            valueEnd={watch('toDate')}
            onChange={(date) => setValue('fromDate', date)}
            onChangeEnd={(date) => setValue('toDate', date)}
          />
        </div>
        <div className="frm_row d-flex justify-content-end mt-15px">
          <button className="btn btn-success color-2 w-80px btn_sm">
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

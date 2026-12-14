import RangeDatepicker from '../../../../../common/component/datepicker/RangeDatepicker';
import { useFormContext } from 'react-hook-form';
import { BillListSearchParamType } from '../../../interface/search';

interface Props {
  onSubmit: (data: BillListSearchParamType) => any;
}

export default function Filter({ onSubmit }: Props) {
  const { handleSubmit, getValues, watch, setValue } =
    useFormContext<BillListSearchParamType>();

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
            value={watch('startAt')}
            valueEnd={watch('endAt')}
            onChange={(date) => setValue('startAt', date)}
            onChangeEnd={(date) => setValue('endAt', date)}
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
}

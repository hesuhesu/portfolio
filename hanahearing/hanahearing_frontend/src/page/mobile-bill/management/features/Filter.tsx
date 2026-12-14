import { useForm } from 'react-hook-form';
import RangeDatepicker from '../../../../common/component/datepicker/RangeDatepicker';
import { useNavigate } from 'react-router-dom';
import {
  defaultFittingOrderManagementSearchFilterForm,
  FittingOrderManagementSearchFilterForm,
} from '../../interface/management';

const Filter = ({
  onSubmit,
}: {
  onSubmit: (data: FittingOrderManagementSearchFilterForm) => void;
}) => {
  const navigate = useNavigate();
  const { control, watch, setValue, handleSubmit } =
    useForm<FittingOrderManagementSearchFilterForm>({
      defaultValues: defaultFittingOrderManagementSearchFilterForm,
    });

  return (
    <form className="filter_wrap lbl_120" onSubmit={handleSubmit(onSubmit)}>
      <div className="row">
        <div className="col-md-5 col-12">
          <div className="frm_row">
            <label htmlFor="" className="form-label frm_label">
              기간
            </label>
            <RangeDatepicker
              className={'w-135px'}
              classNameEnd={'w-135px'}
              showButtons={true}
              value={watch('startDt')}
              valueEnd={watch('endDt')}
              onChange={(date) => setValue('startDt', date)}
              onChangeEnd={(date) => setValue('endDt', date)}
            />
          </div>
        </div>
        <div className="col-md-5 col-12"></div>
        <div className="col-md-2 col-12">
          <div className="frm_row d-flex justify-content-end">
            <button className="btn btn-success color-2 w-80px btn_sm ms-20px">
              <img
                src={process.env.PUBLIC_URL + '/assets/icons/icon_search.svg'}
                alt=""
              />
              검색
            </button>
          </div>
        </div>
      </div>
    </form>
  );
};

export default Filter;

import { useFormContext } from 'react-hook-form';
import RangeDatepicker from '../../../../../common/component/datepicker/RangeDatepicker';
import FranchiseSelectForFilter from '../../../../../common/component/franchiseSelect/FranchiseSelectForFilter';
import { FranchiseForm } from '../../../../franchise/interface/main';
import { GetStatTurnoverMergedApiForm } from '../../../interface/sales_revenue';

const Filter = ({
  onSubmit,
  getFranchise,
}: {
  onSubmit: (data: GetStatTurnoverMergedApiForm) => void;
  getFranchise: FranchiseForm[];
}) => {
  const { handleSubmit, watch, setValue } =
    useFormContext<GetStatTurnoverMergedApiForm>();

  const franchiseId = watch('franchiseId') ?? -1;

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="filter_wrap lbl_120">
        <div className="d-flex align-items-center justify-content-between">
          <div className="row w-100">
            <div className="col-md-3 col-12">
              <FranchiseSelectForFilter
                value={franchiseId}
                onChange={(v) => setValue('franchiseId', v)}
                franchiseList={getFranchise ?? []}
                label="가맹점"
                className="form-select w-200px"
                showAllOption={true}
              />
            </div>
            <div className="col-md-5 col-12">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  기간
                </label>
                <RangeDatepicker
                  className={'w-135px'}
                  classNameEnd={'w-135px'}
                  value={watch('startAt')}
                  valueEnd={watch('endAt')}
                  onChange={(value) => {
                    setValue('startAt', value);
                  }}
                  onChangeEnd={(value) => [setValue('endAt', value)]}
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

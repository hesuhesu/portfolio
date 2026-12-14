import { useFormContext } from 'react-hook-form';
import RangeDatepicker from '../../../../../common/component/datepicker/RangeDatepicker';
import FranchiseSelectForFilter from '../../../../../common/component/franchiseSelect/FranchiseSelectForFilter';
import { GetDepositApiForm } from '../../../interface/deposit';
import { FranchiseListForm } from '../../../../franchise/interface/main';

interface HeaderProps {
  onSubmit: (data: GetDepositApiForm) => void;
  getFranchise: FranchiseListForm[];
}

const Header = ({ onSubmit, getFranchise }: HeaderProps) => {
  const { getValues, setValue, handleSubmit, watch } =
    useFormContext<GetDepositApiForm>();

  const franchiseId = watch('franchiseId') ?? null;

  return (
    <div className="filter_wrap lbl_120">
      <div className="d-flex align-items-center justify-content-between">
        <div className="row w-100">
          <div className="col-md-3 col-12">
            <FranchiseSelectForFilter
              value={franchiseId}
              onChange={(v) => {
                setValue('franchiseId', v);
                void handleSubmit(onSubmit)();
              }}
              franchiseList={getFranchise ?? []}
              label="센터명"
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
                showButtons={true}
                value={getValues('startDate')}
                valueEnd={getValues('endDate')}
                onChange={(date) => setValue('startDate', date)}
                onChangeEnd={(date) => setValue('endDate', date)}
              />
            </div>
          </div>
        </div>

        <div className="d-flex align-items-center justify-content-between">
          <button
            className="btn btn-success color-2 w-80px btn_sm ms-20px px-0"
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
    </div>
  );
};

export default Header;

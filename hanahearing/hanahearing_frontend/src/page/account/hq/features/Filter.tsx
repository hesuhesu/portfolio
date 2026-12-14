import { useFormContext } from 'react-hook-form';
import { GetUserPendingHqApiForm } from '../../interface/hq';
import FranchiseSelectForFilter from '../../../../common/component/franchiseSelect/FranchiseSelectForFilter';
import type { FranchiseSelectOption } from '../../../../common/component/franchiseSelect/FranchiseSelectForFilter';

const Filter = ({
  onSubmit,
  getFranchise,
}: {
  onSubmit: (data: GetUserPendingHqApiForm) => void;
  getFranchise?: FranchiseSelectOption[];
}) => {
  const { handleSubmit, setValue, watch } =
    useFormContext<GetUserPendingHqApiForm>();

  return (
    <div className="filter_wrap lbl_120">
      <div className="row">
        <div className="col-md-6 col-12">
          <FranchiseSelectForFilter
            value={watch('franchiseId') ?? -1}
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
        <div className="col-md-6 col-12">
          <div className="frm_row d-flex justify-content-end">
            <button
              className="btn btn-success color-2 w-80px btn_sm ms-20px"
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
    </div>
  );
};

export default Filter;

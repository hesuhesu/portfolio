import { useAtomValue } from 'jotai';
import { useFormContext } from 'react-hook-form';
import { jwtInfo } from '../../../../../common/state';
import { QnAListApiForm } from '../../interface';
import FranchiseSelectForFilter from '../../../../../common/component/franchiseSelect/FranchiseSelectForFilter';
import type { FranchiseSelectOption } from '../../../../../common/component/franchiseSelect/FranchiseSelectForFilter';

const Filter = ({
  searchParams,
  setSearchParams,
  searchParamsNavigation,
  getFranchise,
}: {
  searchParams: QnAListApiForm;
  setSearchParams: React.Dispatch<React.SetStateAction<QnAListApiForm>>;
  searchParamsNavigation: (
    path: string,
    queryObj: Partial<Record<string, unknown>>,
    replace?: boolean,
  ) => void;
  getFranchise?: FranchiseSelectOption[];
}) => {
  const jwt = useAtomValue(jwtInfo);
  const { handleSubmit, setValue, watch } = useFormContext<QnAListApiForm>();

  const onSubmit = (data: QnAListApiForm) => {
    setSearchParams((prev) => ({
      ...prev,
      ...data,
      pageNo: 1,
    }));
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="filter_wrap lbl_120">
        <div className="d-flex align-items-center justify-content-between">
          <div className="row w-100 gap-1">
            {jwt?.role == '1' && (
              <div className="col-md-3 col-12">
                <FranchiseSelectForFilter
                  value={watch('franchiseId') ?? -1}
                  onChange={(v) => {
                    setValue('franchiseId', v);
                    void handleSubmit(onSubmit)();
                  }}
                  franchiseList={getFranchise ?? []}
                  label="센터명"
                  showAllOption={true}
                />
              </div>
            )}
          </div>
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
    </form>
  );
};

export default Filter;

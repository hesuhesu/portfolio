import { useMemo } from 'react';
import { useController, useFormContext } from 'react-hook-form';
import { GetNewStatisticsApiForm } from '../../../../../auto_interfaces/신규통계컨트롤러';
import RangeDatepicker from '../../../../../common/component/datepicker/RangeDatepicker';
import { NewGetFranchiseForm } from '../../../../franchise/interface/main';
import { useGetFranchise } from '../../../../franchise/main/hooks/useGetFranchise';

const Filter = ({
  onSubmit,
}: {
  onSubmit: (data: GetNewStatisticsApiForm) => void;
}) => {
  const { control, handleSubmit, watch, setValue } =
    useFormContext<GetNewStatisticsApiForm>();

  const { data: getFranchise = [] } = useGetFranchise();
  const franchiseList = getFranchise as NewGetFranchiseForm[];

  const { field: franchiseIdField } = useController({
    control,
    name: 'franchiseId',
  });

  const startAt = watch('startAt');
  const endAt = watch('endAt');

  const storeOptions = useMemo(() => {
    return (
      franchiseList
        ?.filter((f) => f.franchiseCode === 'HH' || f.franchiseCode == 'H')
        .map((f) => ({
          centerName: f.centerName,
          franchiseId: f.franchiseId,
        })) ?? []
    );
  }, [franchiseList]);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="filter_wrap lbl_120">
        <div className="flex-end-between">
          <div className="row w-100">
            <div className="col-md-3 col-12">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  점포명
                </label>
                <select
                  className="form-select w-200px"
                  value={
                    franchiseIdField.value === -1 ||
                    franchiseIdField.value === null ||
                    franchiseIdField.value === undefined
                      ? ''
                      : String(franchiseIdField.value)
                  }
                  onChange={(e) => {
                    const raw = e.target.value;
                    franchiseIdField.onChange(raw === '' ? -1 : Number(raw));
                    void handleSubmit(onSubmit)();
                  }}
                >
                  <option value="">전체</option>
                  {storeOptions?.map((store) => (
                    <option key={store.franchiseId} value={store.franchiseId}>
                      {store.centerName}
                    </option>
                  ))}
                </select>
              </div>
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
                  format={'month'}
                  value={startAt}
                  valueEnd={endAt}
                  onChange={(date) => {
                    setValue('startAt', date);
                  }}
                  onChangeEnd={(date) => {
                    setValue('endAt', date);
                  }}
                />
              </div>
            </div>
          </div>
          <div className="d-flex align-items-center justify-content-between">
            <button
              className="btn btn-success color-2 w-80px btn_sm ms-20px"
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
      </div>
    </form>
  );
};

export default Filter;

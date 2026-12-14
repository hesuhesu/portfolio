import { useFormContext } from 'react-hook-form';
import RangeDatepicker from '../../../../common/component/datepicker/RangeDatepicker';
import FranchiseSelectForFilter from '../../../../common/component/franchiseSelect/FranchiseSelectForFilter';
import { GetIncomingApiForm } from '../../interface/management';

interface ValuesForm {
  franchiseId: number | string;
  centerName: string;
}

const Filter = ({
  onSubmit,
  getFranchise,
}: {
  onSubmit: (data: GetIncomingApiForm) => void;
  getFranchise: ValuesForm[];
}) => {
  const { handleSubmit, setValue, watch, register } =
    useFormContext<GetIncomingApiForm>();

  const franchiseId = watch('franchiseId') ?? -1;

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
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
                className="form-select w-200px me-15px"
                showAllOption={true}
              />
            </div>
            <div className="col-md-5 col-12">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  입고 기간
                </label>
                <RangeDatepicker
                  className={'w-135px'}
                  classNameEnd={'w-135px'}
                  showButtons={true}
                  value={watch('fromDate')}
                  valueEnd={watch('toDate')}
                  onChange={(date) => setValue('fromDate', date)}
                  onChangeEnd={(date) => setValue('toDate', date)}
                />
              </div>
            </div>
            <div className="col-md-3 col-12">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  검색어
                </label>
                <input
                  type="text"
                  className="form-control w-200px"
                  placeholder="상품명/제조사"
                  {...register('keyword')}
                />
              </div>
            </div>
          </div>
        </div>

        <div
          className="d-flex align-items-center justify-content-between"
          style={{ marginTop: '15px' }}
        >
          <div className="row w-100">
            <div className="col-md-3 col-12">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  주문번호
                </label>
                <input
                  type="text"
                  className="form-control w-200px"
                  {...register('orderCode')}
                />
              </div>
            </div>
          </div>

          <button
            className="btn btn-success color-2 w-80px btn_sm"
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

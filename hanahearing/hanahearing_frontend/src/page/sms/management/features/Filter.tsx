import { useFormContext } from 'react-hook-form';
import RangeDatepicker from '../../../../common/component/datepicker/RangeDatepicker';
import {
  defaultGetSmsDataListApiForm,
  GetSmsDataListApiForm,
  GetSmsScheduledApiForm,
} from '../../interface/index';
import { FranchiseListForm } from '../../../franchise/interface/main';

const Filter = ({
  onSubmit,
}: {
  onSubmit: (data: GetSmsScheduledApiForm) => void;
}) => {
  const { register, setValue, handleSubmit, watch } =
    useFormContext<GetSmsScheduledApiForm>();

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="filter_wrap lbl_120">
        <div className="flex-end-between">
          <div className="row w-100">
            {/* <div className="col-md-3 col-12">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  센터명
                </label>
                <select
                  className="form-select w-200px"
                  {...register('franchiseId')}
                >
                  {getFranchiseUserIdFranchise?.map((item) => (
                    <option key={item.franchiseId} value={item.franchiseId}>
                      {item.centerName}
                    </option>
                  ))}
                </select>
              </div>
            </div> */}
            <div className="col-md-5 col-12">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  발송예정날짜
                </label>
                <RangeDatepicker
                  showButtons={true}
                  className="w-135px"
                  classNameEnd="w-135px"
                  value={watch('startAt')}
                  valueEnd={watch('endAt')}
                  onChange={(date) => setValue('startAt', date)}
                  onChangeEnd={(date) => setValue('endAt', date)}
                />
              </div>
            </div>
            <div className="col-md-5 col-12">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  검색어
                </label>
                <input
                  type="text"
                  className="form-control w-200px"
                  {...register('keyword')}
                />
                {/* <div className="form-check">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="flexCheckDefault1"
                    {...register('isCompleted')}
                  />
                  <label
                    className="form-check-label text-nowrap"
                    htmlFor="flexCheckDefault1"
                  >
                    완료건 제외
                  </label>
                </div> */}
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
    </form>
  );
};

export default Filter;

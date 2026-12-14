import { useFormContext } from 'react-hook-form';
import { GetSurveyApiForm } from '../../interface';
import RangeDatepicker from '../../../../../common/component/datepicker/RangeDatepicker';

const Filter = ({
  onSubmit,
}: {
  onSubmit: (data: GetSurveyApiForm) => void;
}) => {
  const { register, setValue, watch, handleSubmit } =
    useFormContext<GetSurveyApiForm>();
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="filter_wrap lbl_120">
        <div className="d-flex align-items-center justify-content-between">
          <div className="row w-100">
            <div className="col-md-5 col-12">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  설문 기간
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
                  설문 이름
                </label>
                <input
                  type="text"
                  className="form-control w-200px"
                  {...register('keyword')}
                />
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    value=""
                    id="flexCheckDefault1"
                    {...register('inProgressFlag')}
                  />
                  <label
                    className="form-check-label text-nowrap"
                    htmlFor="flexCheckDefault1"
                  >
                    진행중
                  </label>
                </div>
              </div>
            </div>
          </div>

          <div className="d-flex align-items-center justify-content-between">
            <button className="btn btn-success color-2 w-80px btn_sm ms-20px px-0">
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

import { useFormContext } from 'react-hook-form';
import RangeDatepicker from '../../../../../common/component/datepicker/RangeDatepicker';
import { PostBoardResourceListApiForm } from '../../interface';

const Filter = ({
  onSubmit,
}: {
  onSubmit: (data: PostBoardResourceListApiForm) => void;
}) => {
  const { register, setValue, watch, handleSubmit } =
    useFormContext<PostBoardResourceListApiForm>();

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="filter_wrap lbl_120">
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
                value={watch('startAt')}
                valueEnd={watch('endAt')}
                onChange={(date) => setValue('startAt', date)}
                onChangeEnd={(date) => setValue('endAt', date)}
              />
            </div>
          </div>
          <div className="col-md-3 col-12">
            <div className="frm_row">
              <label htmlFor="" className="form-label frm_label">
                작성자
              </label>
              <input
                type="text"
                className="form-control w-200px"
                {...register('keyword')}
              />
            </div>
          </div>
          <div className="col-md-4 col-12">
            <div className="frm_row">
              <label htmlFor="" className="form-label frm_label">
                제목 + 내용
              </label>
              <div className="frm_row d-flex justify-content-between w-100">
                <input
                  type="text"
                  className="form-control w-200px"
                  {...register('keyword2')}
                />
                <button className="btn btn-success color-2 w-80px btn_sm ms-20px">
                  <img
                    src={
                      process.env.PUBLIC_URL + '/assets/icons/icon_search.svg'
                    }
                    alt=""
                  />
                  검색
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};

export default Filter;

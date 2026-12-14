import { useFormContext } from 'react-hook-form';
import { PostBoardNoticeListApiForm } from '../../interface';
import RangeDatepicker from '../../../../../common/component/datepicker/RangeDatepicker';
import { NOTICE_CATEGORY_OPTIONS } from '../../constants/noticeCategoryOptions';

const Filter = ({
  onSubmit,
}: {
  onSubmit: (data: PostBoardNoticeListApiForm) => void;
}) => {
  const { register, setValue, watch, handleSubmit } =
    useFormContext<PostBoardNoticeListApiForm>();

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="filter_wrap lbl_120">
        <div className="row g-2">
          <div className="col-md-4 col-12">
            <div className="frm_row">
              <label htmlFor="" className="form-label frm_label">
                작성 일시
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
          <div className="col-md-2 col-12">
            <div className="frm_row">
              <label
                htmlFor="announcement-filter-category"
                className="form-label frm_label w-70px"
              >
                구분
              </label>
              <select
                id="announcement-filter-category"
                className="form-select w-100"
                {...register('category')}
              >
                <option value="">전체</option>
                {NOTICE_CATEGORY_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="col-md-3 col-12">
            <div className="frm_row">
              <label
                htmlFor="announcement-filter-keyword"
                className="form-label frm_label w-70px"
              >
                작성자
              </label>
              <input
                id="announcement-filter-keyword"
                type="text"
                className="form-control w-200px"
                {...register('keyword')}
              />
            </div>
          </div>
          <div className="col-md-3 col-12">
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

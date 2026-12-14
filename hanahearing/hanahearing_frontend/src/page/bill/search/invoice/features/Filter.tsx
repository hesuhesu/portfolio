import { useFormContext } from 'react-hook-form';
import RangeDatepicker from '../../../../../common/component/datepicker/RangeDatepicker';
import { GetHqInvoiceStatementApiForm } from '../../../interface/search';

const Filter = ({
  onSubmit,
}: {
  onSubmit: (data: GetHqInvoiceStatementApiForm) => void;
}) => {
  const { handleSubmit, getValues, watch, setValue } =
    useFormContext<GetHqInvoiceStatementApiForm>();

  // 검색은 버튼 클릭 시에만 실행(Enter로 인한 실수 제출 방지)
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <form className="filter_wrap lbl_120" onSubmit={handleFormSubmit}>
      <div className="row">
        <div className="col-md-5 col-12">
          <div className="frm_row">
            <label htmlFor="" className="form-label frm_label">
              기간
            </label>
            <RangeDatepicker
              format={'month'}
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
        <div className="col-md-5 col-12"></div>
        <div className="col-md-2 col-12">
          <div className="frm_row d-flex justify-content-end">
            <button
              type="button"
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

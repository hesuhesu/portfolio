import { useFormContext } from 'react-hook-form';
import RangeDatepicker from '../../../../common/component/datepicker/RangeDatepicker';
import FranchiseSelectForFilter from '../../../../common/component/franchiseSelect/FranchiseSelectForFilter';
import { GetHqInvoiceApiForm } from '../interface';

interface ValuesForm {
  franchiseId: number;
  centerName: string;
}

const Filter = ({
  onSubmit,
  getFranchise,
}: {
  onSubmit: (data: GetHqInvoiceApiForm) => void;
  getFranchise: ValuesForm[];
}) => {
  const { handleSubmit, watch, setValue, register } =
    useFormContext<GetHqInvoiceApiForm>();

  const franchiseId = watch('franchiseId');
  const valueForSelect =
    franchiseId === '' || franchiseId === null || franchiseId === undefined
      ? -1
      : Number(franchiseId);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="filter_wrap">
        <div className="row">
          <div className="col-md-3 col-12 my_filter_2_5">
            <FranchiseSelectForFilter
              value={valueForSelect}
              onChange={(v) => {
                setValue(
                  'franchiseId',
                  v === null || v === -1 ? '' : String(v),
                );
                void handleSubmit(onSubmit)();
              }}
              franchiseList={getFranchise ?? []}
              label="센터명"
              className="form-select w-200px"
              showAllOption={true}
            />
          </div>
          <div className="col-md-2 col-12">
            <div className="frm_row">
              <label htmlFor="" className="form-label frm_label">
                구분
              </label>
              <select className="form-select w-135px" {...register('type')}>
                <option value="0">전체</option>
                <option value="1">주문</option>
                <option value="2">수리</option>
                <option value="3">기타</option>
              </select>
            </div>
          </div>
          <div className="col-md-3 col-12">
            <div className="frm_row">
              <label htmlFor="" className="form-label frm_label">
                일자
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
        </div>
        <div className="row flex-center-between">
          <div className="col-md-3 col-3">
            <div className="frm_row">
              <label htmlFor="" className="form-label frm_label">
                검색어
              </label>
              <input
                type="text"
                className="form-control  w-200px"
                placeholder="브랜드/내용"
                {...register('keyword')}
              />
              <div className="form-check" style={{ marginLeft: '20px' }}>
                <input
                  className="form-check-input"
                  type="checkbox"
                  value=""
                  id="flexCheckDefault1"
                  {...register('isActive')}
                />
                <label className="form-check-label" htmlFor="flexCheckDefault1">
                  납부 완료 제외
                </label>
              </div>
            </div>
          </div>
          <div className="col-md-3 col-9">
            <div className="frm_row d-flex justify-content-end">
              <button className="btn btn-success color-2 w-80px btn_sm ms-20px">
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
    </form>
  );
};

export default Filter;

import { useFormContext } from 'react-hook-form';
import RangeDatepicker from '../../../../common/component/datepicker/RangeDatepicker';
import { GetIncentiveApiForm } from '../interface';
import DisplayNumber from '../../../../common/component/fields/number/DisplayNumber';
import { useAtomValue } from 'jotai';
import { franchiseNameAtom } from '../../../../common/state';

const Filter = ({
  onSubmit,
  getIncentiveTotal,
}: {
  onSubmit: (data: GetIncentiveApiForm) => void;
  getIncentiveTotal: number | null;
}) => {
  const franchiseName = useAtomValue(franchiseNameAtom);
  const { setValue, watch, handleSubmit } =
    useFormContext<GetIncentiveApiForm>();
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="box-branch">
        <div className="branch_name">
          <div>{franchiseName}</div>
          {/* <div className="warning_box">
            <img
              src={process.env.PUBLIC_URL + '/assets/icons/img_pop01.svg'}
              alt=""
            />
            미납금 납부 기한이 초과되어 주문이 제한될 수 있습니다.
          </div> */}
        </div>
        <div className="branch_text_2">
          <div>총 인센티브</div>
          <div>
            {getIncentiveTotal ? (
              <DisplayNumber
                value={Number(getIncentiveTotal)}
                className="old-color"
              />
            ) : (
              '-'
            )}
            <span className="ms-3px">원</span>
          </div>
        </div>
      </div>

      <div className="filter_wrap lbl_120">
        <div className="d-flex align-items-center justify-content-between">
          <div className="row w-100">
            {/* <div className="col-md-3 col-12">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  센터명
                </label>
                <select className="form-select w-200px">
                  <option>하나히어링 강남점</option>
                </select>
              </div>
            </div> */}
            <div className="col-md-5 col-12">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  요청일자
                </label>
                <RangeDatepicker
                  className={'w-135px'}
                  classNameEnd={'w-135px'}
                  showButtons={true}
                  value={watch('fromDate')}
                  valueEnd={watch('toDate')}
                  onChange={(date) => {
                    setValue('fromDate', date);
                  }}
                  onChangeEnd={(date) => {
                    setValue('toDate', date);
                  }}
                />
              </div>
            </div>
            {/* <div className="col-md-5 col-12 ms-20px">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  누적 인센티브 금액 :
                </label>
                <span
                  className="pill_status color-1 h-34px ms-20px"
                  role="button"
                  style={{ width: '300px', cursor: 'default' }}
                >
                  {getIncentiveTotal ? (
                    <DisplayNumber value={Number(getIncentiveTotal)} />
                  ) : (
                    '-'
                  )}
                </span>
              </div>
            </div> */}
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

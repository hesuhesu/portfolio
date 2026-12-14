import { SubmitHandler, useFormContext } from 'react-hook-form';
import dayjs from 'dayjs';
import RangeDatepicker from '../../../../../common/component/datepicker/RangeDatepicker';
import {
  PRODUCT_BULK_UPDATE_STATUS_OPTIONS,
  ProductBulkUpdateListSearchParamType,
} from '../../interface/list';

interface Props {
  onSubmit: SubmitHandler<ProductBulkUpdateListSearchParamType>;
}

/** 일괄적용 목록 검색 필터 (querystring 연동) */
export default function Filter({ onSubmit }: Props) {
  const { register, watch, setValue, handleSubmit } =
    useFormContext<ProductBulkUpdateListSearchParamType>();

  return (
    <form className="filter_wrap lbl_120" onSubmit={handleSubmit(onSubmit)}>
      <div className="flex-end-between">
        <div className="row w-100">
          <div className="col-md-3 col-12">
            <div className="frm_row">
              <label
                htmlFor="bulkUpdateStatus"
                className="form-label frm_label"
              >
                상태
              </label>
              <select
                id="bulkUpdateStatus"
                className="form-select w-300px"
                {...register('status')}
              >
                {PRODUCT_BULK_UPDATE_STATUS_OPTIONS.map((opt) => (
                  <option key={opt.value || 'all'} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="col-md-3 col-12">
            <div className="frm_row">
              <label htmlFor="" className="form-label frm_label">
                수행예정일
              </label>
              <RangeDatepicker
                className={'w-135px'}
                classNameEnd={'w-135px'}
                showButtons={false}
                value={watch('startDate') ?? ''}
                valueEnd={watch('endDate') ?? ''}
                onChange={(date) =>
                  setValue(
                    'startDate',
                    date ? dayjs(date).format('YYYY-MM-DD') : '',
                  )
                }
                onChangeEnd={(date) =>
                  setValue(
                    'endDate',
                    date ? dayjs(date).format('YYYY-MM-DD') : '',
                  )
                }
              />
            </div>
          </div>
          <div className="col-md-4 col-12">
            <div className="frm_row">
              <label
                htmlFor="bulkUpdateDescription"
                className="form-label frm_label"
              >
                설명
              </label>
              <input
                id="bulkUpdateDescription"
                type="text"
                className="form-control w-450px"
                placeholder="입력"
                {...register('description')}
              />
            </div>
          </div>
          <div className="col-md-4 col-12">
            <div className="frm_row">
              <label
                htmlFor="bulkUpdateKeyword"
                className="form-label frm_label"
              >
                검색어
              </label>
              <input
                id="bulkUpdateKeyword"
                type="text"
                className="form-control w-300px"
                placeholder="상품명/제조사"
                {...register('keyword')}
              />
            </div>
          </div>
        </div>
        <div className="d-flex align-items-center justify-content-between">
          <button
            type="submit"
            className="btn btn-success color-2 w-80px btn_sm ms-20px"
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
}

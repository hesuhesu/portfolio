import { useFormContext } from 'react-hook-form';
import RangeDatepicker from '../../../../common/component/datepicker/RangeDatepicker';
import FranchiseSelectForFilter from '../../../../common/component/franchiseSelect/FranchiseSelectForFilter';
import { GetOrdersFranchiseIdListApiForm } from '../../interface/management';
import InputCheckC from '../../../../common/component/fields/check/InputCheckC';

interface ValuesForm {
  franchiseId: number;
  centerName: string;
}

const Filter = ({
  onSubmit,
  getFranchise,
}: {
  onSubmit: (data: GetOrdersFranchiseIdListApiForm) => void;
  getFranchise: ValuesForm[];
}) => {
  const { register, handleSubmit, setValue, watch, getValues } =
    useFormContext<GetOrdersFranchiseIdListApiForm>();

  const franchiseId = watch('franchiseId') ?? -1;

  const handleFranchiseChange = (v: number | null) => {
    const newVal = v ?? -1;
    setValue('franchiseId', newVal);
    onSubmit({ ...getValues(), franchiseId: newVal, pageNo: 1 });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="filter_wrap mobile_f_wrapper">
        <div className="row">
          <div className="mobile_filter_wrap f-medium">
            <FranchiseSelectForFilter
              value={franchiseId}
              onChange={handleFranchiseChange}
              franchiseList={getFranchise ?? []}
              label="센터명"
              className="form-select w-200px"
              showAllOption={true}
            />
          </div>

          <div className="mobile_filter_wrap f-medium">
            <label htmlFor="" className="form-label frm_label">
              주문번호
            </label>
            <input
              type="text"
              className="form-control w-200px"
              {...register('orderCode')}
            />
          </div>

          <div className="mobile_filter_wrap f-medium">
            <label htmlFor="" className="form-label frm_label">
              입고 기간
            </label>
            <RangeDatepicker
              className={'w-135px'}
              classNameEnd={'w-135px'}
              showButtons={true}
              rangeWrapperClassName="frm_field input_date mobile-date"
              value={watch('fromDate')}
              valueEnd={watch('toDate')}
              onChange={(date) => setValue('fromDate', date)}
              onChangeEnd={(date) => setValue('toDate', date)}
            />
          </div>

          <div className="mobile_filter_wrap f-medium">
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

          <div className="mobile_filter_wrap f-medium frm_row d-flex justify-content-end">
            <InputCheckC
              wrapperClassName={'p-0'}
              options={[
                {
                  label: '보청기',
                  id: 'isPromotionCheck1',
                  checked: !!watch('hearingAidInclude'),
                  clickHandler: (flag) => setValue('hearingAidInclude', flag),
                },
              ]}
            />
            <InputCheckC
              options={[
                {
                  label: '보청기 외',
                  id: 'isPromotionCheck2',
                  checked: !!watch('hearingAidExclude'),
                  clickHandler: (flag) => setValue('hearingAidExclude', flag),
                },
              ]}
            />
          </div>
        </div>

        <div className="frm_row d-flex justify-content-end mt-15px">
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

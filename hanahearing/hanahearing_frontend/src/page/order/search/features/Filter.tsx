import { useFormContext } from 'react-hook-form';
import RangeDatepicker from '../../../../common/component/datepicker/RangeDatepicker';
import FranchiseSelectForFilter from '../../../../common/component/franchiseSelect/FranchiseSelectForFilter';
import { GetOrdersFranchiseIdListApiForm } from '../../interface/management';
import InputCheckC from '../../../../common/component/fields/check/InputCheckC';
import React from 'react';
import { jwtInfo } from '../../../../common/state';
import { useAtomValue } from 'jotai';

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
  const jwt = useAtomValue(jwtInfo);
  const { register, handleSubmit, setValue, watch } =
    useFormContext<GetOrdersFranchiseIdListApiForm>();

  const franchiseId = watch('franchiseId') ?? -1;

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="filter_wrap lbl_120">
        <div className="row">
          <div className="col-md-3 col-12">
            <FranchiseSelectForFilter
              value={franchiseId}
              onChange={(v) => setValue('franchiseId', v ?? -1)}
              franchiseList={getFranchise ?? []}
              label="센터명"
              className="form-select w-200px me-15px"
              showAllOption={jwt?.role === '1' || jwt?.role === '4'}
            />
          </div>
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
          <div className="col-md-5 col-12">
            <div className="frm_row">
              <label htmlFor="" className="form-label frm_label">
                입고 기간
              </label>
              <RangeDatepicker
                className={'w-135px'}
                classNameEnd={'w-135px'}
                showButtons={true}
                rangeWrapperClassName="frm_field input_date"
                value={watch('fromDate')}
                valueEnd={watch('toDate')}
                onChange={(date) => setValue('fromDate', date)}
                onChangeEnd={(date) => setValue('toDate', date)}
              />
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-md-6 col-12">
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
          <div className="col-md-4 col-12 d-flex justify-content-start align-items-center">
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
          <div className="col-md-2 col-12">
            <button
              className="btn btn-success color-2 w-80px btn_sm"
              type="submit"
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

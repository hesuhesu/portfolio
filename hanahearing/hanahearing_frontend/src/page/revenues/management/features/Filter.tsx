import React from 'react';
import { useFormContext } from 'react-hook-form';
import { RevenuesManagementListSearchParamType } from '../../interface/management';
import RangeDatepicker from '../../../../common/component/datepicker/RangeDatepicker';
import dayjs from 'dayjs';
import InputSelectUc from '../../../../common/component/fields/select/InputSelectUc';
import InputCheckC from '../../../../common/component/fields/check/InputCheckC';

interface Props {
  onSubmit: (data: RevenuesManagementListSearchParamType) => any;
}

export default function Filter({ onSubmit }: Props) {
  const { control, setValue, handleSubmit, watch } =
    useFormContext<RevenuesManagementListSearchParamType>();

  return (
    <form className="filter_wrap lbl_120" onSubmit={handleSubmit(onSubmit)}>
      <div className="row">
        <div className="col-12">
          <div className="frm_row">
            <label htmlFor="" className="form-label frm_label">
              기간
            </label>
            <RangeDatepicker
              format={'date'}
              className={'w-135px'}
              classNameEnd={'w-135px'}
              showButtons={true}
              value={watch().start}
              valueEnd={watch().end}
              onChange={(date) =>
                setValue('start', dayjs(date).format('YYYY-MM-DD'))
              }
              onChangeEnd={(date) =>
                setValue('end', dayjs(date).format('YYYY-MM-DD'))
              }
            />
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-md-6 col-12">
          <div className="frm_row">
            <label htmlFor="" className="form-label frm_label">
              매입종류
            </label>
            <InputSelectUc
              className={'w-200px'}
              control={control}
              name={'purchaseType'}
              value={watch('purchaseType') ?? ''}
              onChange={(e) => {
                const next = e.target.value;
                setValue('purchaseType', next === '' ? null : Number(next), {
                  shouldDirty: true,
                });
              }}
            >
              <option value={''}>전체</option>
              <option value={1}>인건비</option>
              <option value={2}>임대료</option>
              <option value={3}>운영비</option>
              <option value={4}>기기 및 장비</option>
              <option value={5}>마케팅 및 광고비</option>
              <option value={6}>통신비</option>
              <option value={7}>기타</option>
              <option value={8}>세금 및 보험</option>
              <option value={9}>상품</option>
            </InputSelectUc>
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
          <button className="btn btn-success color-2 w-80px btn_sm ms-20px">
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

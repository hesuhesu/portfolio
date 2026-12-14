import React from 'react';
import { SubmitHandler, useFormContext } from 'react-hook-form';
import { SaleListSearchParamType } from '../../interface';
import RangeDatepicker from '../../../../common/component/datepicker/RangeDatepicker';
import dayjs from 'dayjs';
import InputTextUc from '../../../../common/component/fields/text/InputTextUc';
import { useAtomValue } from 'jotai/index';
import { jwtInfo } from '../../../../common/state';
import InputCheckC from '../../../../common/component/fields/check/InputCheckC';
import FranchiseSelectForFilter from '../../../../common/component/franchiseSelect/FranchiseSelectForFilter';
import type { FranchiseSelectOption } from '../../../../common/component/franchiseSelect/FranchiseSelectForFilter';

interface Props {
  onSubmit: SubmitHandler<SaleListSearchParamType>;
  getFranchise?: FranchiseSelectOption[];
}

export default function Filter({ onSubmit, getFranchise }: Props) {
  const jwt = useAtomValue(jwtInfo);

  const { watch, setValue, handleSubmit, control } =
    useFormContext<SaleListSearchParamType>();

  const franchiseId = watch('franchiseId');
  const valueForSelect =
    franchiseId == null || franchiseId === '' || franchiseId === '-1'
      ? -1
      : Number(franchiseId);

  return (
    <form className="filter_wrap lbl_120" onSubmit={handleSubmit(onSubmit)}>
      {/* 본부용 판매조회 필터링 */}
      {jwt?.role === '1' ? (
        <div>
          <div className="row">
            <div className="col-md-3 col-12">
              <FranchiseSelectForFilter
                value={Number.isNaN(valueForSelect) ? -1 : valueForSelect}
                onChange={(v) =>
                  setValue(
                    'franchiseId',
                    v === null || v === -1 ? null : String(v),
                  )
                }
                franchiseList={getFranchise ?? []}
                label="센터명"
                showAllOption={true}
              />
            </div>
            <div className="col-md-9 col-12">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  판매 기간
                </label>
                <RangeDatepicker
                  format={'date'}
                  className={'w-135px'}
                  classNameEnd={'w-135px'}
                  showButtons={true}
                  value={watch().startDate}
                  valueEnd={watch().endDate}
                  onChange={(date) =>
                    setValue('startDate', dayjs(date).format('YYYY-MM-DD'))
                  }
                  onChangeEnd={(date) =>
                    setValue('endDate', dayjs(date).format('YYYY-MM-DD'))
                  }
                />
              </div>
            </div>
          </div>

          <div className="row mt-20px">
            <div className="col-md-6 col-12">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  검색어
                </label>
                <InputTextUc
                  className={'w-200px'}
                  control={control}
                  name={'keyword'}
                  placeholder={'고객명/상품명'}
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
      ) : (
        <div>
          <div className="row">
            <div className="col-12">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  판매 기간
                </label>
                <RangeDatepicker
                  format={'date'}
                  showButtons={true}
                  className={'w-135px'}
                  classNameEnd={'w-135px'}
                  value={watch().startDate}
                  valueEnd={watch().endDate}
                  onChange={(date) =>
                    setValue('startDate', dayjs(date).format('YYYY-MM-DD'))
                  }
                  onChangeEnd={(date) =>
                    setValue('endDate', dayjs(date).format('YYYY-MM-DD'))
                  }
                />
              </div>
            </div>
          </div>

          <div className="row mt-20px">
            <div className="col-md-6 col-12">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  검색어
                </label>
                <InputTextUc
                  className={'w-200px'}
                  control={control}
                  name={'keyword'}
                  placeholder={'고객명/상품명'}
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
      )}
    </form>
  );
}

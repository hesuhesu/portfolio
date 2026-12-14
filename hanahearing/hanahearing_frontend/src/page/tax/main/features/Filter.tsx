import { SubmitHandler, useFormContext } from 'react-hook-form';
import { TaxSearchSearchParamType } from '../../interface';
import React from 'react';
import RangeDatepicker from '../../../../common/component/datepicker/RangeDatepicker';
import dayjs from 'dayjs';
import FranchiseSelectForFilter from '../../../../common/component/franchiseSelect/FranchiseSelectForFilter';
import type { FranchiseSelectOption } from '../../../../common/component/franchiseSelect/FranchiseSelectForFilter';

interface Props {
  onSubmit: SubmitHandler<TaxSearchSearchParamType>;
  getFranchise?: FranchiseSelectOption[];
}

export default function Filter({ onSubmit, getFranchise }: Props) {
  const { setValue, handleSubmit, watch } =
    useFormContext<TaxSearchSearchParamType>();

  const franchiseId = watch('franchiseId');
  const num = Number(franchiseId);
  const valueForSelect =
    franchiseId === '-1' ||
    franchiseId === '' ||
    franchiseId === undefined ||
    franchiseId === null ||
    Number.isNaN(num)
      ? -1
      : num;

  return (
    <form className="filter_wrap lbl_120" onSubmit={handleSubmit(onSubmit)}>
      <div className="d-flex align-items-center justify-content-between">
        <div className="row w-100">
          <div className="col-md-3 col-12">
            <FranchiseSelectForFilter
              value={valueForSelect}
              onChange={(v) => {
                setValue(
                  'franchiseId',
                  v === null || v === -1 ? '-1' : String(v),
                );
                void handleSubmit(onSubmit)();
              }}
              franchiseList={getFranchise ?? []}
              label="센터명"
              showAllOption={true}
            />
          </div>
          <div className="col-md-5 col-12">
            <div className="frm_row">
              <label htmlFor="" className="form-label frm_label">
                발급 기간
              </label>
              <RangeDatepicker
                format={'date'}
                className={'w-135px'}
                classNameEnd={'w-135px'}
                showButtons={true}
                value={watch().startDt}
                valueEnd={watch().endDt}
                onChange={(date) =>
                  setValue('startDt', dayjs(date).format('YYYY-MM-DD'))
                }
                onChangeEnd={(date) =>
                  setValue('endDt', dayjs(date).format('YYYY-MM-DD'))
                }
              />
            </div>
          </div>
          <div className="col-md-4 col-12"></div>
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
    </form>
  );
}

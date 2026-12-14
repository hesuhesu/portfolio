import { string } from 'zod';
import RangeDatepicker from '../../../../../common/component/datepicker/RangeDatepicker';
import { useDynamicSearchParams } from '../../../../../common/hooks/useDynamicSearchParams';
import { useState } from 'react';
import {
  defaultGetNewStatisticsCommonApiForm,
  GetNewStatisticsCommonApiForm,
} from '../../../../../auto_interfaces/신규통계컨트롤러';
import { useFormContext } from 'react-hook-form';

const Filter = ({
  onSubmit,
}: {
  onSubmit: (data: GetNewStatisticsCommonApiForm) => void;
}) => {
  const { setValue, watch, handleSubmit } =
    useFormContext<GetNewStatisticsCommonApiForm>();

  const startAt = watch('startAt');
  const endAt = watch('endAt');

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="filter_wrap lbl_120">
        <div className="d-flex align-items-center justify-content-between">
          <div className="row w-100">
            <div className="col-md-5 col-12">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  기간
                </label>
                <RangeDatepicker
                  className={'w-135px'}
                  classNameEnd={'w-135px'}
                  showButtons={true}
                  format="month"
                  value={String(startAt)}
                  valueEnd={String(endAt)}
                  onChange={(date) =>
                    setValue('startAt', date, { shouldDirty: true })
                  }
                  onChangeEnd={(date) =>
                    setValue('endAt', date, { shouldDirty: true })
                  }
                />
              </div>
            </div>
          </div>
          <button
            className="btn btn-success color-2 w-80px btn_sm"
            type="submit"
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

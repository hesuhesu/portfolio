import { useFormContext } from 'react-hook-form';
import RangeDatepicker from '../../../../../common/component/datepicker/RangeDatepicker';
import InputCheckC from '../../../../../common/component/fields/check/InputCheckC';
import { GetStatTurnoverDualApiForm } from '../../../../statistics/interface/sales_revenue';

const Filter = ({
  onSubmit,
}: {
  onSubmit: (data: GetStatTurnoverDualApiForm) => void;
}) => {
  const { register, handleSubmit, watch, setValue } =
    useFormContext<GetStatTurnoverDualApiForm>();

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="filter_wrap lbl_120">
        <div className="d-flex align-items-center justify-content-between">
          <div className="row w-100">
            {/* <div className="col-md-3 col-12">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  가맹점
                </label>
                <select
                  className="form-select w-200px"
                  {...register('franchiseId')}
                >
                  {getFranchise?.map((franchise) => (
                    <option
                      key={franchise.franchiseId}
                      value={franchise.franchiseId}
                    >
                      {franchise.centerName}
                    </option>
                  ))}
                </select>
              </div>
            </div> */}
            <div className="col-md-7 col-12">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  기간
                </label>
                <div className="d-flex align-items-center">
                  <RangeDatepicker
                    className={'w-135px'}
                    classNameEnd={'w-135px'}
                    value={watch('startAt')}
                    valueEnd={watch('endAt')}
                    onChange={(value) => {
                      setValue('startAt', value);
                    }}
                    onChangeEnd={(value) => [setValue('endAt', value)]}
                    showButtons={true}
                  />
                  <div className="d-flex align-items-center ms-20px">
                    <InputCheckC
                      wrapperClassName="p-0 me-10px"
                      options={[
                        {
                          label: '보청기',
                          id: 'turnoverRowHearingAidInclude',
                          checked: !!watch('hearingAidInclude'),
                          clickHandler: (flag) =>
                            setValue('hearingAidInclude', flag),
                        },
                      ]}
                    />
                    <InputCheckC
                      wrapperClassName="p-0 me-10px"
                      options={[
                        {
                          label: '보청기 외',
                          id: 'turnoverRowHearingAidExclude',
                          checked: !!watch('hearingAidExclude'),
                          clickHandler: (flag) =>
                            setValue('hearingAidExclude', flag),
                        },
                      ]}
                    />
                    <InputCheckC
                      wrapperClassName="p-0"
                      options={[
                        {
                          label: '수리',
                          id: 'turnoverRowRepair',
                          checked: !!watch('repair'),
                          clickHandler: (flag) => setValue('repair', flag),
                        },
                      ]}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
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
};

export default Filter;

import { useFormContext } from 'react-hook-form';
import RangeDatepicker from '../../../../common/component/datepicker/RangeDatepicker';
import FranchiseSelectForFilter from '../../../../common/component/franchiseSelect/FranchiseSelectForFilter';
import { GetHqProcessHistoryApiForm } from '../interface';

interface ValuesForm {
  franchiseId: number;
  centerName: string;
}

interface UserForm {
  userId: number;
  name: string;
}

const Filter = ({
  onSubmit,
  getFranchise,
  getFranchiseFranchiseIdAllUsers,
}: {
  onSubmit: (data: GetHqProcessHistoryApiForm) => void;
  getFranchise: ValuesForm[];
  getFranchiseFranchiseIdAllUsers: UserForm[];
}) => {
  const { handleSubmit, watch, setValue, register } =
    useFormContext<GetHqProcessHistoryApiForm>();

  const franchiseId = watch('franchiseId') ?? '-1';

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="filter_wrap">
        <div className="row">
          <div className="col-md-3 col-12 my_filter_2_5">
            <FranchiseSelectForFilter
              value={franchiseId}
              onChange={(v) => {
                setValue('franchiseId', v === null ? '-1' : String(v));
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
                <option value="1">주문처리</option>
                <option value="2">반품처리</option>
                <option value="3">계정승인</option>
                <option value="4">1:1문의</option>
                <option value="5">청구서처리</option>
              </select>
            </div>
          </div>
          <div className="col-md-2 col-12">
            <div className="frm_row">
              <label htmlFor="" className="form-label frm_label">
                담당자
              </label>
              <select className="form-select w-135px" {...register('chargeId')}>
                <option value="">전체</option>
                {getFranchiseFranchiseIdAllUsers?.map((user) => (
                  <option key={user.userId} value={user.userId}>
                    {user.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="col-md-3 col-12" style={{ zIndex: 999 }}>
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
                onChange={(value) => {
                  setValue('fromDate', value);
                }}
                onChangeEnd={(valueEnd) => {
                  setValue('toDate', valueEnd);
                }}
              />
            </div>
          </div>
          <div className="col-md-3 col-12 my_filter_2_8">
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

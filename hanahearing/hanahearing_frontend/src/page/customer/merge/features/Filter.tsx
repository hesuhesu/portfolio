import { useFormContext } from 'react-hook-form';
import { GetCustomerMergeFranchiseIdApiForm } from '../interface';

const Filter = ({
  onSubmit,
}: {
  onSubmit: (data: GetCustomerMergeFranchiseIdApiForm) => void;
}) => {
  const { register, handleSubmit } =
    useFormContext<GetCustomerMergeFranchiseIdApiForm>();

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="filter_wrap lbl_120">
        <div className="row">
          <div className="col-md-4 col-12">
            <div className="frm_row">
              <label htmlFor="" className="form-label frm_label">
                검색어
              </label>
              <input
                type="text"
                className="form-control w-200px"
                {...register('keyword')}
              />
            </div>
          </div>
          <div className="col-md-8 col-12">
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

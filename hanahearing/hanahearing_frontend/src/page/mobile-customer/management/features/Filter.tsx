import { useFormContext, useWatch } from 'react-hook-form';
import { GetCustomerApiForm } from '../interface';

const Filter = ({
  onSubmit,
}: {
  onSubmit: (data: GetCustomerApiForm) => void;
}) => {
  const { register, setValue, getValues, handleSubmit, control } =
    useFormContext<GetCustomerApiForm>();

  const typeList = useWatch({ name: 'typeList', control }) || '';
  const selectedValues = typeList ? typeList.split(',') : [];

  const isActive = useWatch({ name: 'isActive', control }) || '';

  const handleCheckboxChange = (value: string) => {
    const current = getValues('typeList') || '';
    let currentList = current ? current.split(',') : [];

    if (currentList.includes(value)) {
      currentList = currentList.filter((v) => v !== value);
    } else {
      currentList.push(value);
    }

    const result = currentList.length > 0 ? currentList.join(',') : '';
    setValue('typeList', result, { shouldDirty: true, shouldValidate: true });
  };

  const handleActiveChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue('isActive', e.target.checked ? 'true' : '', {
      shouldDirty: true,
      shouldValidate: true,
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="filter_wrap mobile_f_wrapper">
        <div className="row">
          <div className="mobile_filter_wrap f-medium">
            <label htmlFor="" className="form-label frm_label">
              고객분류
            </label>
            <div className="mobile_filter_wrap f-medium frm_row d-flex justify-content-end">
              {[
                { label: '구매', value: '1' },
                { label: '미구매', value: '2' },
                { label: 'T 착용', value: '3' },
              ].map(({ label, value }) => {
                const isChecked = selectedValues.includes(value);

                return (
                  <div className="form-check" key={value}>
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id={`type-${value}`}
                      checked={isChecked}
                      onChange={() => handleCheckboxChange(value)}
                    />
                    <label
                      className="form-check-label"
                      htmlFor={`type-${value}`}
                    >
                      {label}
                    </label>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mobile_filter_wrap f-medium">
            <label htmlFor="" className="form-label frm_label">
              검색어
            </label>
            <input
              type="text"
              className="form-control w-200px"
              {...register('nameKeyword')}
            />
          </div>

          <div className="mobile_filter_wrap f-medium frm_row d-flex justify-content-end">
            <div className="d-flex">
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="flexCheckDefault1"
                  onChange={handleActiveChange}
                />
                <label className="form-check-label" htmlFor="flexCheckDefault1">
                  활성 고객만 조회
                </label>
              </div>
            </div>
          </div>
        </div>

        <div className="frm_row d-flex justify-content-end mt-15px">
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

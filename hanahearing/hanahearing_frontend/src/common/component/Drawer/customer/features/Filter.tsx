import { useFormContext, useWatch } from 'react-hook-form';
import { GetCustomerApiForm } from '../../../../../page/customer/management/interface';

interface FranchiseOption {
  franchiseId: number;
  centerName: string;
}

const Filter = ({
  onSubmit,
  getFranchise,
}: {
  onSubmit: (data: GetCustomerApiForm) => void;
  getFranchise?: FranchiseOption[];
}) => {
  const ALL_FRANCHISE_ID = 9999;
  const { register, setValue, getValues, handleSubmit, control } =
    useFormContext<GetCustomerApiForm>();

  const typeList = useWatch({ name: 'typeList', control }) || '';
  const selectedValues = typeList ? typeList.split(',') : [];

  const isActive = useWatch({ name: 'isActive', control }) || '';
  const selectedFranchiseId = useWatch({ name: 'franchiseId', control });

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

  const handleFranchiseChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const nextFranchiseId = Number(e.target.value);
    const nextIsAll = nextFranchiseId === ALL_FRANCHISE_ID;
    const nextIsRight = true;
    setValue('franchiseId', nextFranchiseId, {
      shouldDirty: true,
      shouldValidate: true,
    });
    setValue('all', nextIsAll ? true : undefined, {
      shouldDirty: true,
      shouldValidate: true,
    });
    setValue('right', nextIsRight, {
      shouldDirty: true,
      shouldValidate: true,
    });

    onSubmit({
      ...getValues(),
      franchiseId: nextFranchiseId,
      all: nextIsAll ? true : undefined,
      right: nextIsRight,
      pageNo: 1,
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div
        className="filter_wrap lbl_120 mt-20px"
        style={{ marginBottom: '0' }}
      >
        <div className="d-flex align-items-center justify-content-between">
          <div className="row w-100">
            <div className="col-md-12 col-12">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label w-70px">
                  검색어
                </label>
                <select
                  className="form-select w-160px me-15px"
                  value={String(selectedFranchiseId ?? '')}
                  onChange={handleFranchiseChange}
                >
                  <option value={ALL_FRANCHISE_ID}>전체</option>
                  {(getFranchise ?? [])
                    .filter(
                      (item) => Number(item.franchiseId) !== ALL_FRANCHISE_ID,
                    )
                    .map((item) => (
                      <option key={item.franchiseId} value={item.franchiseId}>
                        {item.centerName}
                      </option>
                    ))}
                </select>
                <input
                  type="text"
                  className="form-control w-160px"
                  {...register('nameKeyword')}
                />
              </div>
            </div>
          </div>
          <div className="frm_row d-flex justify-content-between">
            <div className="d-flex"></div>

            <button className="btn btn-success color-2 w-80px btn_sm">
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

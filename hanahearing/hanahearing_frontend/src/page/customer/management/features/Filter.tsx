import { useAtomValue } from 'jotai';
import { useFormContext, useWatch } from 'react-hook-form';
import { franchiseIdAtom, jwtInfo } from '../../../../common/state';
import { parseFranchiseIdsFromJwt } from '../../../../common/utils/franchiseAuth';
import { GetCustomerApiForm } from '../interface';

const Filter = ({
  onSubmit,
}: {
  onSubmit: (data: GetCustomerApiForm) => void;
}) => {
  const jwt = useAtomValue(jwtInfo);
  const headerFranchiseId = useAtomValue(franchiseIdAtom);
  const canViewAllFranchises = parseFranchiseIdsFromJwt(jwt).includes(9999);

  const { register, setValue, getValues, handleSubmit, control } =
    useFormContext<GetCustomerApiForm>();

  const franchiseIdWatch = useWatch({ name: 'franchiseId', control });

  const typeList = useWatch({ name: 'typeList', control }) || '';
  const selectedValues = typeList ? typeList.split(',') : [];

  const isActive = useWatch({ name: 'isActive', control }) || '';
  const term = useWatch({ name: 'term', control });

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

  const handleTermChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue('term', e.target.checked, {
      shouldDirty: true,
      shouldValidate: true,
    });
  };

  const handleAllFranchiseChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setValue('franchiseId', 9999, {
        shouldDirty: true,
        shouldValidate: true,
      });
      return;
    }
    setValue('franchiseId', headerFranchiseId ?? null, {
      shouldDirty: true,
      shouldValidate: true,
    });
  };

  const isAllFranchiseSearch = Number(franchiseIdWatch) === 9999;

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="filter_wrap lbl_120">
        <div className="d-flex align-items-center justify-content-between">
          <div className="row w-87">
            <div className="col-md-4 col-6">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  고객분류
                </label>
                <div className="d-flex gap-18px">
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
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="term-consent"
                      checked={!!term}
                      onChange={handleTermChange}
                    />
                    <label className="form-check-label" htmlFor="term-consent">
                      정보동의
                    </label>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-4 col-12">
              <div className="frm_row"></div>
            </div>
            <div className="col-md-4 col-12">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  검색어
                </label>
                <input
                  type="text"
                  className="form-control w-200px"
                  {...register('nameKeyword')}
                />
              </div>
            </div>
          </div>
          <div className="frm_row d-flex flex-row flex-nowrap justify-content-end align-items-center gap-3 flex-shrink-0">
            <div className="d-flex align-items-center flex-nowrap gap-18px">
              {canViewAllFranchises && (
                <div className="form-check flex-shrink-0">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="view-all-franchises"
                    checked={isAllFranchiseSearch}
                    onChange={handleAllFranchiseChange}
                  />
                  <label
                    className="form-check-label"
                    htmlFor="view-all-franchises"
                  >
                    전체 가맹점 조회
                  </label>
                </div>
              )}
              <div className="form-check flex-shrink-0">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="flexCheckDefault1"
                  checked={isActive === 'true'}
                  onChange={handleActiveChange}
                />
                <label className="form-check-label" htmlFor="flexCheckDefault1">
                  활성 고객만 조회
                </label>
              </div>
            </div>
            <button
              type="submit"
              className="btn btn-success color-2 w-80px btn_sm flex-shrink-0"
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

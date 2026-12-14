import { useAtomValue } from 'jotai';
import { useFormContext } from 'react-hook-form';
import { franchiseIdAtom, jwtInfo } from '../../../../common/state';
import { useGetFranchiseUserIdFranchise } from '../../../franchise/main/hooks/useGetFranchiseUserIdFranchise';
import { GetUserPendingFranchiseApiForm } from '../../interface/franchise';
import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

const Filter = ({
  onSubmit,
}: {
  onSubmit: (data: GetUserPendingFranchiseApiForm) => void;
}) => {
  const jwt = useAtomValue(jwtInfo);
  const franchiseId = useAtomValue(franchiseIdAtom);

  const { register, handleSubmit, setValue } =
    useFormContext<GetUserPendingFranchiseApiForm>();

  const franchiseIdField = register('franchiseId', { valueAsNumber: true });

  const { data: getFranchiseUserIdFranchise } = useGetFranchiseUserIdFranchise(
    Number(jwt?.userId),
  );
  const [urlParams] = useSearchParams();

  // URL에 센터가 있으면(뒤로가기·공유 링크) 그대로 둔다. 쿼리가 비었을 때만 글로벌 센터로 초기화
  useEffect(() => {
    if (!getFranchiseUserIdFranchise?.length) return;
    const inUrl = urlParams.get('franchiseId');
    if (inUrl !== null && inUrl !== '') return;
    if (franchiseId) {
      setValue('franchiseId', franchiseId);
    }
  }, [getFranchiseUserIdFranchise, urlParams, franchiseId, setValue]);

  return (
    <div className="filter_wrap lbl_120">
      <div className="row">
        <div className="col-md-6 col-12">
          <div className="frm_row">
            <label htmlFor="" className="form-label frm_label">
              센터명
            </label>
            <select
              className="form-select w-200px"
              {...franchiseIdField}
              onChange={(e) => {
                franchiseIdField.onChange(e);
                void handleSubmit(onSubmit)();
              }}
            >
              {getFranchiseUserIdFranchise?.map(
                (item: { franchiseId: number; centerName: string }) => (
                  <option key={item.franchiseId} value={item.franchiseId}>
                    {item.centerName}
                  </option>
                ),
              )}
            </select>
          </div>
        </div>
        <div className="col-md-6 col-12">
          <div className="frm_row d-flex justify-content-end">
            <button
              className="btn btn-success color-2 w-80px btn_sm ms-20px"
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
      </div>
    </div>
  );
};

export default Filter;

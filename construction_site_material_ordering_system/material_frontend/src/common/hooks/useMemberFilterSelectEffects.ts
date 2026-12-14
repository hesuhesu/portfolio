import { useEffect, useRef } from 'react';
import { useFormContext } from 'react-hook-form';
import { GetMemberApiForm } from '../../interface/member';

/** select 변경 시 API 재조회 */
export const useMemberFilterSelectEffects = (
  onSubmit: (data: GetMemberApiForm) => void,
) => {
  const { watch, handleSubmit } = useFormContext<GetMemberApiForm>();
  const teamId = watch('teamId');
  const gubun = watch('gubun');
  const viewPriceFilter = watch('viewPriceFilter');
  const skipInitialSubmitRef = useRef(true);
  const onSubmitRef = useRef(onSubmit);

  onSubmitRef.current = onSubmit;

  useEffect(() => {
    if (skipInitialSubmitRef.current) {
      skipInitialSubmitRef.current = false;
      return;
    }
    handleSubmit((data) => onSubmitRef.current(data))();
  }, [teamId, gubun, viewPriceFilter, handleSubmit]);

  return { teamId };
};

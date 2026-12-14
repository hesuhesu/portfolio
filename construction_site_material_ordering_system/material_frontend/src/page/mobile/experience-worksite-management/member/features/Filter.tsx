import { useFormContext } from 'react-hook-form';
import { useParams } from 'react-router-dom';
import CustomSelectUc from '../../../../../common/components/selectbox/CustomSelectUc';
import { useMemberFilterSelectEffects } from '../../../../../common/hooks/useMemberFilterSelectEffects';
import useGoToNavigation from '../../../../../common/hooks/useGoToNavigation';
import {
  buildMemberAffiliationFilterOptions,
  MEMBER_STATUS_FILTER_OPTIONS,
  MEMBER_VIEW_PRICE_FILTER_OPTIONS,
} from '../../../../../common/utils/memberManagementFilter';
import { useExperienceGetTeam } from '../../_local/worksiteLocalHooks';
import { GetMemberApiForm } from '../../../../../interface/member';

const Filter = ({
  onSubmit,
}: {
  onSubmit: (data: GetMemberApiForm) => void;
}) => {
  const { id } = useParams<{ id: string }>();
  const { goToNavigation } = useGoToNavigation();

  const { register, handleSubmit, control } = useFormContext<GetMemberApiForm>();
  const { data: getTeam } = useExperienceGetTeam({
    siteId: Number(id),
    gubun: '',
    keyword: '',
  });

  useMemberFilterSelectEffects(onSubmit);

  const affiliationOptions = buildMemberAffiliationFilterOptions(
    getTeam?.list,
  );

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <section className='mo_filter_sec mb-14px'>
        <div className='tab_wrap mb-14px'>
          <button
            className={`tab-btn`}
            type='button'
            onClick={() =>
              goToNavigation(
                `m/experience-worksite-management/detail/${id}`,
                {},
                false,
              )
            }
          >
            기본 정보
          </button>
          <button
            className={`tab-btn active`}
            type='button'
            onClick={() =>
              goToNavigation(
                `m/experience-worksite-management/member/${id}`,
                {},
                false,
              )
            }
          >
            멤버 관리
          </button>
          <button
            className={`tab-btn`}
            type='button'
            onClick={() =>
              goToNavigation(
                `m/experience-worksite-management/vendor/${id}`,
                {},
                false,
              )
            }
          >
            거래처 관리
          </button>
        </div>
        {affiliationOptions.length > 0 && (
          <>
            <CustomSelectUc
              control={control}
              name='teamId'
              options={affiliationOptions}
              className='mb-14px'
            />
            <div className='flex_row_center g-10px mb-14px'>
              <CustomSelectUc
                control={control}
                name='gubun'
                options={MEMBER_STATUS_FILTER_OPTIONS}
                className='flex-1'
              />
              <CustomSelectUc
                control={control}
                name='viewPriceFilter'
                options={MEMBER_VIEW_PRICE_FILTER_OPTIONS}
                className='flex-1'
              />
            </div>
            <div className='sc_input_wrap'>
              <input
                type='text'
                className='my_input search_input'
                placeholder='이름/연락처'
                {...register('keyword')}
              />
              <button
                className='search-btn-icon'
                onClick={handleSubmit(onSubmit)}
              />
            </div>
          </>
        )}
      </section>
    </form>
  );
};

export default Filter;

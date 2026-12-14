import { useFormContext } from 'react-hook-form';
import SearchFilterActions from '../../../../common/components/button/SearchFilterActions';
import { getMemberPositionsOption } from '../../../../common/utils/selectOptionUtils';
import { useGetMemberPositions } from '../../../../hooks/사용자관리/useGetMemberPositions';
import { GetMemberApiForm } from '../../../../interfaces/사용자관리';
import CustomSelectUc from '../../../../common/components/selectbox/CustomSelectUc';

const Filter = ({
  onSubmit,
  onReset,
}: {
  onSubmit: (data: GetMemberApiForm) => void;
  onReset: () => void;
}) => {
  const { register, handleSubmit, control } =
    useFormContext<GetMemberApiForm>();

  const { data: getMemberPositions } = useGetMemberPositions();
  const positionOptions = getMemberPositionsOption(getMemberPositions, {
    withAllOption: true,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <section className='filter_sec mb-20px'>
        <article className='filter_contents_wrap'>
          <div className='select-label'>
            <span>검색어</span>
          </div>
          <input
            type='text'
            className='my_input w-280px'
            placeholder='이름/아이디/부서/이메일'
            {...register('searchKeyword')}
          />
        </article>
        <CustomSelectUc
          control={control}
          name='positionId'
          options={positionOptions ?? []}
          className='w-200px'
          selectLabel='직책'
        />
        <SearchFilterActions onReset={onReset} />
      </section>
    </form>
  );
};

export default Filter;

import { useFormContext } from 'react-hook-form';
import SearchFilterActions from '../../../../../common/components/button/SearchFilterActions';
import { GetRulesApiForm } from '../../../../../interfaces/공통룰관리';

const Filter = ({
  onSubmit,
  onReset,
}: {
  onSubmit: (data: GetRulesApiForm) => void;
  onReset: () => void;
}) => {
  const { register, handleSubmit } = useFormContext<GetRulesApiForm>();

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <section className='filter_sec mb-20px'>
        <article className='filter_contents_wrap'>
          <div className='select-label'>
            <span>검색어</span>
          </div>
          <input
            type='text'
            className='my_input w-240px'
            placeholder='Condition/상세/목적'
            {...register('searchKeyword')}
          />
        </article>
        <SearchFilterActions onReset={onReset} />
      </section>
    </form>
  );
};

export default Filter;

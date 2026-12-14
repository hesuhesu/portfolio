/**
 * @file 데일리 리포트 목록 필터
 * @description searchKeyword → GET /api/daily 전체 컬럼 OR 검색
 */
import { useFormContext } from 'react-hook-form';
import SearchFilterActions from '../../../../common/components/button/SearchFilterActions';
import { GetDailyApiForm } from '../../../../interfaces/데일리리포트';

const Filter = ({
  onSubmit,
  onReset,
}: {
  onSubmit: (data: GetDailyApiForm) => void;
  onReset: () => void;
}) => {
  const { register, handleSubmit } = useFormContext<GetDailyApiForm>();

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
            placeholder='전체 컬럼 검색'
            {...register('searchKeyword')}
          />
        </article>
        <SearchFilterActions onReset={onReset} />
      </section>
    </form>
  );
};

export default Filter;

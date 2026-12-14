import { useFormContext } from 'react-hook-form';
import { useParams } from 'react-router-dom';
import useGoToNavigation from '../../../../../common/hooks/useGoToNavigation';
import { GetVendorApiForm } from '../../../../../interface/vendor';

const Filter = ({
  onSubmit,
}: {
  onSubmit: (data: GetVendorApiForm) => void;
}) => {
  const { id } = useParams<{ id: string }>();
  const { goToNavigation } = useGoToNavigation();

  const { register, handleSubmit } = useFormContext<GetVendorApiForm>();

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
            className={`tab-btn`}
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
            type='button'
            className={`tab-btn active`}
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
        <div className='sc_input_wrap'>
          <input
            type='text'
            className='my_input search_input'
            placeholder='거래처명/대표자/연락처​'
            {...register('keyword')}
          />
          <button
            className='search-btn-icon'
            type='submit'
            onClick={handleSubmit(onSubmit)}
          />
        </div>
      </section>
    </form>
  );
};

export default Filter;

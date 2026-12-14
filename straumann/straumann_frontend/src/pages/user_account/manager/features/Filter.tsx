import { useFormContext } from 'react-hook-form';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import useGoToNavigation from '../../../../common/hooks/useGoToNavigation';
import { GetManageAuthSalesApiForm } from '../../../../interfaces/계정관리';

const Filter = ({
  onSubmit,
}: {
  onSubmit: (data: GetManageAuthSalesApiForm) => void;
}) => {
  const { goToNavigation } = useGoToNavigation();
  const { register, handleSubmit } =
    useFormContext<GetManageAuthSalesApiForm>();

  const handleGoToCustomer = () => {
    goToNavigation('user/account/customer', {}, false);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <section className='main_filter'>
        <div className='flex_row_center g-8px'>
          <article className='tab_btn_wrap'>
            <button
              className={`tab-btn`}
              type='button'
              onClick={handleGoToCustomer}
            >
              고객
            </button>
            <button className={`tab-btn active`} type='button'>
              직원
            </button>
          </article>
          <div className='filter_contents_wrap w-334px'>
            <div className='select-label'>
              <span>검색</span>
            </div>
            <input
              type='text'
              className='select-input ver2'
              placeholder='아이디 또는 이름을 입력해 주세요.'
              {...register('keyword')}
            />
          </div>
          <TotalBtn
            btnText='검색'
            className='color1 search_btn'
            onClick={handleSubmit(onSubmit)}
          />
        </div>
      </section>
    </form>
  );
};

export default Filter;

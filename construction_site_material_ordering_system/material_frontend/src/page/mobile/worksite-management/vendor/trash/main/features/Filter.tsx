import { useParams } from 'react-router-dom';
import useGoToNavigation from '../../../../../common/hooks/useGoToNavigation';

const Filter = () => {
  const { id } = useParams<{ id: string }>();
  const { goToNavigation } = useGoToNavigation();

  return (
    <>
      <section className='main_filter mb-16px'>
        <div className='tab_wrap'>
          <button
            className={`tab-btn`}
            onClick={() =>
              goToNavigation(`worksite-management/detail/${id}`, {}, false)
            }
          >
            기본 정보
          </button>
          <button
            className={`tab-btn`}
            onClick={() =>
              goToNavigation(`worksite-management/member/${id}`, {}, false)
            }
          >
            멤버 관리
          </button>
          <button className={`tab-btn active`}>거래처 관리</button>
        </div>
        <div className='sc_input_wrap w-260px'>
          <input
            type='text'
            className='my_input search_input'
            placeholder='거래처명/대표자/연락처​'
          />
          <button className='search-btn-icon' />
        </div>
      </section>
    </>
  );
};

export default Filter;

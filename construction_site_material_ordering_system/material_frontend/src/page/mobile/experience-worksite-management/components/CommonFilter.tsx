import { useParams } from 'react-router-dom';
import useGoToNavigation from '../../../../common/hooks/useGoToNavigation';

const CommonFilter = ({
  activeTab,
}: {
  activeTab: 'detail' | 'member' | 'vendor';
}) => {
  const { id } = useParams<{ id: string }>();
  const { goToNavigation } = useGoToNavigation();

  return (
    <>
      <section className='mo_filter_sec mb-14px'>
        <div className='tab_wrap mb-14px'>
          <button
            className={`tab-btn ${activeTab === 'detail' ? 'active' : ''}`}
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
            className={`tab-btn ${activeTab === 'member' ? 'active' : ''}`}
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
            className={`tab-btn ${activeTab === 'vendor' ? 'active' : ''}`}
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
      </section>
    </>
  );
};

export default CommonFilter;

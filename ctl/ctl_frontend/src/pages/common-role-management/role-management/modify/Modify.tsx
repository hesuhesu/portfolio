import { useParams } from 'react-router-dom';
import useGoToNavigation from '../../../../common/hooks/useGoToNavigation';
import List from './features/List';
import { MotionExclude, MotionPage } from '../../../../common/animation-kit';

const Modify = () => {
  const { id } = useParams<{ id: string }>();
  const { goToNavigation } = useGoToNavigation();

  const handleBack = () => {
    goToNavigation(
      `common-role-management/role-management/detail/${id}`,
      {},
      false,
    );
  };

  return (
    <MotionPage>
      <MotionExclude>
        <h3 className='title back mb-26px'>
          <button
            className='back_btn'
            aria-label='목록으로 돌아가기'
            onClick={handleBack}
          />
          공통 룰 관리 수정
        </h3>
      </MotionExclude>
      <List />
    </MotionPage>
  );
};

export default Modify;

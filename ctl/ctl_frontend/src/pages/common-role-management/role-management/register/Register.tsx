import { MotionExclude, MotionPage } from '../../../../common/animation-kit';
import useGoToNavigation from '../../../../common/hooks/useGoToNavigation';
import List from './features/List';

const Register = () => {
  const { goToNavigation } = useGoToNavigation();

  const handleBack = () => {
    goToNavigation('common-role-management/role-management', {}, false);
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
          공통 룰 관리 등록
        </h3>
      </MotionExclude>
      <List />
    </MotionPage>
  );
};

export default Register;

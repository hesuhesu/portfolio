/**
 * @file 업체 지시사항 상세
 */
import { MotionExclude, MotionPage } from '../../../../common/animation-kit';
import useGoToNavigation from '../../../../common/hooks/useGoToNavigation';
import List from './features/List';

const Detail = () => {
  const { goToNavigation } = useGoToNavigation();

  const handleBack = () => {
    goToNavigation('significant/company-instructions', {}, false);
  };

  return (
    <MotionPage>
      <MotionExclude>
        <h3 className='title back mb-26px'>
          <button
            className='back_btn'
            aria-label='목록으로 돌아가기'
            type='button'
            onClick={handleBack}
          />
          업체 지시사항 상세
        </h3>
      </MotionExclude>

      <List />
    </MotionPage>
  );
};

export default Detail;

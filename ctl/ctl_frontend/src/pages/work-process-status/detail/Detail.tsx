import { useParams } from 'react-router-dom';
import { MotionExclude, MotionPage } from '../../../common/animation-kit';
import useGoToNavigation from '../../../common/hooks/useGoToNavigation';
import { useGetProgressDetail } from '../../../hooks/업무진행현황/useGetProgressDetail';
import CompareOriginData from './features/CompareOriginData';
import Info from './features/Info';
import RuleCheckResult from './features/RuleCheckResult';

const Detail = () => {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading } = useGetProgressDetail(id);
  const { goToNavigation } = useGoToNavigation();

  const handleBack = () => goToNavigation('work-process-status', {}, true);

  return (
    <MotionPage>
      <MotionExclude>
        <h3 className='title back mb-26px'>
          <button
            className='back_btn'
            aria-label='목록으로 돌아가기'
            onClick={handleBack}
          />
          건별 업무 진행 현황
        </h3>
      </MotionExclude>

      <Info
        info={data?.info}
        ruleDecisions={data?.ruleDecisions}
        originDataComparisons={data?.originDataComparisons}
        recentDeclarationMatches={data?.recentDeclarationMatches}
        declarationPrevalidation={data?.declarationPrevalidation}
      />

      <div className='grid_2_wrap g-20px'>
        <div className='flex_col g-20px'>
          <RuleCheckResult
            ruleDecisions={data?.ruleDecisions}
            isLoading={isLoading}
          />
          {/* <RuleCheckResult
            ruleDecisions={data?.ruleDecisions}
            isLoading={isLoading}
            title='임시 저장 데이터 검증 결과(윗 section 복사. 추가 개발)'
          /> */}
        </div>

        <CompareOriginData
          originDataComparisons={data?.originDataComparisons}
          recentDeclarationMatches={data?.recentDeclarationMatches}
          declarationPrevalidation={data?.declarationPrevalidation}
          isLoading={isLoading}
        />
      </div>
    </MotionPage>
  );
};

export default Detail;

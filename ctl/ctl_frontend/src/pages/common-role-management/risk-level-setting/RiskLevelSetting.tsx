import { MotionExclude, MotionPage } from '../../../common/animation-kit';
import List from './features/List';
import TabSelect from './features/TabSelect';

const RiskLevelSetting = () => {
  return (
    <MotionPage>
      <MotionExclude>
        <h3 className='title mb-26px'>공통 룰 관리</h3>
        <TabSelect />
      </MotionExclude>
      <List />
    </MotionPage>
  );
};

export default RiskLevelSetting;

import { formatDisplayCount } from '../../../../common/utils/format';
import type { DashboardWorksListTab } from '../hooks/dashboardWorksUtils';

interface TabSelectProps {
  activeTab: DashboardWorksListTab;
  onTabChange: (tab: DashboardWorksListTab) => void;
  tabCounts: {
    all: number;
    emergency: number;
    normal: number;
    isAllTabFetched: boolean;
    isEmergencyTabFetched: boolean;
    isNormalTabFetched: boolean;
  };
}

const TabSelect = ({ activeTab, onTabChange, tabCounts }: TabSelectProps) => {
  return (
    <div className='menu_tab_btn_wrap mb-20px'>
      <button
        type='button'
        className={`tab-btn ${activeTab === 'tab1' ? 'active' : ''}`}
        onClick={() => onTabChange('tab1')}
      >
        전체
        <span className='tab_count'>
          {formatDisplayCount(tabCounts.all, tabCounts.isAllTabFetched)}
        </span>
      </button>
      <button
        type='button'
        className={`tab-btn ${activeTab === 'tab2' ? 'active' : ''}`}
        onClick={() => onTabChange('tab2')}
      >
        긴급
        <span className='tab_count'>
          {formatDisplayCount(
            tabCounts.emergency,
            tabCounts.isEmergencyTabFetched,
          )}
        </span>
      </button>
      <button
        type='button'
        className={`tab-btn ${activeTab === 'tab3' ? 'active' : ''}`}
        onClick={() => onTabChange('tab3')}
      >
        일반
        <span className='tab_count'>
          {formatDisplayCount(tabCounts.normal, tabCounts.isNormalTabFetched)}
        </span>
      </button>
    </div>
  );
};

export default TabSelect;

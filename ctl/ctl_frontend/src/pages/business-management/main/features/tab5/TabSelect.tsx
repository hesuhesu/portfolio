/**
 * @file 업체관리 Tab5 — 서브탭 전환
 * @description CommonRoleManagement TabSelect 와 동일 UI, 업체 탭 내부 state 전환
 */
export type Tab5SubTab = 'rules' | 'scoreWeight' | 'riskLevel';

const TabSelect = ({
  activeSubTab,
  onChange,
}: {
  activeSubTab: Tab5SubTab;
  onChange: (tab: Tab5SubTab) => void;
}) => (
  <div className='menu_tab_btn_wrap mb-20px'>
    <button
      type='button'
      className={`tab-btn ${activeSubTab === 'rules' ? 'active' : ''}`}
      onClick={() => onChange('rules')}
    >
      룰 관리
    </button>
    <button
      type='button'
      className={`tab-btn ${activeSubTab === 'scoreWeight' ? 'active' : ''}`}
      onClick={() => onChange('scoreWeight')}
    >
      룰별 스코어/가중치 설정
    </button>
    <button
      type='button'
      className={`tab-btn ${activeSubTab === 'riskLevel' ? 'active' : ''}`}
      onClick={() => onChange('riskLevel')}
    >
      위험도 등급 설정
    </button>
  </div>
);

export default TabSelect;

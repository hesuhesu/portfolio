interface TabSelectProps {
  activeTab: 'tab1' | 'tab2' | 'tab3' | 'tab4' | 'tab5';
  setActiveTab: React.Dispatch<
    React.SetStateAction<'tab1' | 'tab2' | 'tab3' | 'tab4' | 'tab5'>
  >;
}

const TabSelect = ({ activeTab, setActiveTab }: TabSelectProps) => {
  return (
    <>
      <div className='menu_tab_btn_wrap mb-20px'>
        <button
          className={`tab-btn ${activeTab === 'tab1' ? 'active' : ''}`}
          onClick={() => setActiveTab('tab1')}
        >
          템플릿 관리
        </button>
        <button
          className={`tab-btn ${activeTab === 'tab2' ? 'active' : ''}`}
          onClick={() => setActiveTab('tab2')}
        >
          파트마스터 관리
        </button>
        <button
          className={`tab-btn ${activeTab === 'tab3' ? 'active' : ''}`}
          onClick={() => setActiveTab('tab3')}
        >
          특이사항 관리
        </button>
        <button
          className={`tab-btn ${activeTab === 'tab4' ? 'active' : ''}`}
          onClick={() => setActiveTab('tab4')}
        >
          요청사항 관리
        </button>
        <button
          className={`tab-btn ${activeTab === 'tab5' ? 'active' : ''}`}
          onClick={() => setActiveTab('tab5')}
        >
          룰 관리
        </button>
      </div>
    </>
  );
};

export default TabSelect;

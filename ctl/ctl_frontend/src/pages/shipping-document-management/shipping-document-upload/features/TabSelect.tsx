/**
 * @file 선적서류 업로드 — 추출 데이터 탭 (B/L · INV+P/L)
 * @description 추출 데이터 표시 전환 — 업로드·셀렉트는 공통 패널
 */
import type { ShippingDocumentExtractTab } from '../hooks/shippingDocumentOcrBatchUtils';

const TabSelect = ({
  activeTab,
  setActiveTab,
}: {
  activeTab: ShippingDocumentExtractTab;
  setActiveTab: (tab: ShippingDocumentExtractTab) => void;
}) => (
  <div className='menu_tab_btn_wrap mb-20px'>
    <button
      type='button'
      className={`tab-btn ${activeTab === 'bl' ? 'active' : ''}`}
      onClick={() => setActiveTab('bl')}
    >
      B/L
    </button>
    <button
      type='button'
      className={`tab-btn ${activeTab === 'invPl' ? 'active' : ''}`}
      onClick={() => setActiveTab('invPl')}
    >
      INV + P/L
    </button>
  </div>
);

export default TabSelect;

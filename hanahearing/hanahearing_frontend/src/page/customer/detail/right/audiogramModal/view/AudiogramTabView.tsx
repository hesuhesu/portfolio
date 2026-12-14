import { useState, useCallback } from 'react';
import Tabs from 'react-bootstrap/Tabs';
import Tab from 'react-bootstrap/Tab';
import AudiogramChart from '../../AudiogramChart';
import AudiogramDataTable from './AudiogramDataTable';
import AudiogramLegend from './AudiogramLegend';
import { Audiogram } from '../../../interface/audiogram';

interface AudiogramTabViewProps {
  selectedAudiograms: Audiogram[];
}

export default function AudiogramTabView({
  selectedAudiograms,
}: AudiogramTabViewProps) {
  const [activeViewTab, setActiveViewTab] = useState<'right' | '' | 'left'>('');

  const handleTabChange = useCallback((tab: string | null) => {
    if (tab === 'RO') setActiveViewTab('right');
    else if (tab === 'RL') setActiveViewTab('');
    else if (tab === 'LX') setActiveViewTab('left');
  }, []);

  const renderDataTableSection = () => {
    if (selectedAudiograms.length === 1) {
      return (
        <section className="audiogram_view_block audiogram_view_block--table mt-20px">
          <div className="table_stats audiogram_section_title mb-12px">
            어음청력평가
          </div>
          <AudiogramDataTable selectedAudiogram={selectedAudiograms[0]} />
        </section>
      );
    } else {
      return (
        <div className="audiogrm_tble_caption audiogram_view_caption">
          오디오그램 복수 선택시 하단의 정보는 표시되지 않습니다.
        </div>
      );
    }
  };

  const renderTabContent = (viewMode: 'right' | '' | 'left') => (
    <div className="audiogram_view_content_layout">
      <div className="audiogram_view_main">
        <section className="audiogram_view_block audiogram_view_block--chart">
          <div className="chartlg">
            {selectedAudiograms.length > 0 ? (
              <AudiogramChart
                labelsFontSize={12}
                titlesFontSize={14}
                audiogramData={selectedAudiograms[0]}
                selectedAudiograms={selectedAudiograms}
                viewMode={viewMode}
              />
            ) : (
              <div className="d-flex align-items-center justify-content-center h-100">
                <p className="text-muted">선택된 오디오그램이 없습니다.</p>
              </div>
            )}
          </div>
        </section>
        {renderDataTableSection()}
      </div>
      <aside className="audiogram_view_legend_wrap">
        <AudiogramLegend />
      </aside>
    </div>
  );

  return (
    <Tabs
      defaultActiveKey="RL"
      onSelect={handleTabChange}
      className="audiogram_view_tabs mb-15px"
    >
      <Tab eventKey="RO" title="R⭕">
        {renderTabContent('right')}
      </Tab>
      <Tab eventKey="RL" title="RL">
        {renderTabContent('')}
      </Tab>
      <Tab eventKey="LX" title="L✕">
        {renderTabContent('left')}
      </Tab>
    </Tabs>
  );
}

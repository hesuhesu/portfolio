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
        <>
          <div className="table_stats mt-20px">어음청각검사</div>
          <AudiogramDataTable selectedAudiogram={selectedAudiograms[0]} />
        </>
      );
    } else {
      return (
        <div className="audiogrm_tble_caption">
          오디오그램 복수 선택시 하단의 정보는 표시되지 않습니다.
        </div>
      );
    }
  };

  const renderTabContent = (viewMode: 'right' | '' | 'left') => (
    <div className="chartlg_outer">
      <div className="left">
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
        {renderDataTableSection()}
      </div>
      <div className="right">
        <AudiogramLegend />
      </div>
    </div>
  );

  return (
    <Tabs
      defaultActiveKey="RL"
      onSelect={handleTabChange}
      className="my_tabs mb-15px"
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

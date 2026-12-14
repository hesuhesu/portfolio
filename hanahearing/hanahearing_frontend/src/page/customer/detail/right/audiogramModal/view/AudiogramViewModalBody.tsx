import Modal from 'react-bootstrap/Modal';
import AudiogramSidebar from './AudiogramSidebar';
import AudiogramTabView from './AudiogramTabView';
import { Audiogram } from '../../../interface/audiogram';

interface AudiogramViewModeProps {
  data: Audiogram[];
  selectedIndices: number[];
  selectedAudiograms: Audiogram[];
  onSelectAudiogram: (index: number) => void;
  onChartClick: (index: number) => void;
}

export default function AudiogramViewModalBody({
  data,
  selectedIndices,
  selectedAudiograms,
  onSelectAudiogram,
  onChartClick,
}: AudiogramViewModeProps) {
  return (
    <Modal.Body className="p-0">
      <div className="au_modal_outer audiogram_view_modal">
        <AudiogramSidebar
          data={data}
          selectedIndices={selectedIndices}
          onSelectAudiogram={onSelectAudiogram}
          onChartClick={onChartClick}
        />
        <div className="au_modal_content">
          <AudiogramTabView selectedAudiograms={selectedAudiograms} />
        </div>
      </div>
    </Modal.Body>
  );
}

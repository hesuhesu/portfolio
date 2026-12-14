import AudiogramChart from '../../AudiogramChart';
import { Audiogram } from '../../../interface/audiogram';

interface AudiogramSidebarProps {
  data: Audiogram[];
  selectedIndices: number[];
  onSelectAudiogram: (index: number) => void;
  onChartClick: (index: number) => void;
}

export default function AudiogramSidebar({
  data,
  selectedIndices,
  onSelectAudiogram,
  onChartClick,
}: AudiogramSidebarProps) {
  return (
    <div
      className="au_modal_sidebar scroller"
      style={{
        maxHeight: 'calc(100vh + 150px)',
        overflowY: 'auto',
        zIndex: 1,
        paddingBottom: '10px',
      }}
    >
      {data &&
        data.length > 0 &&
        data.map((audiogramData: Audiogram, index: number) => (
          <div
            key={audiogramData.audiogramId || index}
            className="chart_chk_outer"
            style={{
              position: 'relative',
              zIndex: 2,
            }}
          >
            <div
              className="chart"
              onClick={() => onChartClick(index)}
              style={{
                cursor: 'pointer',
              }}
            >
              <AudiogramChart
                labelsFontSize={5}
                titlesFontSize={6}
                audiogramData={audiogramData}
              />
            </div>
            <div className="form-check">
              <input
                className="form-check-input"
                type="checkbox"
                value=""
                id={`audiogram-${index}`}
                checked={selectedIndices.includes(index)}
                onChange={(e) => {
                  e.stopPropagation();
                  onSelectAudiogram(index);
                }}
                style={{
                  cursor: 'pointer',
                }}
              />
              <label
                className="form-check-label"
                htmlFor={`audiogram-${index}`}
                style={{
                  cursor: 'pointer',
                }}
              >
                {audiogramData.inspectDt}
              </label>
            </div>
          </div>
        ))}
    </div>
  );
}

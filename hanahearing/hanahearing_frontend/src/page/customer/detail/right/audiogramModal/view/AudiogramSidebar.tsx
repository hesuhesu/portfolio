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
    <div className="au_modal_sidebar scroller audiogram_view_sidebar">
      {data &&
        data.length > 0 &&
        data.map((audiogramData: Audiogram, index: number) => (
          <div
            key={audiogramData.audiogramId || index}
            className="chart_chk_outer audiogram_view_sidebar__item"
          >
            <div
              className="chart audiogram_view_sidebar__chart"
              onClick={() => onChartClick(index)}
            >
              <AudiogramChart
                labelsFontSize={5}
                titlesFontSize={6}
                audiogramData={audiogramData}
              />
            </div>
            <div className="form-check audiogram_view_sidebar__check">
              <input
                className="form-check-input audiogram_view_sidebar__input"
                type="checkbox"
                value=""
                id={`audiogram-${index}`}
                checked={selectedIndices.includes(index)}
                onChange={(e) => {
                  e.stopPropagation();
                  onSelectAudiogram(index);
                }}
              />
              <label
                className="form-check-label audiogram_view_sidebar__label"
                htmlFor={`audiogram-${index}`}
              >
                {audiogramData.inspectDt}
              </label>
            </div>
          </div>
        ))}
    </div>
  );
}

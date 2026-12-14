import { useModal } from '../../../../common/hooks/useModal';
import AudiogramModalInner from './audiogramModal/AudiogramModalInner';
import useGetAudiogramDefault from './audiogramModal/hooks/useGetAudiogramDefault';
import { useParams } from 'react-router-dom';
import AudiogramChart from './AudiogramChart';

export default function Audiogram({ editMode }: { editMode: boolean }) {
  const { handleModal: audiogramModal } = useModal();
  const { id: customerId } = useParams();

  const { data, isLoading, isFetched } = useGetAudiogramDefault();

  const handleShowAudiogramModal = (
    mode: 'view' | 'edit',
    entryMode: 'chart' | 'add' = 'chart',
  ) => {
    audiogramModal({
      isOpen: true,
      type: '',
      contents: (
        <AudiogramModalInner
          mode={mode}
          entryMode={entryMode}
          customerId={customerId}
        />
      ),
      title: 'Audiogram',
      className: mode === 'edit' ? 'my_modal modal_1160' : 'my_modal modal_926',
      modalSize: 'xl',
    });
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="audiogram_sidebar_empty">
          <span className="audiogram_sidebar_empty__text">불러오는 중...</span>
        </div>
      );
    }

    if (!data && isFetched) {
      return (
        <div className="audiogram_sidebar_empty">
          <p className="audiogram_sidebar_empty__text">
            등록된 청력 검사가 없습니다.
          </p>
          {!editMode && (
            <button
              type="button"
              className="btn btn-primary color-3 btn_xs"
              onClick={() => handleShowAudiogramModal('edit', 'add')}
            >
              첫 검사 등록
            </button>
          )}
        </div>
      );
    }

    if (!data) {
      return null;
    }

    return (
      <div
        className="audiograph_chart_outer"
        role="button"
        tabIndex={0}
        onClick={() => handleShowAudiogramModal('view', 'chart')}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleShowAudiogramModal('view', 'chart');
          }
        }}
      >
        <AudiogramChart
          labelsFontSize={12}
          titlesFontSize={14}
          audiogramData={data}
        />
      </div>
    );
  };

  return (
    <div className="myaccordion active">
      <div className="myaccordion_header">
        <div className="card_heading">오디오그램</div>
        <div className="myaccordion_toolbar">
          {!editMode && (
            <button
              className="btn btn-light color-3 w-40px btn_xs"
              onClick={() => handleShowAudiogramModal('edit', 'add')}
              title="청력 검사 추가"
            >
              +
            </button>
          )}
        </div>
      </div>
      <div className="myaccordion_content light">{renderContent()}</div>
    </div>
  );
}

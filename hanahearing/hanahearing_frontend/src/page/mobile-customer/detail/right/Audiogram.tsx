import { useModal } from '../../../../common/hooks/useModal';
import AudiogramModalInner from './audiogramModal/AudiogramModalInner';
import useGetAudiogramDefault from './audiogramModal/hooks/useGetAudiogramDefault';
import { useParams } from 'react-router-dom';
import AudiogramChart from './AudiogramChart';

export default function Audiogram({ editMode }: { editMode: boolean }) {
  const { handleModal: audiogramModal } = useModal();
  const { id: customerId } = useParams(); // Router 컨텍스트에서 customerId 가져오기

  const { data } = useGetAudiogramDefault();

  // 오디오그램 모달
  const handleShowAudiogramModal = (
    mode: 'view' | 'edit',
    entryMode: 'chart' | 'add' = 'chart',
  ) => {
    // audiogramModal({
    //   isOpen: true,
    //   type: '',
    //   contents: (
    //     <AudiogramModalInner
    //       mode={mode}
    //       entryMode={entryMode}
    //       customerId={customerId}
    //     />
    //   ),
    //   title: 'Audiogram',
    //   className: 'my_modal modal_926',
    //   modalSize: mode === 'view' ? 'xl' : 'lg',
    // });
  };

  return (
    <div className="myaccordion active">
      <div className="myaccordion_header">
        <div className="card_heading">오디오그램</div>
        <div className="myaccordion_toolbar">
          {/* {!editMode && (
            <button
              className="btn btn-light color-3 w-40px btn_xs"
              onClick={() => handleShowAudiogramModal('edit', 'add')}
            >
              +
            </button>
          )} */}
          {/* <button className="btn btn-default p-0 ms-10px">
            <img
              className="m-0"
              src={
                process.env.PUBLIC_URL + '/assets/icons/myaccordion_btn_up.png'
              }
              alt=""
            />
          </button> */}
        </div>
      </div>
      {data && (
        <div className="myaccordion_content light">
          <div
            className="audiograph_chart_outer"
            role="button"
            onClick={() => handleShowAudiogramModal('view', 'chart')}
          >
            <AudiogramChart
              labelsFontSize={12}
              titlesFontSize={14}
              audiogramData={data}
            />
          </div>
        </div>
      )}
    </div>
  );
}

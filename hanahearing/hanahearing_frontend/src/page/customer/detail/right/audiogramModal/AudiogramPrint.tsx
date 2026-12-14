import AudiogramChart from '../AudiogramChart';
import AudiogramDataTable from './view/AudiogramDataTable';
import { Audiogram } from '../../interface/audiogram';
import Modal from 'react-bootstrap/Modal';

interface AudiogramPrintProps {
  customerName: string;
  customerGender: string;
  franchiseName: string;
  address: string;
  telNo: string;
  selectedAudiograms: Audiogram[];
}

const AudiogramPrint = ({
  customerName,
  customerGender,
  franchiseName,
  address,
  telNo,
  selectedAudiograms,
}: AudiogramPrintProps) => {
  // 인쇄 기능 - 현재 페이지에서 바로 인쇄
  const handlePrint = () => {
    window.print();
  };

  // 조건부 테이블/참고사항 렌더링 로직 (TabView와 동일)
  const renderDataTableSection = () => {
    if (selectedAudiograms.length === 1) {
      return (
        <>
          <div className="table_stats mb-20px mt-20px">어음청각검사</div>
          <div className="au_print_tbl">
            <AudiogramDataTable selectedAudiogram={selectedAudiograms[0]} />
          </div>
          <div className="table_stats mb-0 mt-20px">참고사항</div>
          <p className="au_print_p">
            {selectedAudiograms[0].remark || '참고사항이 없습니다.'}
          </p>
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

  return (
    <>
      <Modal.Body>
        <div className="au_print_outer">
          <div className="au_print_hdr">
            <img
              src={process.env.PUBLIC_URL + '/assets/icons/logo_print.png'}
              alt=""
            />
            <div>
              하나히어링 보청기 {franchiseName}
              <br />
              {address}
              <br />
              T.{telNo}
            </div>
          </div>
          <div className="au_print_top">
            <div>
              <div>고객</div>
              <div>
                {customerName} 님 / {customerGender}
              </div>
            </div>
            {selectedAudiograms.length === 1 && (
              <div>
                <div>청력 검사일</div>
                <div>{selectedAudiograms[0].inspectDt}</div>
              </div>
            )}
          </div>
          <div className="au_print_chart">
            <AudiogramChart
              labelsFontSize={12}
              titlesFontSize={14}
              audiogramData={selectedAudiograms[0] || null}
              selectedAudiograms={selectedAudiograms}
              viewMode=""
            />
          </div>
          {renderDataTableSection()}
        </div>
      </Modal.Body>
      <Modal.Footer className="au_print_footer">
        <button
          className="btn btn-success btn_sm w-54px ms-5px"
          onClick={handlePrint}
        >
          인쇄
        </button>
      </Modal.Footer>
    </>
  );
};

export default AudiogramPrint;

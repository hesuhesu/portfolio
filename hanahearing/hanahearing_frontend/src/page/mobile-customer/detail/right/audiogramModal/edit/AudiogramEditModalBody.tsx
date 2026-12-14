import Modal from 'react-bootstrap/Modal';
import AudiogramChart from '../../AudiogramChart';
import Tabs from 'react-bootstrap/Tabs';
import Tab from 'react-bootstrap/Tab';
import { useFormContext } from 'react-hook-form';
import { Audiogram } from '../../../interface/audiogram';
import { useCommaInput } from '../hooks/useCommaInput';
import AudiogramDataInputComponent from './AudiogramDataInputComponent';
import AudiogramEditFormTable from './AudiogramEditFormTable';
import useAudiogramChartInteraction from '../hooks/useAudiogramChartInteraction';

interface AudiogramEditModeProps {
  selectedAudiogram?: Audiogram | null;
}

export default function AudiogramEditModalBody({
  selectedAudiogram,
}: AudiogramEditModeProps) {
  const { register, setValue } = useFormContext();

  // 차트 상호작용 로직을 커스텀 훅으로 분리
  const {
    activeTab,
    isAided,
    isMasking,
    currentAudiogramData,
    handleTabChange,
    handleAidedChange,
    handleMaskingChange,
    handleChartClick,
    getFieldName,
  } = useAudiogramChartInteraction({ selectedAudiogram });

  const {
    handleCommaKeyDown,
    handleCommaInput,
    createBlurHandler: createCommaBlurHandler,
  } = useCommaInput({
    setValue,
  });

  return (
    <Modal.Body className="p-0">
      <div className="au_modal_outer">
        <div className="au_modal_content">
          <div className="chartlg_outer multiple">
            <div className="left">
              <div className="table_stats">오디오그램</div>
              <div className="chartlg">
                <AudiogramChart
                  labelsFontSize={12}
                  titlesFontSize={14}
                  audiogramData={currentAudiogramData}
                  onChartClick={handleChartClick}
                  activeTab={activeTab}
                  isMasking={isMasking}
                  isEditMode={true}
                />
              </div>
              <div className="audiogrm_tble_caption">
                오디오그램 복수 선택시 하단의 정보는 표시되지 않습니다.
              </div>

              <div className="d-flex align-items-center justify-content-between mt-20px">
                {!isAided && (
                  <Tabs
                    activeKey={activeTab}
                    onSelect={(k) => k && handleTabChange(k as 'R' | 'L')}
                    className="my_tabs"
                  >
                    <Tab eventKey="R" title="R"></Tab>
                    <Tab eventKey="L" title="L"></Tab>
                  </Tabs>
                )}
                <div className={`flex-center-end${isAided ? ' ms-auto' : ''}`}>
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      checked={isAided}
                      onChange={handleAidedChange}
                      id="flexCheckDefault1"
                    />
                    <label
                      className="form-check-label"
                      htmlFor="flexCheckDefault1"
                    >
                      FF
                    </label>
                  </div>
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      checked={isMasking}
                      onChange={handleMaskingChange}
                      id="flexCheckChecked2"
                    />
                    <label
                      className="form-check-label"
                      htmlFor="flexCheckChecked2"
                    >
                      Masking
                    </label>
                  </div>
                </div>
              </div>
              <table className="table table-bordered my_table mw-unset w-100">
                <colgroup>
                  <col style={{ width: '140px' }} />
                  <col />
                </colgroup>
                <tbody>
                  <AudiogramDataInputComponent
                    activeTab={activeTab}
                    isAided={isAided}
                    handleCommaKeyDown={handleCommaKeyDown}
                    handleCommaInput={handleCommaInput}
                    createCommaBlurHandler={createCommaBlurHandler}
                    getFieldName={getFieldName}
                  />
                </tbody>
              </table>

              <div className="tbl_heading mt-20px mb-10px">NR표시하는 법</div>
              <p className="tbl_para">
                원하는 데시벨 레벨 영역을 클릭합니다.
                <br />
                숫자입력란에 데시벨레벨이 입력되면 숫자 뒤에 x를 추가 입력
                합니다.
                <br />
                예) 30dB 레벨을 NR표시하려면 30x를 입력합니다
                <br />
                차트에서 Alt+클릭(기도), Alt+Shift+클릭(골도)으로도 x가 자동
                추가됩니다.
              </p>
            </div>
            <div className="right">
              <div className="table_stats">어음청각검사</div>
              <AudiogramEditFormTable />

              {/* 청력검사일 및 참고사항 */}
              <div className="frm mt-20px">
                <div className="mb-20px">
                  <label className="lbl_15">청력 검사일</label>
                  <input
                    type="date"
                    className="form-control"
                    {...register('inspectDt')}
                  />
                </div>
                <div className="">
                  <label className="lbl_15">참고사항</label>
                  <textarea
                    className="form-control h-100px resize-none"
                    rows={5}
                    {...register('remark')}
                  ></textarea>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Modal.Body>
  );
}

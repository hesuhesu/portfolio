import Modal from 'react-bootstrap/Modal';
import AudiogramChart from '../../AudiogramChart';
import { useFormContext } from 'react-hook-form';
import { Audiogram } from '../../../interface/audiogram';
import { useCommaInput } from '../hooks/useCommaInput';
import AudiogramDataInputComponent from './AudiogramDataInputComponent';
import AudiogramEditFormTable from './AudiogramEditFormTable';
import useAudiogramChartInteraction from '../hooks/useAudiogramChartInteraction';
import AudiogramEarToggle from '../components/AudiogramEarToggle';
import AudiogramNrHelp from '../components/AudiogramNrHelp';
import AudiogramChartHint from './AudiogramChartHint';

interface AudiogramEditModeProps {
  selectedAudiogram?: Audiogram | null;
}

export default function AudiogramEditModalBody({
  selectedAudiogram,
}: AudiogramEditModeProps) {
  const { register, setValue } = useFormContext();

  const {
    activeTab,
    isAided,
    isMasking,
    currentAudiogramData,
    handleTabChange,
    handleAidedChange,
    handleMaskingChange,
    handleChartClick,
    handleResetEarData,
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
      <div className="au_modal_outer audiogram_edit_modal">
        <div className="au_modal_content">
          <div className="audiogram_edit_layout">
            <div className="audiogram_edit_col audiogram_edit_col--left">
              <section className="audiogram_edit_block">
                <div className="audiogram_chart_header">
                  <div className="table_stats mb-0">오디오그램</div>
                  <button
                    type="button"
                    className="btn btn-light color-3 btn_xs audiogram_reset_btn"
                    onClick={handleResetEarData}
                  >
                    초기화
                  </button>
                </div>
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
                <AudiogramChartHint />
              </section>

              <section className="audiogram_edit_block audiogram_edit_block--pta">
                <div className="audiogram_section_header">
                  <div className="table_stats audiogram_section_title mb-0">
                    순음청력평가
                  </div>
                  <div className="audiogram_mode_checks flex-center-end">
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        checked={isAided}
                        onChange={handleAidedChange}
                        id="audiogramFfCheck"
                      />
                      <label
                        className="form-check-label"
                        htmlFor="audiogramFfCheck"
                        title="음장(FF) 검사 — Unaided/Aided 동시 입력"
                      >
                        FF
                        <span className="audiogram_mode_checks__hint">
                          (음장)
                        </span>
                      </label>
                    </div>
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        checked={isMasking}
                        onChange={handleMaskingChange}
                        id="audiogramMaskingCheck"
                      />
                      <label
                        className="form-check-label"
                        htmlFor="audiogramMaskingCheck"
                      >
                        Masking
                      </label>
                    </div>
                  </div>
                </div>

                {!isAided && (
                  <AudiogramEarToggle
                    activeTab={activeTab}
                    onChange={handleTabChange}
                  />
                )}

                <table className="table table-bordered my_table mw-unset w-100 audiogram_pta_table">
                  <colgroup>
                    <col style={{ width: '148px' }} />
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

                <AudiogramNrHelp />
              </section>
            </div>

            <div className="audiogram_edit_col audiogram_edit_col--right">
              <section className="audiogram_edit_block">
                <div className="table_stats audiogram_section_title">
                  어음청력평가
                </div>
                <AudiogramEditFormTable />
              </section>

              <section className="audiogram_edit_block audiogram_edit_block--meta">
                <div className="frm audiogram_meta_frm">
                  <div className="mb-20px">
                    <label className="lbl_15" htmlFor="audiogramInspectDt">
                      청력 검사일
                    </label>
                    <input
                      id="audiogramInspectDt"
                      type="date"
                      className="form-control"
                      {...register('inspectDt')}
                    />
                  </div>
                  <div>
                    <label className="lbl_15" htmlFor="audiogramRemark">
                      참고사항
                    </label>
                    <textarea
                      id="audiogramRemark"
                      className="form-control h-100px resize-none"
                      rows={5}
                      placeholder="검사 시 특이사항을 입력하세요."
                      {...register('remark')}
                    ></textarea>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </Modal.Body>
  );
}

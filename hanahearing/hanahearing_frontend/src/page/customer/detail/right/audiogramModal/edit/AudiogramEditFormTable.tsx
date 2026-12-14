import { useCallback, useEffect, useState } from 'react';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { useFormContext } from 'react-hook-form';
import { audiogramNumericLatinInputProps } from '../../../../../../common/utils/audiogramLatinInputProps';
import { useNumericInput } from '../hooks/useNumericInput';
import {
  MCL_SPEECH_LV_SYNC_TARGETS,
  SPEECH_RECOGNITION_FIELD_KEYS,
  SpeechPhase,
  toNullableSpeechNumber,
} from './audiogramSpeechFieldKeys';
const speechInputClassName = (ear: 'r' | 'l' | 'au') =>
  `flex-center-start audiogram_speech_input audiogram_speech_input--${ear}`;

export default function AudiogramEditFormTable() {
  const { register, setValue, getValues } = useFormContext();
  const { handleNumericKeyDown, createBlurHandler } = useNumericInput({
    setValue,
  });
  const [speechPhase, setSpeechPhase] = useState<SpeechPhase>('before');
  const fields = SPEECH_RECOGNITION_FIELD_KEYS[speechPhase];

  // 전/후 전환 시 register 필드명이 바뀌므로 폼 값을 input에 다시 반영
  useEffect(() => {
    Object.values(SPEECH_RECOGNITION_FIELD_KEYS[speechPhase]).forEach(
      (fieldName) => {
        const currentValue = getValues(fieldName);
        setValue(fieldName, currentValue ?? null);
      },
    );
  }, [speechPhase, getValues, setValue]);

  // 어음 MCL → 착용 전 WRS/SRS Speech Lv 실시간 동기화.
  // 착용 후(aided) Speech Lv는 대상에 포함하지 않는다.
  const syncMclSpeechLv = useCallback(
    (mclField: keyof typeof MCL_SPEECH_LV_SYNC_TARGETS, value: string) => {
      MCL_SPEECH_LV_SYNC_TARGETS[mclField].forEach((targetField) => {
        setValue(targetField, value);
      });
    },
    [setValue],
  );

  // MCL 입력 중에도 착용 전 Speech Lv만 같은 값으로 맞춘다.
  const createMclChangeHandler = useCallback(
    (mclField: keyof typeof MCL_SPEECH_LV_SYNC_TARGETS) => {
      return (e: React.ChangeEvent<HTMLInputElement>) => {
        syncMclSpeechLv(mclField, e.target.value);
      };
    },
    [syncMclSpeechLv],
  );

  // MCL 포커스 해제 시 숫자 정규화 후, 착용 전 Speech Lv만 다시 맞춘다.
  const createMclBlurHandler = useCallback(
    (mclField: keyof typeof MCL_SPEECH_LV_SYNC_TARGETS) => {
      const baseBlur = createBlurHandler(mclField);

      return (e: React.FocusEvent<HTMLInputElement>) => {
        const trimmed = e.target.value.trim();
        baseBlur(e);
        if (trimmed !== '') {
          syncMclSpeechLv(mclField, trimmed);
        }
      };
    },
    [createBlurHandler, syncMclSpeechLv],
  );

  const renderDbCell = (
    fieldName: string,
    unit: 'dB' | '%',
    ear: 'r' | 'l' | 'au',
    keepEmpty = true,
  ) => (
    <div className={speechInputClassName(ear)}>
      <input
        key={`${speechPhase}-${fieldName}`}
        type="text"
        className="form-control w-70px"
        {...register(fieldName, {
          onBlur: createBlurHandler(fieldName, !keepEmpty),
          setValueAs: keepEmpty ? toNullableSpeechNumber : undefined,
          shouldUnregister: false,
        })}
        {...audiogramNumericLatinInputProps}
        onKeyDown={handleNumericKeyDown}
      />
      <span className="f-15 color-000 ms-3px">{unit}</span>
    </div>
  );

  const renderMclCell = (fieldName: 'rMcl' | 'lMcl', ear: 'r' | 'l') => (
    <div className={speechInputClassName(ear)}>
      <input
        type="text"
        className="form-control w-70px"
        {...register(fieldName, {
          onChange: createMclChangeHandler(fieldName),
          onBlur: createMclBlurHandler(fieldName),
          shouldUnregister: false,
        })}
        {...audiogramNumericLatinInputProps}
        onKeyDown={handleNumericKeyDown}
      />
      <span className="f-15 color-000 ms-3px">dB</span>
    </div>
  );

  return (
    <>
      {/* SRT · MCL · UCL — 전/후 공통 */}
      <table className="table table-bordered my_table mw-unset w-100 audiogram_speech_table">
        <colgroup>
          <col style={{ width: '100px' }} />
          <col style={{ width: '110px' }} />
          <col />
          <col />
        </colgroup>
        <tbody>
          <tr>
            <th className="text-end" colSpan={2}></th>
            <th className="text-center audiogram_speech_th audiogram_speech_th--r">
              Rt
            </th>
            <th className="text-center audiogram_speech_th audiogram_speech_th--l">
              Lt
            </th>
          </tr>
          <tr>
            <th colSpan={2}>SRT(어음청취역치)</th>
            <td className="p-4px">{renderDbCell('rSrt', 'dB', 'r', false)}</td>
            <td className="p-4px">{renderDbCell('lSrt', 'dB', 'l', false)}</td>
          </tr>
          <tr>
            <th colSpan={2}>MCL(어음최적수준)</th>
            <td className="p-4px">{renderMclCell('rMcl', 'r')}</td>
            <td className="p-4px">{renderMclCell('lMcl', 'l')}</td>
          </tr>
          <tr>
            <th colSpan={2}>UCL(어음불쾌수준)</th>
            <td className="p-4px">{renderDbCell('rUcl', 'dB', 'r', false)}</td>
            <td className="p-4px">{renderDbCell('lUcl', 'dB', 'l', false)}</td>
          </tr>
        </tbody>
      </table>

      <div className="audiogram_speech_phase_tabs_wrap">
        <Tabs
          activeKey={speechPhase}
          onSelect={(key) => key && setSpeechPhase(key as SpeechPhase)}
          className="audiogram_speech_phase_tabs"
        >
          <Tab eventKey="before" title="보청기 착용 전" />
          <Tab eventKey="after" title="보청기 착용 후" />
        </Tabs>
      </div>

      <div className="audiogram_speech_table_wrap">
        <table
          key={speechPhase}
          className="table table-bordered my_table mw-unset w-100 audiogram_speech_table"
        >
          <colgroup>
            <col style={{ width: '90px' }} />
            <col style={{ width: '90px' }} />
            <col />
            <col />
            <col />
          </colgroup>
          <tbody>
            <tr>
              <th className="text-end" colSpan={2}></th>
              <th className="text-center audiogram_speech_th audiogram_speech_th--r">
                Rt
              </th>
              <th className="text-center audiogram_speech_th audiogram_speech_th--l">
                Lt
              </th>
              <th className="text-center audiogram_speech_th audiogram_speech_th--au">
                Au
              </th>
            </tr>

            <tr className="audiogram_speech_row audiogram_speech_row--wrs">
              <th
                className="gbr audiogram_speech_group_th audiogram_speech_group_th--wrs"
                rowSpan={2}
              >
                WRS
                <br />
                (단음절)
              </th>
              <th className="audiogram_speech_detail_th audiogram_speech_detail_th--wrs">
                Speech Lv
              </th>
              <td className="p-4px">
                {renderDbCell(fields.rWrsSpeechLv, 'dB', 'r')}
              </td>
              <td className="p-4px">
                {renderDbCell(fields.lWrsSpeechLv, 'dB', 'l')}
              </td>
              <td className="p-4px">
                {renderDbCell(fields.auWrsSpeechLv, 'dB', 'au')}
              </td>
            </tr>
            <tr className="audiogram_speech_row audiogram_speech_row--wrs">
              <th className="audiogram_speech_detail_th audiogram_speech_detail_th--wrs">
                Score
              </th>
              <td className="p-4px">
                {renderDbCell(fields.rWrsSpeechScore, '%', 'r')}
              </td>
              <td className="p-4px">
                {renderDbCell(fields.lWrsSpeechScore, '%', 'l')}
              </td>
              <td className="p-4px">
                {renderDbCell(fields.auWrsSpeechScore, '%', 'au')}
              </td>
            </tr>

            <tr className="audiogram_speech_row audiogram_speech_row--wrs">
              <th
                className="gbr audiogram_speech_group_th audiogram_speech_group_th--wrs"
                rowSpan={2}
              >
                WRS
                <br />
                in Noise
              </th>
              <th className="audiogram_speech_detail_th audiogram_speech_detail_th--wrs">
                Noise Lv
              </th>
              <td className="p-4px">
                {renderDbCell(fields.rWrsNoiseLv, 'dB', 'r')}
              </td>
              <td className="p-4px">
                {renderDbCell(fields.lWrsNoiseLv, 'dB', 'l')}
              </td>
              <td className="p-4px">
                {renderDbCell(fields.auWrsNoiseLv, 'dB', 'au')}
              </td>
            </tr>
            <tr className="audiogram_speech_row audiogram_speech_row--wrs">
              <th className="audiogram_speech_detail_th audiogram_speech_detail_th--wrs">
                Score
              </th>
              <td className="p-4px">
                {renderDbCell(fields.rWrsNoiseScore, '%', 'r')}
              </td>
              <td className="p-4px">
                {renderDbCell(fields.lWrsNoiseScore, '%', 'l')}
              </td>
              <td className="p-4px">
                {renderDbCell(fields.auWrsNoiseScore, '%', 'au')}
              </td>
            </tr>

            <tr className="audiogram_speech_row audiogram_speech_row--srs">
              <th
                className="gbr audiogram_speech_group_th audiogram_speech_group_th--srs"
                rowSpan={2}
              >
                SRS
                <br />
                (문장)
              </th>
              <th className="audiogram_speech_detail_th audiogram_speech_detail_th--srs">
                Speech Lv
              </th>
              <td className="p-4px">
                {renderDbCell(fields.rSrsSpeechLv, 'dB', 'r')}
              </td>
              <td className="p-4px">
                {renderDbCell(fields.lSrsSpeechLv, 'dB', 'l')}
              </td>
              <td className="p-4px">
                {renderDbCell(fields.auSrsSpeechLv, 'dB', 'au')}
              </td>
            </tr>
            <tr className="audiogram_speech_row audiogram_speech_row--srs">
              <th className="audiogram_speech_detail_th audiogram_speech_detail_th--srs">
                Score
              </th>
              <td className="p-4px">{renderDbCell(fields.rSrs, '%', 'r')}</td>
              <td className="p-4px">{renderDbCell(fields.lSrs, '%', 'l')}</td>
              <td className="p-4px">{renderDbCell(fields.auSrs, '%', 'au')}</td>
            </tr>

            <tr className="audiogram_speech_row audiogram_speech_row--srs">
              <th
                className="gbr audiogram_speech_group_th audiogram_speech_group_th--srs"
                rowSpan={2}
              >
                SRS
                <br />
                in Noise
              </th>
              <th className="audiogram_speech_detail_th audiogram_speech_detail_th--srs">
                Noise Lv
              </th>
              <td className="p-4px">
                {renderDbCell(fields.rSrsNoiseLv, 'dB', 'r')}
              </td>
              <td className="p-4px">
                {renderDbCell(fields.lSrsNoiseLv, 'dB', 'l')}
              </td>
              <td className="p-4px">
                {renderDbCell(fields.auSrsNoiseLv, 'dB', 'au')}
              </td>
            </tr>
            <tr className="audiogram_speech_row audiogram_speech_row--srs">
              <th className="audiogram_speech_detail_th audiogram_speech_detail_th--srs">
                Score
              </th>
              <td className="p-4px">
                {renderDbCell(fields.rSrsNoiseScore, '%', 'r')}
              </td>
              <td className="p-4px">
                {renderDbCell(fields.lSrsNoiseScore, '%', 'l')}
              </td>
              <td className="p-4px">
                {renderDbCell(fields.auSrsNoiseScore, '%', 'au')}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}

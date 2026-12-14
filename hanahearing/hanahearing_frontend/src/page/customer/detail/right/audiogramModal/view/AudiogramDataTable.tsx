import { useCallback, useState } from 'react';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { Audiogram } from '../../../interface/audiogram';
import {
  SPEECH_RECOGNITION_FIELD_KEYS,
  SpeechPhase,
} from '../edit/audiogramSpeechFieldKeys';

interface AudiogramDataTableProps {
  selectedAudiogram: Audiogram | null;
}

export default function AudiogramDataTable({
  selectedAudiogram,
}: AudiogramDataTableProps) {
  const [speechPhase, setSpeechPhase] = useState<SpeechPhase>('before');
  const fields = SPEECH_RECOGNITION_FIELD_KEYS[speechPhase];
  const speechInputClassName = (ear: 'r' | 'l' | 'au') =>
    `audiogram_view_value audiogram_view_value--${ear}`;

  const formatValue = useCallback(
    (value: number | null | undefined, unit: string = '') => {
      if (value === null || value === undefined) {
        return '';
      }
      return `${value} ${unit}`.trim();
    },
    [],
  );

  const readField = (fieldKey: keyof typeof fields) => {
    const apiKey = fields[fieldKey] as keyof Audiogram;
    return selectedAudiogram?.[apiKey] as number | null | undefined;
  };

  return (
    <>
      <table className="table table-bordered my_table mw-unset w-100 audiogram_view_table">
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
            <td className="text-end">
              <span className={speechInputClassName('r')}>
                {formatValue(selectedAudiogram?.rSrt, 'dB')}
              </span>
            </td>
            <td className="text-end">
              <span className={speechInputClassName('l')}>
                {formatValue(selectedAudiogram?.lSrt, 'dB')}
              </span>
            </td>
          </tr>
          <tr>
            <th colSpan={2}>MCL(어음최적수준)</th>
            <td className="text-end">
              <span className={speechInputClassName('r')}>
                {formatValue(selectedAudiogram?.rMcl, 'dB')}
              </span>
            </td>
            <td className="text-end">
              <span className={speechInputClassName('l')}>
                {formatValue(selectedAudiogram?.lMcl, 'dB')}
              </span>
            </td>
          </tr>
          <tr>
            <th colSpan={2}>UCL(어음불쾌수준)</th>
            <td className="text-end">
              <span className={speechInputClassName('r')}>
                {formatValue(selectedAudiogram?.rUcl, 'dB')}
              </span>
            </td>
            <td className="text-end">
              <span className={speechInputClassName('l')}>
                {formatValue(selectedAudiogram?.lUcl, 'dB')}
              </span>
            </td>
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

      <table
        key={speechPhase}
        className="table table-bordered my_table mw-unset w-100 audiogram_view_table"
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
            <td className="text-end">
              <span className={speechInputClassName('r')}>
                {formatValue(readField('rWrsSpeechLv'), 'dB')}
              </span>
            </td>
            <td className="text-end">
              <span className={speechInputClassName('l')}>
                {formatValue(readField('lWrsSpeechLv'), 'dB')}
              </span>
            </td>
            <td className="text-end">
              <span className={speechInputClassName('au')}>
                {formatValue(readField('auWrsSpeechLv'), 'dB')}
              </span>
            </td>
          </tr>
          <tr className="audiogram_speech_row audiogram_speech_row--wrs">
            <th className="audiogram_speech_detail_th audiogram_speech_detail_th--wrs">
              Score
            </th>
            <td className="text-end">
              <span className={speechInputClassName('r')}>
                {formatValue(readField('rWrsSpeechScore'), '%')}
              </span>
            </td>
            <td className="text-end">
              <span className={speechInputClassName('l')}>
                {formatValue(readField('lWrsSpeechScore'), '%')}
              </span>
            </td>
            <td className="text-end">
              <span className={speechInputClassName('au')}>
                {formatValue(readField('auWrsSpeechScore'), '%')}
              </span>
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
            <td className="text-end">
              <span className={speechInputClassName('r')}>
                {formatValue(readField('rWrsNoiseLv'), 'dB')}
              </span>
            </td>
            <td className="text-end">
              <span className={speechInputClassName('l')}>
                {formatValue(readField('lWrsNoiseLv'), 'dB')}
              </span>
            </td>
            <td className="text-end">
              <span className={speechInputClassName('au')}>
                {formatValue(readField('auWrsNoiseLv'), 'dB')}
              </span>
            </td>
          </tr>
          <tr className="audiogram_speech_row audiogram_speech_row--wrs">
            <th className="audiogram_speech_detail_th audiogram_speech_detail_th--wrs">
              Score
            </th>
            <td className="text-end">
              <span className={speechInputClassName('r')}>
                {formatValue(readField('rWrsNoiseScore'), '%')}
              </span>
            </td>
            <td className="text-end">
              <span className={speechInputClassName('l')}>
                {formatValue(readField('lWrsNoiseScore'), '%')}
              </span>
            </td>
            <td className="text-end">
              <span className={speechInputClassName('au')}>
                {formatValue(readField('auWrsNoiseScore'), '%')}
              </span>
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
            <td className="text-end">
              <span className={speechInputClassName('r')}>
                {formatValue(readField('rSrsSpeechLv'), 'dB')}
              </span>
            </td>
            <td className="text-end">
              <span className={speechInputClassName('l')}>
                {formatValue(readField('lSrsSpeechLv'), 'dB')}
              </span>
            </td>
            <td className="text-end">
              <span className={speechInputClassName('au')}>
                {formatValue(readField('auSrsSpeechLv'), 'dB')}
              </span>
            </td>
          </tr>
          <tr className="audiogram_speech_row audiogram_speech_row--srs">
            <th className="audiogram_speech_detail_th audiogram_speech_detail_th--srs">
              Score
            </th>
            <td className="text-end">
              <span className={speechInputClassName('r')}>
                {formatValue(readField('rSrs'), '%')}
              </span>
            </td>
            <td className="text-end">
              <span className={speechInputClassName('l')}>
                {formatValue(readField('lSrs'), '%')}
              </span>
            </td>
            <td className="text-end">
              <span className={speechInputClassName('au')}>
                {formatValue(readField('auSrs'), '%')}
              </span>
            </td>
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
            <td className="text-end">
              <span className={speechInputClassName('r')}>
                {formatValue(readField('rSrsNoiseLv'), 'dB')}
              </span>
            </td>
            <td className="text-end">
              <span className={speechInputClassName('l')}>
                {formatValue(readField('lSrsNoiseLv'), 'dB')}
              </span>
            </td>
            <td className="text-end">
              <span className={speechInputClassName('au')}>
                {formatValue(readField('auSrsNoiseLv'), 'dB')}
              </span>
            </td>
          </tr>
          <tr className="audiogram_speech_row audiogram_speech_row--srs">
            <th className="audiogram_speech_detail_th audiogram_speech_detail_th--srs">
              Score
            </th>
            <td className="text-end">
              <span className={speechInputClassName('r')}>
                {formatValue(readField('rSrsNoiseScore'), '%')}
              </span>
            </td>
            <td className="text-end">
              <span className={speechInputClassName('l')}>
                {formatValue(readField('lSrsNoiseScore'), '%')}
              </span>
            </td>
            <td className="text-end">
              <span className={speechInputClassName('au')}>
                {formatValue(readField('auSrsNoiseScore'), '%')}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </>
  );
}

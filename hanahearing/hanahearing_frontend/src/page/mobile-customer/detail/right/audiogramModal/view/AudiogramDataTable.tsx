import { useCallback } from 'react';
import { Audiogram } from '../../../interface/audiogram';

interface AudiogramDataTableProps {
  selectedAudiogram: Audiogram | null;
}

export default function AudiogramDataTable({
  selectedAudiogram,
}: AudiogramDataTableProps) {
  // 데이터 표시용 헬퍼 함수
  const formatValue = useCallback(
    (value: number | null | undefined, unit: string = '') => {
      if (value === null || value === undefined) {
        return '';
      }
      return `${value} ${unit}`;
    },
    [],
  );

  return (
    <table className="table table-bordered my_table mw-unset w-100">
      <colgroup>
        <col style={{ width: '100px' }} />
        <col style={{ width: '110px' }} />
        <col style={{ width: '120px' }} />
        <col style={{ width: '120px' }} />
      </colgroup>
      <tbody>
        <tr>
          <th className="text-end" colSpan={2}></th>
          <th className="text-center">R</th>
          <th className="text-center">L</th>
        </tr>
        <tr>
          <th colSpan={2}>SRT(어음청취역치)</th>
          <td className="text-end">
            {formatValue(selectedAudiogram?.rSrt, 'dB')}
          </td>
          <td className="text-end">
            {formatValue(selectedAudiogram?.lSrt, 'dB')}
          </td>
        </tr>
        <tr>
          <th colSpan={2}>MCL(최적수준)</th>
          <td className="text-end">
            {formatValue(selectedAudiogram?.rMcl, 'dB')}
          </td>
          <td className="text-end">
            {formatValue(selectedAudiogram?.lMcl, 'dB')}
          </td>
        </tr>
        <tr>
          <th colSpan={2}>UCL(불쾌수준)</th>
          <td className="text-end">
            {formatValue(selectedAudiogram?.rUcl, 'dB')}
          </td>
          <td className="text-end">
            {formatValue(selectedAudiogram?.lUcl, 'dB')}
          </td>
        </tr>
        <tr>
          <th className="gbr" rowSpan={2}>
            WRS
            <br />
            (어음인지도)
          </th>
          <th>Speech Lv</th>
          <td className="text-end">
            {formatValue(selectedAudiogram?.rWrsSpeechLv, 'dB')}
          </td>
          <td className="text-end">
            {formatValue(selectedAudiogram?.lWrsSpeechLv, 'dB')}
          </td>
        </tr>
        <tr>
          <th>Score</th>
          <td className="text-end">
            {formatValue(selectedAudiogram?.rWrsSpeechScore, '%')}
          </td>
          <td className="text-end">
            {formatValue(selectedAudiogram?.lWrsSpeechScore, '%')}
          </td>
        </tr>
        <tr>
          <th className="gbr" rowSpan={2}>
            WRS
            <br />
            in Noise
          </th>
          <th>Noise Lv</th>
          <td className="text-end">
            {formatValue(selectedAudiogram?.rWrsNoiseLv, 'dB')}
          </td>
          <td className="text-end">
            {formatValue(selectedAudiogram?.lWrsNoiseLv, 'dB')}
          </td>
        </tr>
        <tr>
          <th>Score</th>
          <td className="text-end">
            {formatValue(selectedAudiogram?.rWrsNoiseScore, '%')}
          </td>
          <td className="text-end">
            {formatValue(selectedAudiogram?.lWrsNoiseScore, '%')}
          </td>
        </tr>
        <tr>
          <th colSpan={2}>SRS (문장인지도)</th>
          <td className="text-end">
            {formatValue(selectedAudiogram?.rSrs, '%')}
          </td>
          <td className="text-end">
            {formatValue(selectedAudiogram?.lSrs, '%')}
          </td>
        </tr>
        <tr>
          <th rowSpan={2}>
            SRS
            <br />
            in Noise
          </th>
          <th>Noise Lv</th>
          <td className="text-end">
            {formatValue(selectedAudiogram?.rSrsNoiseLv, 'dB')}
          </td>
          <td className="text-end">
            {formatValue(selectedAudiogram?.lSrsNoiseLv, 'dB')}
          </td>
        </tr>
        <tr>
          <th>Score</th>
          <td className="text-end">
            {formatValue(selectedAudiogram?.rSrsNoiseScore, '%')}
          </td>
          <td className="text-end">
            {formatValue(selectedAudiogram?.lSrsNoiseScore, '%')}
          </td>
        </tr>
      </tbody>
    </table>
  );
}

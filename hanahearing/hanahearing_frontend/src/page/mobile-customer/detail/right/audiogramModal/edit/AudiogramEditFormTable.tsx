import { useFormContext } from 'react-hook-form';
import { audiogramNumericLatinInputProps } from '../../../../../../common/utils/audiogramLatinInputProps';
import { useNumericInput } from '../hooks/useNumericInput';

export default function AudiogramEditFormTable() {
  const { register, setValue } = useFormContext();
  const { handleNumericKeyDown, createBlurHandler } = useNumericInput({
    setValue,
  });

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

        {/* SRT(어음청취역치) */}
        <tr>
          <th colSpan={2}>SRT(어음청취역치)</th>
          <td className="p-4px">
            <div className="flex-center-start">
              <input
                type="text"
                className="form-control w-90px"
                {...register('rSrt', {
                  onBlur: createBlurHandler('rSrt'),
                })}
                {...audiogramNumericLatinInputProps}
                onKeyDown={handleNumericKeyDown}
              />
              <span className="f-15 color-000 ms-3px">dB</span>
            </div>
          </td>
          <td className="p-4px">
            <div className="flex-center-start">
              <input
                type="text"
                className="form-control w-90px"
                {...register('lSrt', {
                  onBlur: createBlurHandler('lSrt'),
                })}
                {...audiogramNumericLatinInputProps}
                onKeyDown={handleNumericKeyDown}
              />
              <span className="f-15 color-000 ms-3px">dB</span>
            </div>
          </td>
        </tr>

        {/* MCL(최적수준) */}
        <tr>
          <th colSpan={2}>MCL(최적수준)</th>
          <td className="p-4px">
            <div className="flex-center-start">
              <input
                type="text"
                className="form-control w-90px"
                {...register('rMcl', {
                  onBlur: createBlurHandler('rMcl'),
                })}
                {...audiogramNumericLatinInputProps}
                onKeyDown={handleNumericKeyDown}
              />
              <span className="f-15 color-000 ms-3px">dB</span>
            </div>
          </td>
          <td className="p-4px">
            <div className="flex-center-start">
              <input
                type="text"
                className="form-control w-90px"
                {...register('lMcl', {
                  onBlur: createBlurHandler('lMcl'),
                })}
                {...audiogramNumericLatinInputProps}
                onKeyDown={handleNumericKeyDown}
              />
              <span className="f-15 color-000 ms-3px">dB</span>
            </div>
          </td>
        </tr>

        {/* UCL(불쾌수준) */}
        <tr>
          <th colSpan={2}>UCL(불쾌수준)</th>
          <td className="p-4px">
            <div className="flex-center-start">
              <input
                type="text"
                className="form-control w-90px"
                {...register('rUcl', {
                  onBlur: createBlurHandler('rUcl'),
                })}
                {...audiogramNumericLatinInputProps}
                onKeyDown={handleNumericKeyDown}
              />
              <span className="f-15 color-000 ms-3px">dB</span>
            </div>
          </td>
          <td className="p-4px">
            <div className="flex-center-start">
              <input
                type="text"
                className="form-control w-90px"
                {...register('lUcl', {
                  onBlur: createBlurHandler('lUcl'),
                })}
                {...audiogramNumericLatinInputProps}
                onKeyDown={handleNumericKeyDown}
              />
              <span className="f-15 color-000 ms-3px">dB</span>
            </div>
          </td>
        </tr>

        {/* WRS(어음인지도) - Speech Lv */}
        <tr>
          <th className="gbr" rowSpan={2}>
            WRS
            <br />
            (어음인지도)
          </th>
          <th>Speech Lv</th>
          <td className="p-4px">
            <div className="flex-center-start">
              <input
                type="text"
                className="form-control w-90px"
                {...register('rWrsSpeechLv', {
                  onBlur: createBlurHandler('rWrsSpeechLv', false),
                  setValueAs: (v) =>
                    v === '' || v === null || v === undefined
                      ? null
                      : Number.isNaN(Number(v))
                        ? null
                        : Number(v),
                })}
                {...audiogramNumericLatinInputProps}
                onKeyDown={handleNumericKeyDown}
              />
              <span className="f-15 color-000 ms-3px">dB</span>
            </div>
          </td>
          <td className="p-4px">
            <div className="flex-center-start">
              <input
                type="text"
                className="form-control w-90px"
                {...register('lWrsSpeechLv', {
                  onBlur: createBlurHandler('lWrsSpeechLv', false),
                  setValueAs: (v) =>
                    v === '' || v === null || v === undefined
                      ? null
                      : Number.isNaN(Number(v))
                        ? null
                        : Number(v),
                })}
                {...audiogramNumericLatinInputProps}
                onKeyDown={handleNumericKeyDown}
              />
              <span className="f-15 color-000 ms-3px">dB</span>
            </div>
          </td>
        </tr>

        {/* WRS(어음인지도) - Score */}
        <tr>
          <th>Score</th>
          <td className="p-4px">
            <div className="flex-center-start">
              <input
                type="text"
                className="form-control w-90px"
                {...register('rWrsSpeechScore', {
                  onBlur: createBlurHandler('rWrsSpeechScore', false),
                  setValueAs: (v) =>
                    v === '' || v === null || v === undefined
                      ? null
                      : Number.isNaN(Number(v))
                        ? null
                        : Number(v),
                })}
                {...audiogramNumericLatinInputProps}
                onKeyDown={handleNumericKeyDown}
              />
              <span className="f-15 color-000 ms-5px">%</span>
            </div>
          </td>
          <td className="p-4px">
            <div className="flex-center-start">
              <input
                type="text"
                className="form-control w-90px"
                {...register('lWrsSpeechScore', {
                  onBlur: createBlurHandler('lWrsSpeechScore', false),
                  setValueAs: (v) =>
                    v === '' || v === null || v === undefined
                      ? null
                      : Number.isNaN(Number(v))
                        ? null
                        : Number(v),
                })}
                {...audiogramNumericLatinInputProps}
                onKeyDown={handleNumericKeyDown}
              />
              <span className="f-15 color-000 ms-5px">%</span>
            </div>
          </td>
        </tr>

        {/* WRS in Noise - Noise Lv */}
        <tr>
          <th className="gbr" rowSpan={2}>
            WRS
            <br />
            in Noise
          </th>
          <th>Noise Lv</th>
          <td className="p-4px">
            <div className="flex-center-start">
              <input
                type="text"
                className="form-control w-90px"
                {...register('rWrsNoiseLv', {
                  onBlur: createBlurHandler('rWrsNoiseLv', false),
                  setValueAs: (v) =>
                    v === '' || v === null || v === undefined
                      ? null
                      : Number.isNaN(Number(v))
                        ? null
                        : Number(v),
                })}
                {...audiogramNumericLatinInputProps}
                onKeyDown={handleNumericKeyDown}
              />
              <span className="f-15 color-000 ms-3px">dB</span>
            </div>
          </td>
          <td className="p-4px">
            <div className="flex-center-start">
              <input
                type="text"
                className="form-control w-90px"
                {...register('lWrsNoiseLv', {
                  onBlur: createBlurHandler('lWrsNoiseLv', false),
                  setValueAs: (v) =>
                    v === '' || v === null || v === undefined
                      ? null
                      : Number.isNaN(Number(v))
                        ? null
                        : Number(v),
                })}
                {...audiogramNumericLatinInputProps}
                onKeyDown={handleNumericKeyDown}
              />
              <span className="f-15 color-000 ms-3px">dB</span>
            </div>
          </td>
        </tr>

        {/* WRS in Noise - Score */}
        <tr>
          <th>Score</th>
          <td className="p-4px">
            <div className="flex-center-start">
              <input
                type="text"
                className="form-control w-90px"
                {...register('rWrsNoiseScore', {
                  onBlur: createBlurHandler('rWrsNoiseScore', false),
                  setValueAs: (v) =>
                    v === '' || v === null || v === undefined
                      ? null
                      : Number.isNaN(Number(v))
                        ? null
                        : Number(v),
                })}
                {...audiogramNumericLatinInputProps}
                onKeyDown={handleNumericKeyDown}
              />
              <span className="f-15 color-000 ms-5px">%</span>
            </div>
          </td>
          <td className="p-4px">
            <div className="flex-center-start">
              <input
                type="text"
                className="form-control w-90px"
                {...register('lWrsNoiseScore', {
                  onBlur: createBlurHandler('lWrsNoiseScore', false),
                  setValueAs: (v) =>
                    v === '' || v === null || v === undefined
                      ? null
                      : Number.isNaN(Number(v))
                        ? null
                        : Number(v),
                })}
                {...audiogramNumericLatinInputProps}
                onKeyDown={handleNumericKeyDown}
              />
              <span className="f-15 color-000 ms-5px">%</span>
            </div>
          </td>
        </tr>

        {/* SRS(문장인지도) */}
        <tr>
          <th colSpan={2}>SRS (문장인지도)</th>
          <td className="p-4px">
            <div className="flex-center-start">
              <input
                type="text"
                className="form-control w-90px"
                {...register('rSrs', {
                  onBlur: createBlurHandler('rSrs', false),
                  setValueAs: (v) =>
                    v === '' || v === null || v === undefined
                      ? null
                      : Number.isNaN(Number(v))
                        ? null
                        : Number(v),
                })}
                {...audiogramNumericLatinInputProps}
                onKeyDown={handleNumericKeyDown}
              />
              <span className="f-15 color-000 ms-5px">%</span>
            </div>
          </td>
          <td className="p-4px">
            <div className="flex-center-start">
              <input
                type="text"
                className="form-control w-90px"
                {...register('lSrs', {
                  onBlur: createBlurHandler('lSrs', false),
                  setValueAs: (v) =>
                    v === '' || v === null || v === undefined
                      ? null
                      : Number.isNaN(Number(v))
                        ? null
                        : Number(v),
                })}
                {...audiogramNumericLatinInputProps}
                onKeyDown={handleNumericKeyDown}
              />
              <span className="f-15 color-000 ms-5px">%</span>
            </div>
          </td>
        </tr>

        {/* SRS in Noise - Noise Lv */}
        <tr>
          <th rowSpan={2}>
            SRS
            <br />
            in Noise
          </th>
          <th>Noise Lv</th>
          <td className="p-4px">
            <div className="flex-center-start">
              <input
                type="text"
                className="form-control w-90px"
                {...register('rSrsNoiseLv', {
                  onBlur: createBlurHandler('rSrsNoiseLv', false),
                  setValueAs: (v) =>
                    v === '' || v === null || v === undefined
                      ? null
                      : Number.isNaN(Number(v))
                        ? null
                        : Number(v),
                })}
                {...audiogramNumericLatinInputProps}
                onKeyDown={handleNumericKeyDown}
              />
              <span className="f-15 color-000 ms-3px">dB</span>
            </div>
          </td>
          <td className="p-4px">
            <div className="flex-center-start">
              <input
                type="text"
                className="form-control w-90px"
                {...register('lSrsNoiseLv', {
                  onBlur: createBlurHandler('lSrsNoiseLv', false),
                  setValueAs: (v) =>
                    v === '' || v === null || v === undefined
                      ? null
                      : Number.isNaN(Number(v))
                        ? null
                        : Number(v),
                })}
                {...audiogramNumericLatinInputProps}
                onKeyDown={handleNumericKeyDown}
              />
              <span className="f-15 color-000 ms-3px">dB</span>
            </div>
          </td>
        </tr>

        {/* SRS in Noise - Score */}
        <tr>
          <th>Score</th>
          <td className="p-4px">
            <div className="flex-center-start">
              <input
                type="text"
                className="form-control w-90px"
                {...register('rSrsNoiseScore', {
                  onBlur: createBlurHandler('rSrsNoiseScore', false),
                  setValueAs: (v) =>
                    v === '' || v === null || v === undefined
                      ? null
                      : Number.isNaN(Number(v))
                        ? null
                        : Number(v),
                })}
                {...audiogramNumericLatinInputProps}
                onKeyDown={handleNumericKeyDown}
              />
              <span className="f-15 color-000 ms-5px">%</span>
            </div>
          </td>
          <td className="p-4px">
            <div className="flex-center-start">
              <input
                type="text"
                className="form-control w-90px"
                {...register('lSrsNoiseScore', {
                  onBlur: createBlurHandler('lSrsNoiseScore', false),
                  setValueAs: (v) =>
                    v === '' || v === null || v === undefined
                      ? null
                      : Number.isNaN(Number(v))
                        ? null
                        : Number(v),
                })}
                {...audiogramNumericLatinInputProps}
                onKeyDown={handleNumericKeyDown}
              />
              <span className="f-15 color-000 ms-5px">%</span>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  );
}

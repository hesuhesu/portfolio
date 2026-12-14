import { useFieldArray, useFormContext } from 'react-hook-form';
import { PostBrandTemplatesCreateApiForm } from '../../../interface';

const LINK_TYPE_OPTIONS: { value: string; label: string }[] = [
  { value: 'AC', label: 'AC (앱 연결)' },
  { value: 'DS', label: 'DS (배송조회)' },
  { value: 'WL', label: 'WL (웹링크)' },
  { value: 'AL', label: 'AL (앱링크)' },
  { value: 'BK', label: 'BK (봇 키워드)' },
  { value: 'MD', label: 'MD (메시지 전송)' },
];

const BrandTemplateButtonsEditor = () => {
  const { control, register, watch, setValue } =
    useFormContext<PostBrandTemplatesCreateApiForm>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'templateButton',
  });

  const buttons = watch('templateButton');

  const handleLinkTypeChange = (index: number, value: string) => {
    setValue(`templateButton.${index}.linkType`, value as any);
    // 미사용 필드 비움 (백엔드에서 무시하더라도 명시적으로 정리)
    if (value !== 'WL') {
      setValue(`templateButton.${index}.linkM`, '');
      setValue(`templateButton.${index}.linkP`, '');
    }
    if (value !== 'AL') {
      setValue(`templateButton.${index}.linkI`, '');
      setValue(`templateButton.${index}.linkA`, '');
    }
  };

  return (
    <div className="mt-10px">
      <div className="d-flex justify-content-between align-items-center mb-5px">
        <span className="fw-bold">버튼 (최대 3개)</span>
        <button
          type="button"
          className="btn btn-light color-3 w-40px btn_xs"
          onClick={() =>
            fields.length < 3 &&
            append({
              name: '',
              linkType: '',
              linkM: '',
              linkP: '',
              linkI: '',
              linkA: '',
            })
          }
          disabled={fields.length >= 3}
        >
          +
        </button>
      </div>

      {fields.length > 0 && (
        <table className="table table-bordered my_table mb-0">
          <colgroup>
            <col style={{ width: 'auto' }} />
            <col style={{ width: '160px' }} />
            <col style={{ width: 'auto' }} />
            <col style={{ width: '40px' }} />
          </colgroup>
          <thead>
            <tr>
              <th>버튼명</th>
              <th>링크 타입</th>
              <th>링크 값</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {fields.map((field, index) => {
              const linkType = buttons?.[index]?.linkType ?? '';
              return (
                <tr key={field.id}>
                  <td className="p-4px">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="버튼명"
                      {...register(`templateButton.${index}.name` as const)}
                    />
                  </td>
                  <td className="p-4px">
                    <select
                      className="form-select pointer"
                      value={linkType}
                      onChange={(e) =>
                        handleLinkTypeChange(index, e.target.value)
                      }
                    >
                      <option value="">선택</option>
                      {LINK_TYPE_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="p-4px">
                    {linkType === 'WL' && (
                      <div className="d-flex flex-column gap-4px">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="모바일 URL (linkM)"
                          {...register(
                            `templateButton.${index}.linkM` as const,
                          )}
                        />
                        <input
                          type="text"
                          className="form-control"
                          placeholder="PC URL (linkP)"
                          {...register(
                            `templateButton.${index}.linkP` as const,
                          )}
                        />
                      </div>
                    )}
                    {linkType === 'AL' && (
                      <div className="d-flex flex-column gap-4px">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="iOS URL (linkI)"
                          {...register(
                            `templateButton.${index}.linkI` as const,
                          )}
                        />
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Android URL (linkA)"
                          {...register(
                            `templateButton.${index}.linkA` as const,
                          )}
                        />
                      </div>
                    )}
                    {(linkType === 'AC' ||
                      linkType === 'DS' ||
                      linkType === 'BK' ||
                      linkType === 'MD' ||
                      linkType === '') && <span className="text-muted">-</span>}
                  </td>
                  <td className="text-center p-4px">
                    <button
                      type="button"
                      className="btn btn-default p-0 m-auto"
                      onClick={() => remove(index)}
                    >
                      <img
                        src={`${process.env.PUBLIC_URL}/assets/icons/icon_btn_del_file.svg`}
                        className="m-0"
                        alt="삭제"
                      />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default BrandTemplateButtonsEditor;

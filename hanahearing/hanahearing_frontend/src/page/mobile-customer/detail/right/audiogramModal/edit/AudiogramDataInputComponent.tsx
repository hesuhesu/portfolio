import React, { useEffect } from 'react';
import { useFormContext } from 'react-hook-form';
import { audiogramCommaLatinInputProps } from '../../../../../../common/utils/audiogramLatinInputProps';

interface AudiogramDataInputComponentProps {
  activeTab: 'R' | 'L';
  isAided: boolean;
  handleCommaKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  handleCommaInput: (e: React.FormEvent<HTMLInputElement>) => void;
  createCommaBlurHandler: (
    fieldName: string,
  ) => (e: React.FocusEvent<HTMLInputElement>) => void;
  getFieldName: (
    type: 'click' | 'shiftClick' | 'uclClick' | 'mclClick',
  ) => string;
}

const FF_FIELDS: { field: 'rFf' | 'lFf'; label: string }[] = [
  { field: 'lFf', label: 'Unaided(click)' },
  { field: 'rFf', label: 'Aided(ctrl+click)' },
];

export default function AudiogramDataInputComponent({
  activeTab,
  isAided,
  handleCommaKeyDown,
  handleCommaInput,
  createCommaBlurHandler,
  getFieldName,
}: AudiogramDataInputComponentProps) {
  const { register, setValue, getValues } = useFormContext();

  const clickFieldName = getFieldName('click');
  const shiftClickFieldName = getFieldName('shiftClick');
  const uclClickFieldName = getFieldName('uclClick');
  const mclClickFieldName = getFieldName('mclClick');

  // R/L 탭 전환 시 register 필드명이 바뀌므로 폼 값을 input에 다시 반영
  useEffect(() => {
    if (isAided) return;

    const currentValues = getValues();
    setValue(clickFieldName, currentValues[clickFieldName] || '');
    setValue(shiftClickFieldName, currentValues[shiftClickFieldName] || '');
    setValue(uclClickFieldName, currentValues[uclClickFieldName] || '');
    setValue(mclClickFieldName, currentValues[mclClickFieldName] || '');
  }, [
    activeTab,
    isAided,
    clickFieldName,
    shiftClickFieldName,
    uclClickFieldName,
    mclClickFieldName,
    setValue,
    getValues,
  ]);

  // FF 모드: rFf=Aided, lFf=Unaided (RL 탭 없이 동시 표시)
  if (isAided) {
    return (
      <>
        {FF_FIELDS.map(({ field, label }) => (
          <tr key={field}>
            <th>{label}</th>
            <td className="p-4px">
              <input
                type="text"
                className="form-control"
                {...register(field, {
                  onChange: handleCommaInput,
                  onBlur: createCommaBlurHandler(field),
                })}
                {...audiogramCommaLatinInputProps}
                onKeyDown={handleCommaKeyDown}
              />
            </td>
          </tr>
        ))}
      </>
    );
  }

  // 일반 모드 (기본/마스킹) 렌더링
  return (
    <>
      <tr>
        <th>기도(click)</th>
        <td className="p-4px">
          <input
            type="text"
            className="form-control"
            {...register(clickFieldName, {
              onChange: handleCommaInput,
              onBlur: createCommaBlurHandler(clickFieldName),
            })}
            {...audiogramCommaLatinInputProps}
            onKeyDown={handleCommaKeyDown}
          />
        </td>
      </tr>
      <tr>
        <th>골도(shift+click)</th>
        <td className="p-4px">
          <input
            type="text"
            className="form-control"
            {...register(shiftClickFieldName, {
              onChange: handleCommaInput,
              onBlur: createCommaBlurHandler(shiftClickFieldName),
            })}
            {...audiogramCommaLatinInputProps}
            onKeyDown={handleCommaKeyDown}
          />
        </td>
      </tr>
      {!uclClickFieldName.includes('Masking') && (
        <>
          <tr>
            <th>UCL(ctrl+click)</th>
            <td className="p-4px">
              <input
                type="text"
                className="form-control"
                {...register(uclClickFieldName, {
                  onChange: handleCommaInput,
                  onBlur: createCommaBlurHandler(uclClickFieldName),
                })}
                {...audiogramCommaLatinInputProps}
                onKeyDown={handleCommaKeyDown}
              />
            </td>
          </tr>
          <tr>
            <th>MCL(ctrl+shift+click)</th>
            <td className="p-4px">
              <input
                type="text"
                className="form-control"
                {...register(mclClickFieldName, {
                  onChange: handleCommaInput,
                  onBlur: createCommaBlurHandler(mclClickFieldName),
                })}
                {...audiogramCommaLatinInputProps}
                onKeyDown={handleCommaKeyDown}
              />
            </td>
          </tr>
        </>
      )}
    </>
  );
}

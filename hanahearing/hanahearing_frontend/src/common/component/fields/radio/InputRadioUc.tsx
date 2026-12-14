import {
  Control,
  FieldPath,
  FieldValues,
  useController,
} from 'react-hook-form';
import { OptionRadioType } from './InputRadioC';

type Props<T extends FieldValues> = {
  control: Control<T>;
  name: FieldPath<T>;
  options: OptionRadioType[];
  wrapperClassName?: string;
  inputClassName?: string;
  labelClassName?: string;
  labelPosition?: 'fore' | 'rear' | 'none';
} & React.InputHTMLAttributes<HTMLInputElement>;

export default function InputRadioUc<T extends FieldValues>(props: Props<T>) {
  const {
    control,
    name,
    options,
    wrapperClassName = '',
    inputClassName = '',
    labelClassName = '',
    labelPosition = 'rear',
  } = props;

  const { field } = useController({ control: control, name: name });

  // 각 라디오 그룹이 DOM에서 고유한 name을 갖도록 첫 옵션 id에서 그룹명 파생
  // 같은 name을 가진 radio는 브라우저가 하나의 그룹으로 취급하므로,
  // 여러 폼 인스턴스가 동시에 렌더링될 때 간섭을 방지
  const radioGroupName = `${name}_${options[0]?.id ?? name}`;

  return (
    <>
      {options.map((el) => (
        <div className={`form-check ${wrapperClassName}`}>
          {labelPosition === 'fore' && (
            <label
              className={`form-check-label ${labelClassName}`}
              htmlFor={el.id}
            >
              {el.label}
            </label>
          )}
          <input
            {...field}
            {...props}
            name={radioGroupName}
            className={`form-check-input ${inputClassName}`}
            type="radio"
            id={el.id}
            checked={el.checked}
            onChange={() => field.onChange(el.value)}
          />
          {labelPosition === 'rear' && (
            <label
              className={`form-check-label ${labelClassName}`}
              htmlFor={el.id}
            >
              {el.label}
            </label>
          )}
        </div>
      ))}
    </>
  );
}

import {
  Control,
  FieldPath,
  FieldValues,
  useController,
} from 'react-hook-form';

type Props<T extends FieldValues> = {
  control: Control<T>;
  zipcodeKeyName: FieldPath<T>;
  addressKeyName: FieldPath<T>;
  title?: string;
  className?: string;
};

export default function DaumPostUc<T extends FieldValues>(props: Props<T>) {
  const {
    control,
    zipcodeKeyName,
    addressKeyName,
    title = '주소찾기',
    className = 'w-80px btn_sm ms-5px',
  } = props;

  const { field: zipcodeField } = useController({
    control: control,
    name: zipcodeKeyName,
  });
  const { field: addressField } = useController({
    control: control,
    name: addressKeyName,
  });

  const handlePostcode = () => {
    new window.daum.Postcode({
      popupTitle: '주소 찾기',
      oncomplete: (data: any) => {
        const zipcode = data.zonecode;
        const fullAddress = data.address;
        const extraAddress = data.addressType === 'R' ? data.bname || '' : '';
        const finalAddress = extraAddress
          ? `${fullAddress} (${extraAddress})`
          : fullAddress;

        zipcodeField.onChange(zipcode);
        addressField.onChange(finalAddress);
      },
    }).open();
  };

  return (
    <button
      className={`btn btn-success color-2 ${className}`}
      type="button"
      onClick={handlePostcode}
    >
      {title}
    </button>
  );
}

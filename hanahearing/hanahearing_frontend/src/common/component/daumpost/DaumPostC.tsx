// Controlled Component
// state 사용이므로, callback 이 되는 onChange 속성을 줘야함

// className 은 없을 수도 있음 나머지는 필수
// 일단 callback, callback2 는 각각 state 를 업데이트 하는 방식으로 구성함.

const DaumPostC = ({
  string, // 주소 - 1
  string2, // 주소 - 2
  callback,
  callback2,
  className = '',
  content,
}: {
  string: string;
  string2: string;
  callback: (value: string) => void;
  callback2: (value: string) => void;
  className: string;
  content: string;
}) => {
  const handlePostcode = () => {
    new window.daum.Postcode({
      oncomplete: (data: any) => {
        const fullAddress = data.address;
        const extraAddress = data.addressType === 'R' ? data.bname || '' : '';
        const finalAddress = extraAddress
          ? `${fullAddress} (${extraAddress})`
          : fullAddress;

        callback(data.zonecode);
        callback2(finalAddress);
      },
    }).open();
  };

  return (
    <button className={className} type="button" onClick={handlePostcode}>
      {content}
    </button>
  );
};

export default DaumPostC;

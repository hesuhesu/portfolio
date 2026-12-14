import { useCallback, useEffect } from 'react';

declare global {
  interface Window {
    daum: any;
  }
}

interface UseDaumPostcodeProps {
  setValue: any;
  postalCodeField?: string; // default: "postCode"
  addressField?: string; // default: "address"
}

export const useDaumPostcode = ({
  setValue,
  postalCodeField = 'postCode',
  addressField = 'address',
}: UseDaumPostcodeProps) => {
  useEffect(() => {
    const script = document.createElement('script');
    script.src =
      '//t1.daumcdn.net/mapjsapi/bundle/postcode/prod/postcode.v2.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const handleDaumPost = useCallback(() => {
    return new Promise((resolve, reject) => {
      if (!window.daum || !window.daum.Postcode) {
        alert('주소 검색 서비스를 사용할 수 없습니다.');
        reject('NOT_READY');
        return;
      }

      new window.daum.Postcode({
        oncomplete: (data: any) => {
          let fullAddress = data.address;
          let extraAddress = '';

          if (data.addressType === 'R') {
            if (data.bname) extraAddress += data.bname;
            if (data.buildingName)
              extraAddress +=
                extraAddress !== ''
                  ? `, ${data.buildingName}`
                  : data.buildingName;
            fullAddress += extraAddress !== '' ? ` (${extraAddress})` : '';
          }

          // ✨ form setter (옵션)
          if (setValue) {
            setValue(postalCodeField, data.zonecode);
            setValue(addressField, fullAddress);
          }

          // ✨ 리턴 데이터
          resolve({
            postCode: data.zonecode,
            address: fullAddress,
            sido: data.sido,
            sigungu: data.sigungu,
            buildingCode: data.buildingCode,
          });
        },
      }).open({
        left: window.screen.width / 2 - 250,
        top: window.screen.height / 2 - 300,
      });
    });
  }, [setValue, postalCodeField, addressField]);

  return handleDaumPost;
};

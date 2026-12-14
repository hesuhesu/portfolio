import { useCallback, useEffect } from 'react';
import { useController } from 'react-hook-form';

declare global {
  interface Window {
    daum: any;
  }
}

interface FieldMap {
  postCode: string;
  address: string;
  // 필요시 더 확장 가능
}

interface UseDaumPostcodeProps<FormType extends Record<string, any>> {
  control: any;
  fieldMap?: FieldMap;
  // 기본적으로 { postCode: "postCode", address: "address" }
}

export const useDaumPostcode = <FormType extends Record<string, any>>({
  control,
  fieldMap = {
    postCode: 'postCode',
    address: 'address',
  },
}: UseDaumPostcodeProps<FormType>) => {
  /** 스크립트 로드 */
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

  /** react-hook-form setter 래핑 */
  const postCodeField = useController({
    control,
    name: fieldMap.postCode as any,
  });

  const addressField = useController({
    control,
    name: fieldMap.address as any,
  });

  /** 다음주소 실행 */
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

          /** form 값 주입 */
          postCodeField.field.onChange(data.zonecode);
          addressField.field.onChange(fullAddress);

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
  }, [postCodeField.field, addressField.field]);

  return handleDaumPost;
};

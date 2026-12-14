import { useEffect, useRef, useState, useCallback } from 'react';

declare global {
  interface Window {
    google: any;
  }
}

type AddressResult = {
  gym_ctpv: string;
  gym_cty: string;
  gym_addr: string;
  gym_zip_code: string; // 우편번호 추가
};

type UseGoogleAddressSearchProps = {
  inputRef: React.RefObject<HTMLInputElement>;
};

export const useGoogleAddressSearch = ({ inputRef }: UseGoogleAddressSearchProps) => {
  const autocompleteRef = useRef<any>(null);
  const [addressResult, setAddressResult] = useState<AddressResult>({
    gym_ctpv: '',
    gym_cty: '',
    gym_addr: '',
    gym_zip_code: '', // 초기값 설정
  });

  // Google Places Autocomplete 초기화 및 주소 변경 이벤트 처리
  useEffect(() => {
    if (!window.google || !inputRef.current) return;

    // Autocomplete 객체 초기화
    autocompleteRef.current = new window.google.maps.places.Autocomplete(inputRef.current, {
      types: ['geocode'], // 주소 검색 유형 설정
      componentRestrictions: { country: 'kr' }, // 대한민국으로 제한
      fields: ['address_components', 'formatted_address'], // 반환될 주소 정보 필드 설정
      strictBounds: false, // 검색 영역을 제한하지 않음
    });

    autocompleteRef.current.addListener('place_changed', () => {
      const place = autocompleteRef.current.getPlace();
      if (!place || !place.address_components) return;

      const components = place.address_components;
      let 시도 = '';
      let 시군구 = '';
      let 전체주소 = place.formatted_address;
      let 우편번호 = '';

      // 주소 컴포넌트에서 시도, 시군구, 우편번호 추출
      for (const comp of components) {
        const types = comp.types;
        if (types.includes('administrative_area_level_1')) {
          시도 = comp.long_name;
        } else if (types.includes('administrative_area_level_2')) {
          시군구 = comp.long_name;
        } else if (types.includes('postal_code')) {
          우편번호 = comp.long_name; // 우편번호 추출
        }
      }

      // 상태 업데이트
      setAddressResult({
        gym_ctpv: 시도,
        gym_cty: 시군구,
        gym_addr: 전체주소,
        gym_zip_code: 우편번호, // 우편번호도 상태에 추가
      });
    });
  }, [inputRef]);

  // 수동으로 trigger (주소 선택을 강제로 트리거할 때 사용)
  const trigger = useCallback(() => {
    console.log('trigger clicked');
    if (!autocompleteRef.current) return;

    const place = autocompleteRef.current.getPlace();
    if (!place || !place.address_components) return;

    const components = place.address_components;
    let 시도 = '';
    let 시군구 = '';
    let 전체주소 = place.formatted_address;
    let 우편번호 = '';

    for (const comp of components) {
      const types = comp.types;
      if (types.includes('administrative_area_level_1')) {
        시도 = comp.long_name;
      } else if (types.includes('administrative_area_level_2')) {
        시군구 = comp.long_name;
      } else if (types.includes('postal_code')) {
        우편번호 = comp.long_name;
      }
    }

    setAddressResult({
      gym_ctpv: 시도,
      gym_cty: 시군구,
      gym_addr: 전체주소,
      gym_zip_code: 우편번호, // 우편번호 추가
    });
  }, []);

  return { addressResult, trigger };
};

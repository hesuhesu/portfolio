import { useEffect, useRef } from 'react';

export const usePaymentCleanup = (
  franchiseId: number,
  ordersId: number,
  onBackBtn?: (franchiseId: number, ordersId: number) => void,
) => {
  const isUnmountingRef = useRef(false);
  const navigationSuccessRef = useRef(false);

  // 컴포넌트 언마운트 시 또는 브라우저 종료 시 handleBack 호출
  useEffect(() => {
    const handleUnload = () => {
      // 페이지가 완전히 언로드될 때 handleBack 호출
      if (
        onBackBtn &&
        !isUnmountingRef.current &&
        !navigationSuccessRef.current
      ) {
        onBackBtn(franchiseId, ordersId);
      }
    };

    const handlePopState = () => {
      // 브라우저 뒤로가기/앞으로가기 시 handleBack 호출
      if (
        onBackBtn &&
        !isUnmountingRef.current &&
        !navigationSuccessRef.current
      ) {
        onBackBtn(franchiseId, ordersId);
      }
    };

    // 이벤트 리스너 등록 (beforeunload 제거 - 탭 전환 시 오작동 방지)
    window.addEventListener('unload', handleUnload);
    window.addEventListener('popstate', handlePopState);

    // 클린업 함수
    return () => {
      isUnmountingRef.current = true;

      // 컴포넌트가 정상적으로 언마운트될 때도 handleBack 호출
      if (onBackBtn && !navigationSuccessRef.current) {
        onBackBtn(franchiseId, ordersId);
      }

      window.removeEventListener('unload', handleUnload);
      window.removeEventListener('popstate', handlePopState);
    };
  }, [franchiseId, ordersId, onBackBtn]);

  return {
    isUnmountingRef,
    navigationSuccessRef,
  };
};

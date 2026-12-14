import { useQueryClient } from '@tanstack/react-query';
import { useSetAtom } from 'jotai';
import { jwtInfo } from '../state';
import { logoutAuthSession } from '../utils/authToken';
import { clearAllShippingDocumentPersistence } from '../../pages/shipping-document-management/shipping-document-upload/storage/clearShippingDocumentPersistence';
import { invalidateShippingDocumentOcrOnLogout } from '../../pages/shipping-document-management/shipping-document-upload/hooks/shippingDocumentOcrBackground';

/** 로그아웃·로그인 진입 시 토큰·jwt·getMy 캐시 일괄 초기화 */
export const useResetData = () => {
  const qc = useQueryClient();
  const setJwt = useSetAtom(jwtInfo);

  const resetData = async () => {
    // 선적서류 업로드 세션(sessionStorage)·IndexedDB·진행 중 OCR 결과 폐기
    invalidateShippingDocumentOcrOnLogout();
    await clearAllShippingDocumentPersistence();

    await logoutAuthSession();
    setJwt(null);
    qc.clear();
  };

  return { resetData };
};

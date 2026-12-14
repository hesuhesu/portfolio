/**
 * @file 선적서류 업로드 저장소 일괄 삭제
 * @description sessionStorage 세션 + IndexedDB Blob (로그아웃·목록 초기화)
 */
import { clearShippingDocumentFileBlobs } from './shippingDocumentIdb';
import { clearShippingDocumentSession } from './shippingDocumentSessionStorage';

/** 업로드 목록·세션 메타·원본 파일 전부 삭제 */
export const clearAllShippingDocumentPersistence = async () => {
  clearShippingDocumentSession();
  await clearShippingDocumentFileBlobs();
};

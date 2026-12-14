/**
 * @file 선적서류 OCR 백그라운드 Job 상태 atom
 * @description 페이지 언마운트와 무관하게 실행 여부·완료 tick 공유
 * @see shippingDocumentOcrBackground.ts
 */
import { atom } from 'jotai';

/** OCR HTTP 요청이 모듈 레벨에서 진행 중인지 */
export const shippingDocumentOcrRunningAtom = atom(false);

/**
 * OCR job 완료(성공·실패)마다 증가 — 업로드 페이지가 마운트되어 있으면 재동기화
 */
export const shippingDocumentOcrJobTickAtom = atom(0);

import { atom } from 'jotai';

/** 판매 카드 결제 패널 열림 — CardSale 리마운트 후에도 saleId 기준 유지 */
export const saleCardPaymentPanelOpenAtom = atom<Record<number, boolean>>({});

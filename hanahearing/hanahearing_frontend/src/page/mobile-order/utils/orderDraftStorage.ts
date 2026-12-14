import { PostOrdersApiForm1, OrdersItemReq } from '../interface/register';

export interface OrderDraftData {
  basicInfo: PostOrdersApiForm1;
  orderList: OrdersItemReq[];
  savedAt: string;
}

const DRAFT_STORAGE_KEY = 'hanahearing_order_draft';

export const saveOrderDraft = (
  basicInfo: PostOrdersApiForm1,
  orderList: OrdersItemReq[],
): void => {
  const draftData: OrderDraftData = {
    basicInfo,
    orderList,
    savedAt: new Date().toISOString(),
  };

  try {
    localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draftData));
  } catch (error) {
    console.error('Failed to save order draft:', error);
  }
};

export const getOrderDraft = (): OrderDraftData | null => {
  try {
    const draftJson = localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!draftJson) return null;

    return JSON.parse(draftJson) as OrderDraftData;
  } catch (error) {
    console.error('Failed to load order draft:', error);
    return null;
  }
};

export const clearOrderDraft = (): void => {
  try {
    localStorage.removeItem(DRAFT_STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear order draft:', error);
  }
};

export const hasOrderDraft = (): boolean => {
  return localStorage.getItem(DRAFT_STORAGE_KEY) !== null;
};

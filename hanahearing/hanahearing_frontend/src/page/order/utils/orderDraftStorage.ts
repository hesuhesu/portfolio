import {
  PostOrdersApiForm1,
  OrdersItemReq,
  OrdersItemDocumentReq,
} from '../interface/register';

export interface OrderDraftData {
  basicInfo: PostOrdersApiForm1;
  orderList: OrdersItemReq[];
  savedAt: string;
}

const DB_NAME = 'hanahearing_order_draft_db';
const STORE_NAME = 'orderDraft';
const DB_VERSION = 1;

/** draft 저장 시 orderList 항목 내 파일 참조 키 (직렬화용) */
const FILE_REF_PREFIX = 'draft_file_';

function getDraftKey(franchiseId: number | undefined | null): number {
  return franchiseId ?? 0;
}

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onerror = () => reject(req.error);
    req.onsuccess = () => resolve(req.result);
    req.onupgradeneeded = (e) => {
      const db = (e.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'franchiseId' });
      }
    };
  });
}

/** File/Blob 여부 판별 */
function isFileOrBlob(v: unknown): v is File | Blob {
  return v instanceof File || v instanceof Blob;
}

/**
 * orderList에서 File/Blob 필드를 추출해 fileBlobs에 넣고,
 * 직렬 가능한 복사본(참조 키만 포함)을 반환.
 */
function serializeOrderListForDraft(
  orderList: OrdersItemReq[],
  franchiseId: number,
  savedAt: string,
): { orderList: OrdersItemReq[]; fileBlobs: Record<string, Blob> } {
  const fileBlobs: Record<string, Blob> = {};
  const orderListSerializable = orderList.map((item, index) => {
    const doc = item.ordersItemDocumentReq;
    if (!doc) return { ...item, ordersItemDocumentReq: null };

    const nextDoc: OrdersItemDocumentReq = { ...doc };
    let hasChange = false;

    if (isFileOrBlob(doc.fileDataL)) {
      const refKey = `${FILE_REF_PREFIX}${franchiseId}_${savedAt}_${index}_L`;
      fileBlobs[refKey] =
        doc.fileDataL instanceof File ? doc.fileDataL : doc.fileDataL;
      (nextDoc as unknown as Record<string, unknown>).__fileRefL = refKey;
      delete (nextDoc as unknown as Record<string, unknown>).fileDataL;
      hasChange = true;
    }
    if (isFileOrBlob(doc.fileDataR)) {
      const refKey = `${FILE_REF_PREFIX}${franchiseId}_${savedAt}_${index}_R`;
      fileBlobs[refKey] =
        doc.fileDataR instanceof File ? doc.fileDataR : doc.fileDataR;
      (nextDoc as unknown as Record<string, unknown>).__fileRefR = refKey;
      delete (nextDoc as unknown as Record<string, unknown>).fileDataR;
      hasChange = true;
    }

    if (!hasChange) return item;
    return { ...item, ordersItemDocumentReq: nextDoc };
  });

  return { orderList: orderListSerializable, fileBlobs };
}

/**
 * 저장된 orderList + fileBlobs를 받아 __fileRefL/R를 실제 File로 복원한 orderList 반환.
 */
function deserializeOrderListFromDraft(
  orderList: OrdersItemReq[],
  fileBlobs: Record<string, Blob>,
): OrdersItemReq[] {
  return orderList.map((item) => {
    const doc = item.ordersItemDocumentReq;
    if (!doc) return item;

    const raw = doc as unknown as Record<string, unknown>;
    const refL = raw.__fileRefL as string | undefined;
    const refR = raw.__fileRefR as string | undefined;
    if (!refL && !refR) return item;

    const nextDoc = { ...doc } as Record<string, unknown>;
    delete nextDoc.__fileRefL;
    delete nextDoc.__fileRefR;

    if (refL && fileBlobs[refL] && doc.fileNameL) {
      nextDoc.fileDataL = new File([fileBlobs[refL]], doc.fileNameL, {
        type: fileBlobs[refL].type,
      });
    }
    if (refR && fileBlobs[refR] && doc.fileNameR) {
      nextDoc.fileDataR = new File([fileBlobs[refR]], doc.fileNameR, {
        type: fileBlobs[refR].type,
      });
    }

    return {
      ...item,
      ordersItemDocumentReq: nextDoc as unknown as OrdersItemDocumentReq,
    };
  });
}

export const hasOrderDraft = (
  franchiseId?: number | null,
): Promise<boolean> => {
  return openDB().then((db) => {
    return new Promise<boolean>((resolve, reject) => {
      const key = getDraftKey(franchiseId);
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(key);
      req.onerror = () => {
        db.close();
        reject(req.error);
      };
      req.onsuccess = () => {
        db.close();
        resolve(req.result != null);
      };
    });
  });
};

export const getOrderDraft = (
  franchiseId?: number | null,
): Promise<OrderDraftData | null> => {
  return openDB().then((db) => {
    return new Promise<OrderDraftData | null>((resolve, reject) => {
      const key = getDraftKey(franchiseId);
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(key);
      req.onerror = () => {
        db.close();
        reject(req.error);
      };
      req.onsuccess = () => {
        const row = req.result;
        db.close();
        if (!row) {
          resolve(null);
          return;
        }
        const fileBlobs: Record<string, Blob> = row.fileBlobs || {};
        const orderList = deserializeOrderListFromDraft(
          row.orderList || [],
          fileBlobs,
        );
        resolve({
          basicInfo: row.basicInfo,
          orderList,
          savedAt: row.savedAt,
        });
      };
    });
  });
};

export const saveOrderDraft = (
  basicInfo: PostOrdersApiForm1,
  orderList: OrdersItemReq[],
  franchiseId?: number | null,
): Promise<void> => {
  const savedAt = new Date().toISOString();
  const key = getDraftKey(franchiseId);
  const { orderList: orderListSerializable, fileBlobs } =
    serializeOrderListForDraft(orderList, key, savedAt.replace(/[:.]/g, '_'));

  return openDB().then((db) => {
    return new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const value = {
        franchiseId: key,
        basicInfo,
        orderList: orderListSerializable,
        savedAt,
        fileBlobs,
      };
      const req = store.put(value);
      req.onerror = () => {
        db.close();
        reject(req.error);
      };
      req.onsuccess = () => {
        db.close();
        resolve();
      };
    });
  });
};

export const clearOrderDraft = (franchiseId?: number | null): Promise<void> => {
  return openDB().then((db) => {
    return new Promise<void>((resolve, reject) => {
      const key = getDraftKey(franchiseId);
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.delete(key);
      req.onerror = () => {
        db.close();
        reject(req.error);
      };
      req.onsuccess = () => {
        db.close();
        resolve();
      };
    });
  });
};

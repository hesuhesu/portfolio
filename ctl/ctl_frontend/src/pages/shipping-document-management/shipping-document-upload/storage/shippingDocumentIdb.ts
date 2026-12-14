/**
 * @file 선적서류 업로드 — IndexedDB 원본 파일 저장
 * @description sessionStorage에 넣을 수 없는 File/Blob을 보관. 미리보기·재OCR·저장 복원용
 * @see shippingDocumentSessionStorage.ts — 메타·추출 draft
 */

const DB_NAME = 'ctl-shipping-document-ocr';
const DB_VERSION = 1;
const STORE_FILES = 'files';

export type ShippingDocumentIdbFileRecord = {
  id: string;
  name: string;
  type: string;
  lastModified: number;
  blob: Blob;
};

const openDb = (): Promise<IDBDatabase> =>
  new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_FILES)) {
        db.createObjectStore(STORE_FILES, { keyPath: 'id' });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () =>
      reject(request.error ?? new Error('IndexedDB open failed'));
  });

const runStore = async <T>(
  mode: IDBTransactionMode,
  action: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T> => {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_FILES, mode);
    const store = tx.objectStore(STORE_FILES);
    const request = action(store);

    request.onsuccess = () => resolve(request.result);
    request.onerror = () =>
      reject(request.error ?? new Error('IndexedDB request failed'));

    tx.oncomplete = () => db.close();
    tx.onerror = () => {
      db.close();
      reject(tx.error ?? new Error('IndexedDB transaction failed'));
    };
  });
};

/** 원본 파일 Blob 저장·갱신 */
export const putShippingDocumentFileBlob = async (
  id: string,
  file: File,
): Promise<void> => {
  const record: ShippingDocumentIdbFileRecord = {
    id,
    name: file.name,
    type: file.type,
    lastModified: file.lastModified,
    blob: file,
  };

  await runStore('readwrite', (store) => store.put(record));
};

/** 여러 파일 일괄 저장 */
export const putShippingDocumentFileBlobs = async (
  items: Array<{ id: string; file: File }>,
): Promise<void> => {
  if (!items.length) return;

  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_FILES, 'readwrite');
    const store = tx.objectStore(STORE_FILES);

    items.forEach(({ id, file }) => {
      store.put({
        id,
        name: file.name,
        type: file.type,
        lastModified: file.lastModified,
        blob: file,
      } satisfies ShippingDocumentIdbFileRecord);
    });

    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error ?? new Error('IndexedDB bulk put failed'));
    };
  });
};

/** id로 Blob 조회 */
export const getShippingDocumentFileBlob = async (
  id: string,
): Promise<ShippingDocumentIdbFileRecord | null> => {
  const result = await runStore<ShippingDocumentIdbFileRecord | undefined>(
    'readonly',
    (store) => store.get(id),
  );
  return result ?? null;
};

/** Blob → File 복원 */
export const restoreFileFromIdbRecord = (
  record: ShippingDocumentIdbFileRecord,
): File =>
  new File([record.blob], record.name, {
    type: record.type,
    lastModified: record.lastModified,
  });

/** 단일 파일 삭제 */
export const deleteShippingDocumentFileBlob = async (
  id: string,
): Promise<void> => {
  await runStore('readwrite', (store) => store.delete(id));
};

/** 스토어 전체 비우기 */
export const clearShippingDocumentFileBlobs = async (): Promise<void> => {
  await runStore('readwrite', (store) => store.clear());
};

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { BRIDGE_CODE } from '@/common/bridge/listeningBridgeTypes';
import { postBridgeCode } from '@/common/bridge/nativeBridge';
import {
  createFileDownloadRequestId,
  registerFileDownloadBridgeHandler,
  waitNativeFileDownload,
} from '@/common/download/fileDownloadBridge';
import { FILE_DOWNLOAD_UNAVAILABLE_MESSAGE } from '@/common/download/fileDownloadUserMessage';
import { isInAppWebView } from '@/common/utils/webViewSafeArea';
import ModalBtnPublish from '@/publishing/common/components/button/ModalBtnPublish';
import CommonModalPublish from '@/publishing/common/components/modal/CommonModalPublish';

type DownloadPhase = 'idle' | 'loading' | 'success' | 'error';

type FileDownloadContextValue = {
  downloadFile: (url: string, fileName: string) => Promise<void>;
  isDownloading: boolean;
};

const FileDownloadContext = createContext<FileDownloadContextValue>({
  downloadFile: async () => undefined,
  isDownloading: false,
});

/** blob URL로 브라우저 저장 트리거 */
function triggerBrowserDownload(blob: Blob, fileName: string): void {
  const blobUrl = window.URL.createObjectURL(blob);
  const link = window.document.createElement('a');
  link.href = blobUrl;
  link.download = fileName;
  window.document.body.appendChild(link);
  link.click();
  window.document.body.removeChild(link);
  window.URL.revokeObjectURL(blobUrl);
}

async function downloadFileInBrowser(url: string, fileName: string): Promise<void> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(FILE_DOWNLOAD_UNAVAILABLE_MESSAGE);
  }

  const blob = await response.blob();
  triggerBrowserDownload(blob, fileName);
}

/** 전역 파일 다운로드 — 로딩 오버레이 + 성공/실패 모달 */
export function FileDownloadProvider({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<DownloadPhase>('idle');
  const [activeFileName, setActiveFileName] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const isDownloadingRef = useRef(false);

  useEffect(() => registerFileDownloadBridgeHandler(), []);

  const closeResultModal = useCallback(() => {
    setPhase('idle');
    setActiveFileName('');
    setErrorMessage('');
    isDownloadingRef.current = false;
  }, []);

  const downloadFile = useCallback(async (url: string, fileName: string) => {
    const safeName = fileName.trim() || 'document';
    const trimmedUrl = url.trim();

    if (!trimmedUrl) {
      setActiveFileName(safeName);
      setErrorMessage(FILE_DOWNLOAD_UNAVAILABLE_MESSAGE);
      setPhase('error');
      return;
    }

    if (isDownloadingRef.current) {
      return;
    }

    isDownloadingRef.current = true;
    setPhase('loading');
    setActiveFileName(safeName);
    setErrorMessage('');

    try {
      if (isInAppWebView()) {
        const requestId = createFileDownloadRequestId();
        const resultPromise = waitNativeFileDownload(requestId);
        postBridgeCode(BRIDGE_CODE.FILE_DOWNLOAD, {
          url: trimmedUrl,
          fileName: safeName,
          requestId,
        });
        await resultPromise;
      } else {
        await downloadFileInBrowser(trimmedUrl, safeName);
      }

      setPhase('success');
    } catch {
      setPhase('error');
      setErrorMessage(FILE_DOWNLOAD_UNAVAILABLE_MESSAGE);
    } finally {
      isDownloadingRef.current = false;
    }
  }, []);

  const isDownloading = phase === 'loading';

  return (
    <FileDownloadContext.Provider value={{ downloadFile, isDownloading }}>
      {children}

      {phase === 'loading' ? (
        <div
          className="save_progress z-index-10000"
          role="status"
          aria-live="polite"
        >
          <div className="save_progress__card flex_col_center g-16px">
            <span className="save_progress__spinner" aria-hidden="true" />
            <p className="fw-700 f-20px lh-140 t-center">다운로드 중입니다</p>
            <p className="f-16px lh-140 t-grey t-center">
              파일을 다운로드하는 중입니다.
              <br />
              {activeFileName}
            </p>
          </div>
        </div>
      ) : null}

      <CommonModalPublish
        isOpen={phase === 'success' || phase === 'error'}
        onClose={closeResultModal}
        title={phase === 'success' ? '다운로드 완료' : '다운로드 실패'}
        children={
          <div className="flex_col_center g-12px pd-16px">
            {phase === 'success' ? (
              <>
                <img
                  src={`${import.meta.env.BASE_URL}assets/icons/checkmark_ani.svg`}
                  alt=""
                  aria-hidden="true"
                  width={96}
                />
                <p className="f-16px lh-140 t-center">
                  다운로드가 완료되었습니다.
                </p>
                <p className="f-14px lh-140 t-grey t-center">{activeFileName}</p>
              </>
            ) : (
              <>
                <p className="f-16px lh-140 t-center">{errorMessage}</p>
                {activeFileName ? (
                  <p className="f-14px lh-140 t-grey t-center">{activeFileName}</p>
                ) : null}
              </>
            )}
          </div>
        }
        footer={
          <ModalBtnPublish
            btnText="확인"
            className="color1"
            onClick={closeResultModal}
          />
        }
      />
    </FileDownloadContext.Provider>
  );
}

export function useFileDownload(): FileDownloadContextValue {
  return useContext(FileDownloadContext);
}

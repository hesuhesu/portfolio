import { Platform } from 'react-native';
import ReactNativeBlobUtil from 'react-native-blob-util';

const DOWNLOAD_TIMEOUT_MS = 60_000;

function sanitizeFileName(fileName: string): string {
  const trimmed = fileName.trim() || 'document';
  return trimmed.replace(/[/\\?%*:|"<>]/g, '_');
}

function guessMimeType(fileName: string): string {
  const extension = fileName.split('.').pop()?.toLowerCase();
  switch (extension) {
    case 'pdf':
      return 'application/pdf';
    case 'png':
      return 'image/png';
    case 'jpg':
    case 'jpeg':
      return 'image/jpeg';
    case 'webp':
      return 'image/webp';
    case 'gif':
      return 'image/gif';
    default:
      return 'application/octet-stream';
  }
}

/** blob-util 스트리밍 대신 fetch — 실패·중단 시에도 Promise 종료 보장 */
async function downloadBytesFromUrl(url: string): Promise<number[]> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), DOWNLOAD_TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      method: 'GET',
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const arrayBuffer = await response.arrayBuffer();
    const bytes = Array.from(new Uint8Array(arrayBuffer));

    if (bytes.length === 0) {
      throw new Error('다운로드한 파일 크기가 0바이트입니다.');
    }

    return bytes;
  } catch (error) {
    if (controller.signal.aborted) {
      throw new Error('다운로드 시간이 초과되었습니다.');
    }
    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
}

/** WebView 브릿지 — URL 파일을 기기에 저장 */
export async function downloadFileFromUrl(
  url: string,
  fileName: string,
): Promise<void> {
  const safeName = sanitizeFileName(fileName);
  const mime = guessMimeType(safeName);
  const bytes = await downloadBytesFromUrl(url);

  if (Platform.OS === 'android') {
    const path = `${ReactNativeBlobUtil.fs.dirs.DownloadDir}/${safeName}`;
    await ReactNativeBlobUtil.fs.writeFile(path, bytes, 'ascii');
    await ReactNativeBlobUtil.android.addCompleteDownload({
      title: safeName,
      description: safeName,
      mime,
      path,
      showNotification: true,
    });
    return;
  }

  const path = `${ReactNativeBlobUtil.fs.dirs.DocumentDir}/${safeName}`;
  await ReactNativeBlobUtil.fs.writeFile(path, bytes, 'ascii');
  await ReactNativeBlobUtil.ios.openDocument(path);
}

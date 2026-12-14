export const handleDownloadFile = (base64Data: string, filename: string) => {
  try {
    let base64Str = base64Data;

    // data: prefix 제거
    if (base64Str.includes(',')) {
      base64Str = base64Str.split(',')[1];
    }

    // URL-safe Base64 변환
    base64Str = base64Str.replace(/-/g, '+').replace(/_/g, '/');

    // padding 추가 (length가 4의 배수가 되도록)
    while (base64Str.length % 4) {
      base64Str += '=';
    }

    const bstr = atob(base64Str);
    const n = bstr.length;
    const u8arr = new Uint8Array(n);
    for (let i = 0; i < n; i++) {
      u8arr[i] = bstr.charCodeAt(i);
    }

    // MIME 타입은 기본값 사용
    const blob = new Blob([u8arr], { type: 'application/octet-stream' });

    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch (err) {
    console.error('파일 다운로드 실패', err);
  }
};

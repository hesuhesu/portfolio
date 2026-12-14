import axios from 'axios';

export async function postSignatureApi(): Promise<any> {
  try {
    const res = await axios.post(`${process.env.REACT_APP_SIGNATURE_TEST}`);

    const base64 = res.data?.data?.formats?.pngBase64;
    if (!base64) throw new Error('pngBase64 데이터 없음');

    // data:image/png;base64, 제거
    const base64Data = base64.split(',')[1];

    // base64 → byte array
    const byteString = atob(base64Data);
    const arrayBuffer = new ArrayBuffer(byteString.length);
    const uint8Array = new Uint8Array(arrayBuffer);
    for (let i = 0; i < byteString.length; i++) {
      uint8Array[i] = byteString.charCodeAt(i);
    }

    return uint8Array;
  } catch (err: any) {
    throw err?.response;
  }
}

// 단말기에 요청 보낼 encoded data 생성
export const generateEncodedData = (sendbuf: string) => {
  const generatePackedData = (type: string, senddata: string): string => {
    const encoder = new TextEncoder();
    const bodyLen = encoder.encode(senddata).length;
    const totalLen = 12 + bodyLen;

    const totalLenStr = totalLen.toString().padStart(4, '0');
    const bodyLenStr = bodyLen.toString().padStart(4, '0');

    return `${totalLenStr}${type}    ${bodyLenStr}${senddata}`;
  };

  const packedData = generatePackedData('PCAT', sendbuf);

  return encodeURIComponent(packedData);
};

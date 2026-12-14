import { SaleVanReceiveDataType } from '../../../../sales/interface';

const FS = String.fromCharCode(0x1c);
const STX = String.fromCharCode(0x02);

const getSafe = (arr: string[], index: number): string => {
  return index >= 0 && index < arr.length ? arr[index] : '';
};

/**
 * D1(신용카드 결제) 응답 파싱
 *
 * 카드 응답 구조 (FS로 split 후 parts 배열):
 * parts[0] = Service Code (D1/E1/E4/E6)
 * parts[1] = Reject Code (A/B)
 * parts[2] = 거래 고유번호 (uniqueTransactionId) - 정상승인(A)일 때만
 * parts[3] = Reject Message II
 * parts[4] = 승인일시 (YYMMDDhhmmss)
 * parts[5] = 총판매금액
 * parts[6] = 부가세
 * parts[7] = 승인번호
 * parts[8] = 발급사코드 (2자)
 * parts[9] = 매입사코드 (2자)
 * parts[10] = 발급사명
 * parts[11] = 매입사명
 * parts[12] = 가맹점번호
 * parts[13] = 마스킹된 카드번호
 * parts[14] = 할부개월
 * parts[15] = 처리번호
 * parts[16] = 승인CATID
 * parts[17] = SignData
 * parts[18] = PR메세지
 */
export const parseCardResponse = (
  rawResponse: string,
): SaleVanReceiveDataType => {
  if (rawResponse.length < 16) {
    return { statusCode: '-100' };
  }

  const statusCode = rawResponse.substring(8, 12);
  if (statusCode !== '0000') {
    const errCd = -1 * parseInt(statusCode, 10);
    return { statusCode: String(errCd) };
  }

  const parts = rawResponse.split(FS);

  // STX 이후 문자열 추출
  const rawHeader = parts[0] || '';
  const stxIndex = rawHeader.lastIndexOf(STX);
  const serviceCode = stxIndex >= 0 ? rawHeader.substring(stxIndex + 1) : '';

  const rejectCode = getSafe(parts, 1);
  const isReject = rejectCode === 'B';

  const uniqueTransactionId = isReject ? undefined : getSafe(parts, 2);
  const rejectMessage1 = isReject ? getSafe(parts, 2) : undefined;
  const rejectMessage2 = isReject ? getSafe(parts, 3) : undefined;

  const res = {
    serviceCode,
    rejectCode,
    rejectMessage1,
    uniqueTransactionId,
    rejectMessage2,
    approvalDateTime: getSafe(parts, 4), // D1: parts[4]
    totalAmount: getSafe(parts, 5), // D1: parts[5]
    taxAmount: getSafe(parts, 6), // D1: parts[6]
    approvalNumber: getSafe(parts, 7), // D1: parts[7]
    issuerCode: getSafe(parts, 8), // D1: parts[8] (2자 코드)
    acquirerCode: getSafe(parts, 9), // D1: parts[9] (2자 코드)
    issuerName: getSafe(parts, 10), // D1: parts[10] (발급사명)
    acquirerName: getSafe(parts, 11), // D1: parts[11] (매입사명)
    merchantNumber: getSafe(parts, 12), // D1: parts[12] (가맹점번호)
    maskedCardNumber: getSafe(parts, 13), // D1: parts[13]
    installmentMonth: getSafe(parts, 14), // D1: parts[14]
    processNumber: getSafe(parts, 15), // D1: parts[15]
    approvalCatId: getSafe(parts, 16), // D1: parts[16]
    signData: getSafe(parts, 17), // D1: parts[17]
    prMessage: getSafe(parts, 18), // D1: parts[18]
    statusCode: rejectCode,
  };
  console.log('Card Response:', res);
  return res;
};

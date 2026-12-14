import { SaleVanReceiveDataType } from '../../../../sales/interface';

const FS = String.fromCharCode(0x1c);
const STX = String.fromCharCode(0x02);

const getSafe = (arr: string[], index: number): string => {
  return index >= 0 && index < arr.length ? arr[index] : '';
};

/**
 * D3(현금영수증 발급) 응답 파싱
 *
 * 현금영수증 응답 구조 (FS로 split 후 parts 배열):
 * parts[0] = Service Code (D3/D4)
 * parts[1] = Reject Code (A/B)
 * parts[2] = Reject Message 1
 * parts[3] = Reject Message 2
 * parts[4] = 승인일시 (YYMMDDhhmmss) ← 매뉴얼 10번
 * parts[5] = 총판매금액 ← 매뉴얼 12번
 * parts[6] = 부가세 ← 매뉴얼 14번
 * parts[7] = 승인번호 (현금영수증 승인번호) ← 매뉴얼 16번
 * parts[8] = 발급사명 (소비자/사업자)
 * parts[9] = 현금영수증 type (01/02/03/04)
 * parts[10] = 마스킹된 카드번호 (실제로는 고객번호)
 * parts[11] = 일련번호 (4자)
 * parts[12] = 가맹점 CATID (10자)
 * parts[13] = 현금영수증 알림메시지 (72자)
 *
 * 참고: D3 응답은 카드 응답(D1)과 달리 거래 고유번호(uniqueTransactionId)가 없음
 */
export const parseCashReceiptResponse = (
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

  const rejectMessage1 = isReject ? getSafe(parts, 2) : undefined;
  const rejectMessage2 = isReject ? getSafe(parts, 3) : undefined;

  const res = {
    serviceCode,
    rejectCode,
    rejectMessage1,
    uniqueTransactionId: undefined, // D3 응답에는 없음
    rejectMessage2,
    approvalDateTime: getSafe(parts, 4), // D3: parts[4] (YYMMDDhhmmss)
    totalAmount: getSafe(parts, 5), // D3: parts[5]
    taxAmount: getSafe(parts, 6), // D3: parts[6]
    approvalNumber: getSafe(parts, 7), // D3: parts[7] (현금영수증 승인번호) ★
    issuerCode: undefined, // D3에는 발급사 코드 없음
    acquirerCode: getSafe(parts, 9), // D3: parts[9] (현금영수증 type)
    issuerName: getSafe(parts, 8), // D3: parts[8] (발급사명: 소비자/사업자)
    acquirerName: undefined, // D3에는 없음
    merchantNumber: getSafe(parts, 12), // D3: parts[12] (가맹점 CATID)
    maskedCardNumber: getSafe(parts, 10), // D3: parts[10] (고객번호)
    installmentMonth: undefined, // D3에는 없음 (현금결제)
    processNumber: getSafe(parts, 11), // D3: parts[11] (일련번호)
    approvalCatId: getSafe(parts, 12), // D3: parts[12] (가맹점 CATID)
    signData: undefined, // D3에는 없음 (현금영수증)
    prMessage: getSafe(parts, 13), // D3: parts[13] (현금영수증 알림메시지)
    statusCode: rejectCode,
  };
  console.log('Cash Receipt Response:', res);
  return res;
};

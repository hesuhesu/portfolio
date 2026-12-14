import { parseCardResponse } from './parseCardResponse';
import { parseCashReceiptResponse } from './parseCashReceiptResponse';
import { SaleVanReceiveDataType } from '../../../../sales/interface';

/**
 * 레거시 호환성을 위한 래퍼 함수
 * 실제 파싱은 parseCardResponse 또는 parseCashReceiptResponse로 위임
 *
 * @deprecated 새 코드에서는 parseCardResponse() 또는 parseCashReceiptResponse()를 직접 사용하세요
 */
export const parseRawResponse = (
  rawResponse: string,
): SaleVanReceiveDataType => {
  // 기본적으로 D1 카드 응답으로 처리 (호환성 유지)
  return parseCardResponse(rawResponse);
};

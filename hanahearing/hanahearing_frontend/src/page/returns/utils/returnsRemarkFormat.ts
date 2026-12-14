/** 반품 품목 비고 파싱 결과 (DB remark → 화면 필드) */
export type ParsedReturnsRemark = {
  courierCompany: string;
  trackingNumber: string;
  remarkNote: string;
};

const REMARK_DELIMITER = '|';

/** DB remark를 택배사|송장번호|비고 포맷으로 분리. 구분자 없으면 전체를 비고로 처리 */
export function parseReturnsRemark(
  raw: string | null | undefined,
): ParsedReturnsRemark {
  const value = raw ?? '';

  if (!value.includes(REMARK_DELIMITER)) {
    return {
      courierCompany: '',
      trackingNumber: '',
      remarkNote: value,
    };
  }

  const parts = value.split(REMARK_DELIMITER);

  return {
    courierCompany: parts[0] ?? '',
    trackingNumber: parts[1] ?? '',
    remarkNote: parts.slice(2).join(REMARK_DELIMITER),
  };
}

/** 화면 필드를 DB remark 단일 컬럼 값으로 직렬화 */
export function serializeReturnsRemark(
  courierCompany: string,
  trackingNumber: string,
  remarkNote: string,
): string {
  return `${courierCompany.trim()}${REMARK_DELIMITER}${trackingNumber.trim()}${REMARK_DELIMITER}${remarkNote.trim()}`;
}

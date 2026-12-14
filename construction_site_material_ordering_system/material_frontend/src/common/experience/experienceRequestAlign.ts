/** 체험 데모 JWT uid (prepareExperienceDemoSession 과 동일) */
export const EXPERIENCE_DEMO_USER_UID = 999001;

/** 시드·데모용 요청자명 → uid (운영 requester_uid 매칭과 동일 인원) */
const REQUESTER_UID_BY_NAME: Record<string, number> = {
  테레삼: EXPERIENCE_DEMO_USER_UID,
  '체험 사용자': EXPERIENCE_DEMO_USER_UID,
  김반장: 999010,
  홍반장: 999011,
  사과장: 999012,
};

export const experienceRequesterUidForName = (name: string | null | undefined): number => {
  const key = String(name ?? '').trim();
  return REQUESTER_UID_BY_NAME[key] ?? EXPERIENCE_DEMO_USER_UID;
};

/** 운영 MaterialRequestStatus.REQUEST / PurchaseStatus.REQUEST — UI 라벨 '요청' */
export const isExperiencePendingRequestStatus = (status: unknown): boolean =>
  String(status ?? '').trim() === '요청';

/** 운영 MaterialRequestStatus.RETURNED / PurchaseStatus.RETURNED — UI 라벨 '반려' */
export const isExperienceReturnedRequestStatus = (status: unknown): boolean =>
  String(status ?? '').trim() === '반려';

/** 운영 supply_type_id = 2 (미지급) */
export const UNPAID_SUPPLY_TYPE_ID = 2;

export const AUTO_REJECT_COMMENT = '[자동반려] 지급대상이 아닙니다.';

/** 신규 품목(materialId 없음)이 아니면서 미지급인 경우 자동 반려 */
export const shouldAutoRejectUnpaidExistingMaterial = (
  isNewMaterial: boolean,
  supplyTypeId: number,
): boolean => !isNewMaterial && supplyTypeId === UNPAID_SUPPLY_TYPE_ID;

/** 체험 자재 DATA — supplyName 기준 (신규「미지정」과 구분) */
export const shouldAutoRejectExperienceUnpaidExistingMaterial = (
  hasMaterialId: boolean,
  supplyName: string | null | undefined,
): boolean => hasMaterialId && String(supplyName ?? '').trim() === '미지급';

/**
 * 운영 overlap SQL: status IN ('4','5') — DB 라벨 '취소'·'반려'
 * UI에서는 '요청취소'로도 저장되므로 동일 취급.
 */
export const isExperienceOverlapSuspectStatus = (status: unknown): boolean => {
  const s = String(status ?? '').trim();
  return s === '취소' || s === '반려' || s === '요청취소';
};

/** 운영 자재요청 status=2, 구매요청 status=3 */
export const isExperienceCompletedPaymentStatus = (
  status: unknown,
  kind: 'material' | 'purchase',
): boolean => {
  const s = String(status ?? '').trim();
  return kind === 'material' ? s === '지급완료' : s === '지급완료';
};

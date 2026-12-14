import type {
  AICallPageDraftState,
  HearingAidProductShape,
} from '../interface';

/** 보청기 토큰은 productDetailData 중첩 구조가 섞여 있어 표시명을 공통 계산한다. */
export const getHearingAidProductName = (
  productDetailData: unknown,
): string => {
  const data = productDetailData as HearingAidProductShape | undefined;
  return data?.productDetailData?.productName ?? data?.productName ?? '';
};

/** reserve 목록 기준으로 양쪽 draft의 hearingAid Id 필드를 동기화한다. */
export const ensureHearingAidIds = (state: AICallPageDraftState) => {
  const list = state.reserveDraft.hearingAidInfoList ?? [];
  const ids = list
    .map((el) => Number(el.customerHearingAidId))
    .filter((id) => Number.isFinite(id) && id > 0);

  return {
    ...state,
    reserveDraft: {
      ...state.reserveDraft,
      hearingAidIdList: ids,
    },
    consultationDraft: {
      ...state.consultationDraft,
      hearingAidInfoList: list,
      hearingAidInfoId: ids.join('|'),
    },
  };
};

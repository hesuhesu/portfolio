package com.hanahearing_mobile.auth.dto.request;

import java.util.List;
import lombok.Data;

/** 약관 동의 요청 — 동의한 terms_id 목록 (없으면 타임스탬프만 기록) */
@Data
public class TermsAgreeRequest {

	private List<Integer> termsIds;
}

package com.hanahearing_mobile.mycare.dto.response;

import lombok.Builder;
import lombok.Data;

/** 문서함 요약 카드 — 전체·계약서·급여 서류 */
@Data
@Builder
public class MyCareDocumentSummaryResponse {

	private long all;
	private long contract;
	private long subsidy;
}

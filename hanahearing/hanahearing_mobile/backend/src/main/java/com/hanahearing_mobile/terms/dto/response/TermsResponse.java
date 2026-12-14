package com.hanahearing_mobile.terms.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** 약관 1건 — 공용 terms 테이블 행 (anos 와 동일 내용) */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TermsResponse {

	private Integer termsId;
	private String title;
	private String content;
	private String version;
	private Boolean isMandatory;
}

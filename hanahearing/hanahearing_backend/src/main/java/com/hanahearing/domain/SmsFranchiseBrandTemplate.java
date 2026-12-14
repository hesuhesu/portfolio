package com.hanahearing.domain;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class SmsFranchiseBrandTemplate {

	private Long smsFranchiseBrandTemplateId;

	private Long franchiseId;

	private String smsType;

	private String templateCode;

	/** 브랜드 메시지 발송 활성화 여부 (Y/N). 발송 로직에서 브랜드 우선 시도 → 실패 시 SMS fallback 에 사용 */
	private String brandSendYn;
}

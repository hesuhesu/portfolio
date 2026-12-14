package com.hanahearing.domain;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class SmsFranchiseKakaoTemplate {

	private Long smsFranchiseKakaoTemplateId;

	private Long franchiseId;

	private String smsType;

	private String templateCode;

	/** 카카오톡 발송 활성화 여부 (Y/N). 발송 로직에서 카톡 우선 시도 → 실패 시 SMS fallback 에 사용 */
	private String kakaoSendYn;
}

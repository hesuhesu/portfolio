package com.hanahearing_mobile.myhearing.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

/** 급여 서류 체크리스트 항목 */
@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ClaimChecklistItemResponse {

	private String id;
	private String title;
	private String subtitle;
	private boolean completed;
}

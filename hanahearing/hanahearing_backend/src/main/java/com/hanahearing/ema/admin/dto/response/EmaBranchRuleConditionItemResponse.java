package com.hanahearing.ema.admin.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class EmaBranchRuleConditionItemResponse {

	private Long id;
	private String text;
	private Integer value;
}

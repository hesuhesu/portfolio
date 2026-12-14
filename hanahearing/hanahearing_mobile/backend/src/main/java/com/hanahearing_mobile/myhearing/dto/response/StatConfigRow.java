package com.hanahearing_mobile.myhearing.dto.response;

import lombok.Data;

/** mo_config_ema_stat 1행 매핑 */
@Data
public class StatConfigRow {
	private Long statConfigId;
	private String statName;
	private String statType;
	private Long groupQuestionId;
	private Long targetQuestionId;
	private Integer priority;
}

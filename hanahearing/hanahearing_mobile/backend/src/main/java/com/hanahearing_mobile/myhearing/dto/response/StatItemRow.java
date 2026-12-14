package com.hanahearing_mobile.myhearing.dto.response;

import lombok.Data;

/** config-driven 집계 결과 1행 */
@Data
public class StatItemRow {
	private String groupLabel;
	private Double avgValue;
	private Integer responseCount;
}

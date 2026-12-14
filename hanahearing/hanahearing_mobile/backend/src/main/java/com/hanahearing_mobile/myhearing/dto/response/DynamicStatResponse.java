package com.hanahearing_mobile.myhearing.dto.response;

import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** GET /api/myhearing/stat-configs/data */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DynamicStatResponse {
	private List<DynamicStatSection> sections;

	@Data
	@Builder
	@NoArgsConstructor
	@AllArgsConstructor
	public static class DynamicStatSection {
		private Long statConfigId;
		private String statName;
		private String statType;
		private Integer priority;
		private List<DynamicStatItem> items;
	}

	@Data
	@Builder
	@NoArgsConstructor
	@AllArgsConstructor
	public static class DynamicStatItem {
		private String label;
		private Double score;
		private Integer count;
		private Integer barPercent;
	}
}
